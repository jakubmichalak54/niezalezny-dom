/* Niezależny Dom – logika strony: warianty nagłówka, dane z configu, CTA, przyklejony pasek. */
(function () {
  'use strict';
  var C = window.ND_CONFIG || {};

  /* Warianty nagłówka (message match z reklamą / słowem kluczowym) */
  function pickVariant() {
    var p = new URLSearchParams(location.search);
    var vars = C.variants || {};
    // ?v=awaria albo #v-awaria (hash działa też tam, gdzie query string jest obcinany, np. w podglądzie)
    var hashV = (location.hash.match(/^#v-([a-z]+)$/) || [])[1];
    var forced = p.get('v') || hashV;
    if (forced && vars[forced]) return forced;
    var hay = [p.get('utm_term'), p.get('utm_campaign'), p.get('utm_content'), p.get('keyword')].filter(Boolean).join(' ');
    if (!hay) return 'default';
    // Fraza o nowym domu ma pierwszeństwo przed samą marką ("daikin do nowego domu" -> budowa).
    var order = C.variantOrder || ['awaria', 'budowa', 'modernizacja', 'daikin'];
    for (var i = 0; i < order.length; i++) {
      var v = vars[order[i]];
      if (v && v.match && v.match.test(hay)) return order[i];
    }
    return 'default';
  }
  var status = C.daikinStatus || 'Autoryzowany Serwis Daikin';
  var fill = function (t) { return String(t).replace(/\{status\}/g, status); };
  var key = pickVariant();
  var variant = (C.variants || {})[key];
  document.documentElement.setAttribute('data-variant', key);
  if (variant) {
    document.querySelectorAll('[data-variant]').forEach(function (el) {
      var f = el.getAttribute('data-variant');
      if (!variant[f]) return;
      // Tekst z konfiguracji: najpierw escapowanie, potem tylko **pogrubienie** i \n jako nowa linia.
      var t = fill(variant[f]).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
      el.innerHTML = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    });
  }
  var vcfg = variant || {};
  document.documentElement.classList.toggle('v-urgent', !!vcfg.urgentPhone);
  document.documentElement.classList.toggle('v-case', !!vcfg.heroCase);

  // Kolejność kart sytuacji wg wariantu – w kolejności dokumentu (telefon, desktop i klawiatura tak samo).
  var paths = document.querySelector('[data-paths]');
  if (paths) {
    var order2 = vcfg.order || ((C.variants || {}).default || {}).order || [];
    order2.forEach(function (id) {
      var card = paths.querySelector('[data-path="' + id + '"]');
      if (card) paths.appendChild(card);
    });
    var first = paths.querySelector('[data-path]');
    if (first) first.classList.add('path--lead');
  }

  document.querySelectorAll('[data-daikin-status]').forEach(function (el) { el.textContent = status; });
  document.querySelectorAll('[data-daikin-locator]').forEach(function (el) {
    if (C.daikinLocatorUrl) el.href = C.daikinLocatorUrl; else el.remove();
  });

  /* Dane z configu */
  document.querySelectorAll('[data-phone]').forEach(function (el) { el.textContent = C.phone; });
  document.querySelectorAll('[data-phone-link]').forEach(function (el) { el.setAttribute('href', C.phoneHref); });

  // Pomiar kliknięć w KAŻDY link tel: – także te generowane przez quiz (delegacja na dokumencie).
  // Przy awarii telefon jest pełnoprawnym kanałem pozyskania klienta.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (!a) return;
    var loc = a.getAttribute('data-phone-loc');
    if (!loc) {
      var sec = a.closest('section[aria-labelledby], header, footer, .sticky-cta');
      loc = sec ? (sec.getAttribute('aria-labelledby') || sec.className.split(' ')[0]) : 'page';
    }
    var quiz = document.getElementById('quiz');
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'phone_click',
      link_location: loc,
      quiz_step: quiz ? quiz.getAttribute('data-step') || '' : '',
      variant: key
    });
  });
  if (C.company) {
    document.querySelectorAll('[data-company-address]').forEach(function (el) { el.textContent = C.company.address; });
    var ids = [C.company.nip && 'NIP ' + C.company.nip, C.company.krs && 'KRS ' + C.company.krs].filter(Boolean).join(' · ');
    document.querySelectorAll('[data-company-ids]').forEach(function (el) { if (ids) el.textContent = ids; else el.remove(); });
  }
  document.querySelectorAll('[data-privacy-link]').forEach(function (el) { el.href = C.privacyUrl || '#'; });
  document.querySelectorAll('[data-reviews-link]').forEach(function (el) {
    if (C.googleReviewsUrl) el.href = C.googleReviewsUrl;
    else { el.removeAttribute('href'); el.removeAttribute('target'); }
  });
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Przyciski otwierające quiz */
  document.querySelectorAll('[data-start-quiz]').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = b.getAttribute('data-start-quiz') || '';
      if (window.NDQuiz) window.NDQuiz.start(s || null);
      var q = document.getElementById('quiz');
      if (q) {
        var y = window.scrollY + q.getBoundingClientRect().top - 80;
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  });

  /* Przyklejony pasek CTA: pokazujemy, gdy quiz jest poza ekranem i użytkownik przewinął stronę */
  var bar = document.querySelector('[data-sticky]');
  var quiz = document.getElementById('quiz');
  if (bar && quiz && 'IntersectionObserver' in window) {
    var quizVisible = true;
    var io = new IntersectionObserver(function (entries) {
      quizVisible = entries[0].isIntersecting;
      update();
    }, { threshold: 0.15 });
    io.observe(quiz);
    var update = function () {
      var show = !quizVisible && window.scrollY > 300;
      bar.hidden = !show;
      document.body.classList.toggle('has-sticky', show);
    };
    window.addEventListener('scroll', update, { passive: true });
  }
})();
