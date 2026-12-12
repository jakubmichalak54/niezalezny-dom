/* Niezależny Dom – logika strony: dane z configu, CTA, przyklejony pasek. */
(function () {
  'use strict';
  var C = window.ND_CONFIG || {};

  /* Jedna wersja strony (budowa). Status Daikin z configu w każdym miejscu oznaczonym data-daikin-status. */
  var status = C.daikinStatus || 'Autoryzowany Serwis Daikin';

  document.querySelectorAll('[data-daikin-status]').forEach(function (el) { el.textContent = status; });
  document.querySelectorAll('[data-daikin-locator]').forEach(function (el) {
    if (C.daikinLocatorUrl) el.href = C.daikinLocatorUrl; else el.remove();
  });

  /* Dane z configu */
  document.querySelectorAll('[data-phone]').forEach(function (el) { el.textContent = C.phone; });
  document.querySelectorAll('[data-phone-link]').forEach(function (el) { el.setAttribute('href', C.phoneHref); });

  // Pomiar kliknięć w KAŻDY link tel: – także te generowane przez quiz (delegacja na dokumencie).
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
      quiz_step: quiz ? quiz.getAttribute('data-step') || '' : ''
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
