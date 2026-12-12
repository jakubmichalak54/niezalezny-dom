// Szybka kontrola landingu przed oddaniem (Playwright).
// Użycie: node check_page.js <url> [katalog_na_zrzuty] [selektor_quizu] [selektor_odpowiedzi]
//   domyślnie: ./shots, '#quiz', '.tile'
// Sprawdza na 360×640, 390×844 i 1440×900:
//   - błędy JS i konsoli, poziome przewijanie;
//   - czy na pierwszym ekranie widać pierwsze pytanie i ostatnią odpowiedź pierwszego kroku (wysokość dolnej krawędzi);
//   - szerokość kontenera quizu na kolejnych krokach (klika pierwszą odpowiedź, aż odpowiedzi się skończą);
//   - wszystkie linki tel: (czy prowadzą na jeden numer).
// Zapisuje zrzuty pierwszego ekranu i całej strony. Zrzuty OBEJRZYJ: wiele błędów widać tylko na obrazie.
const { chromium } = require('playwright');
const fs = require('fs');

const [url, outDir = 'shots', quizSel = '#quiz', tileSel = '.tile'] = process.argv.slice(2);
if (!url) { console.error('Podaj adres strony.'); process.exit(2); }
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  for (const [name, vp] of [['360', { width: 360, height: 640 }], ['390', { width: 390, height: 844 }], ['1440', { width: 1440, height: 900 }]]) {
    const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 1 });
    const errs = [];
    page.on('pageerror', e => errs.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => { try { localStorage.clear(); sessionStorage.clear(); } catch (e) {} });
    await page.reload({ waitUntil: 'networkidle' });

    const first = await page.evaluate(([q, t]) => {
      const tiles = [...document.querySelectorAll(q + ' ' + t)];
      const last = tiles[tiles.length - 1];
      return {
        tiles: tiles.length,
        lastTileBottom: last ? Math.round(last.getBoundingClientRect().bottom) : null,
        overflowX: document.documentElement.scrollWidth > innerWidth,
        tel: [...new Set([...document.querySelectorAll('a[href^="tel:"]')].map(a => a.getAttribute('href')))]
      };
    }, [quizSel, tileSel]);
    const visible = first.lastTileBottom !== null && first.lastTileBottom <= vp.height;
    await page.screenshot({ path: `${outDir}/first-${name}.png` });
    await page.screenshot({ path: `${outDir}/full-${name}.png`, fullPage: true });

    const widths = [];
    for (let i = 0; i < 12; i++) {
      const w = await page.$eval(quizSel, el => Math.round(el.getBoundingClientRect().width)).catch(() => null);
      widths.push(w);
      const tile = await page.$(quizSel + ' ' + tileSel);
      if (!tile) break;
      await tile.click();
      await page.waitForTimeout(350);
    }
    const uniqueW = [...new Set(widths.filter(Boolean))];

    const flags = [];
    if (errs.length) flags.push('BŁĘDY: ' + errs.join(' | '));
    if (first.overflowX) flags.push('poziome przewijanie');
    if (vp.width < 900 && !visible) flags.push(`ostatnia odpowiedź 1. kroku poniżej ekranu (${first.lastTileBottom}px > ${vp.height}px)`);
    if (uniqueW.length > 1) flags.push('quiz zmienia szerokość między krokami: ' + widths.join(' / '));
    if (first.tel.length > 1) flags.push('różne numery tel: ' + first.tel.join(', '));
    problems += flags.length;
    console.log(`${name}: odpowiedzi=${first.tiles}, dół ostatniej=${first.lastTileBottom}px, szerokość quizu=${uniqueW.join('/')}, tel=${first.tel.join(',')}`);
    flags.forEach(f => console.log('  ⚠ ' + f));
    await page.close();
  }
  await browser.close();
  console.log(problems ? `${problems} problem(ów)` : 'OK');
  process.exit(problems ? 1 : 0);
})();
