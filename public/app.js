document.addEventListener('DOMContentLoaded', () => {

  // Sticky navbar
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Mobile menu
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // Calculadora
  let selectedPrice = 55;
  let selectedName = 'Sesión individual';
  let sessions = 1;
  let evalSelected = false;

  const totalEl = document.getElementById('calc-total');
  const sessionsLabel = document.getElementById('num-sessions-label');
  const summaryServiceName = document.getElementById('summary-service-name');
  const summaryServicePrice = document.getElementById('summary-service-price');
  const summarySessionsLabel = document.getElementById('summary-sessions-label');
  const summarySessionsPrice = document.getElementById('summary-sessions-price');
  const summaryEvalRow = document.getElementById('summary-eval-row');

  function updateCalc() {
    if (!totalEl) return;
    const base = selectedPrice * sessions;
    const extras = evalSelected ? 35 : 0;
    const total = base + extras;

    sessionsLabel.textContent = sessions;
    summaryServiceName.textContent = selectedName;
    summaryServicePrice.textContent = selectedPrice + ' €/ses.';
    summarySessionsLabel.textContent = '× ' + sessions + ' sesión' + (sessions > 1 ? 'es' : '');
    summarySessionsPrice.textContent = base + ' €';
    summaryEvalRow.style.display = evalSelected ? 'flex' : 'none';

    totalEl.style.opacity = '0.4';
    setTimeout(() => {
      totalEl.textContent = total + ' €';
      totalEl.style.opacity = '1';
    }, 100);
  }

  document.querySelectorAll('#calc-service .calc-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#calc-service .calc-opt').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedPrice = parseInt(btn.dataset.price);
      selectedName = btn.dataset.name;
      updateCalc();
    });
  });

  const rangeEl = document.getElementById('sessions-range');
  if (rangeEl) rangeEl.addEventListener('input', () => { sessions = parseInt(rangeEl.value); updateCalc(); });

  const addonEval = document.getElementById('addon-eval');
  if (addonEval) addonEval.addEventListener('click', () => { evalSelected = !evalSelected; addonEval.classList.toggle('selected', evalSelected); updateCalc(); });

  updateCalc();

});
