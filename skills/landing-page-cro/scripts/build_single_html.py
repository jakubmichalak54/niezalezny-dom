#!/usr/bin/env python3
"""Składa statyczną stronę w jeden plik HTML: CSS, JS i obrazy trafiają do środka (data URI).

Użycie:
    python3 build_single_html.py <katalog_strony> <plik_wynikowy.html>

Zakłada układ: <katalog>/index.html, odwołania względne do plików w katalogu strony
(np. assets/css/styles.css, assets/js/*.js, assets/img/*). Obrazy wskazywane w CSS przez url(...)
są rozwiązywane względem pliku CSS. Kończy się błędem, jeśli w wyniku zostało odwołanie do pliku lokalnego.
"""
import base64
import os
import re
import sys

MIME = {'.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon'}


def data_uri(path):
    ext = os.path.splitext(path)[1].lower()
    with open(path, 'rb') as f:
        return 'data:%s;base64,%s' % (MIME.get(ext, 'application/octet-stream'), base64.b64encode(f.read()).decode())


def is_local(ref):
    return not re.match(r'^(https?:|data:|#|mailto:|tel:|//)', ref)


def main(root, out):
    html = open(os.path.join(root, 'index.html'), encoding='utf-8').read()

    def css_inline(m):
        href = m.group(1)
        css_path = os.path.join(root, href)
        css = open(css_path, encoding='utf-8').read()
        base = os.path.dirname(css_path)

        def url(mu):
            ref = mu.group(2)
            if not is_local(ref):
                return mu.group(0)
            return 'url("%s")' % data_uri(os.path.normpath(os.path.join(base, ref)))
        css = re.sub(r'url\((["\']?)([^)"\']+)\1\)', url, css)
        return '<style>\n' + css + '\n</style>'

    html = re.sub(r'<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"[^>]*>', lambda m: css_inline(m) if is_local(m.group(1)) else m.group(0), html)
    html = re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]+rel="stylesheet"[^>]*>', lambda m: css_inline(m) if is_local(m.group(1)) else m.group(0), html)

    def js_inline(m):
        src = m.group(1)
        if not is_local(src):
            return m.group(0)
        code = open(os.path.join(root, src), encoding='utf-8').read().replace('</script', '<\\/script')
        return '<script>\n' + code + '\n</script>'
    html = re.sub(r'<script[^>]*\ssrc="([^"]+)"[^>]*></script>', js_inline, html)

    def attr(m):
        ref = m.group(2)
        p = os.path.join(root, ref)
        if is_local(ref) and os.path.isfile(p) and os.path.splitext(p)[1].lower() in MIME:
            return '%s="%s"' % (m.group(1), data_uri(p))
        return m.group(0)
    html = re.sub(r'\b(src|href|poster)="([^"]+)"', attr, html)

    left = [r for r in re.findall(r'\b(?:src|href)="([^"]+)"', html) if is_local(r) and os.path.isfile(os.path.join(root, r))]
    if left:
        sys.exit('Zostały odwołania do plików lokalnych: %s' % left[:5])
    with open(out, 'w', encoding='utf-8') as f:
        f.write(html)
    print('%s: %d KB' % (out, len(html.encode('utf-8')) // 1024))


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
