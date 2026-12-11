(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = id => document.getElementById(id);
  const TARIFF = 10; // אגורות לשנייה לכל מסך — זהה לתעריף במערכת
  const fmt = n => n.toLocaleString('he-IL');

  /* מחשבון מחיר */
  const form = $('calc');
  if (form) {
    const screens = $('screens'), plays = $('plays');
    const fill = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
    function update() {
      const len = +form.querySelector('input[name=len]:checked').value;
      const s = +screens.value, p = +plays.value;
      const agorot = len * p * s * TARIFF;
      const shekel = agorot / 100;
      $('screensOut').textContent = fmt(s);
      $('playsOut').textContent = fmt(p);
      $('total').textContent = (Number.isInteger(shekel) ? fmt(shekel) : shekel.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })) + ' ₪';
      $('totalSub').textContent = `${fmt(s * p)} שידורים · ${fmt(s * p * len)} שניות שידור`;
      const body = `שלום, אשמח להצעה: מודעה של ${len} שניות, ${s} מסכים, ${p} שידורים בכל מסך (הערכה: ${shekel} ₪).`;
      $('calcCta').href = 'mailto:wokiface@gmail.com?subject=' + encodeURIComponent('בקשת הצעת פרסום') + '&body=' + encodeURIComponent(body);
      fill(screens); fill(plays);
    }
    form.addEventListener('input', update);
    form.addEventListener('submit', e => e.preventDefault());
    update();
  }

  /* כותרת עליונה בגלילה */
  const top = document.querySelector('.top');
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* הופעה הדרגתית */
  const els = document.querySelectorAll('.sec-head, .steps li, .places li, .why-card, .benefit-copy, .benefit-card, .swatch, .panel, .show-media, .show-copy, .price-copy, .calc, .card, .qa details, .cta-in');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
  }
})();
