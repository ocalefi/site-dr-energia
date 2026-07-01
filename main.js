/* ── Calculator ── */
document.addEventListener("DOMContentLoaded", function () {
  const slider        = document.getElementById('billSlider');
  const billDisplay   = document.getElementById('billDisplay');
  const savingsDisplay= document.getElementById('savingsDisplay');
  const yearBtns      = document.querySelectorAll('.dr-year-btn');

  if (!slider) return;

  let currentYears = 1;

  const formatCurrency = (value) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const updateSliderFill = () => {
    const pct = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
    slider.style.setProperty('--pct', pct + '%');
  };

  const calculateSavings = () => {
    const bill          = parseFloat(slider.value);
    const totalSavings  = bill * 0.20 * 12 * currentYears;
    billDisplay.textContent    = formatCurrency(bill);
    savingsDisplay.textContent = 'Até ' + formatCurrency(totalSavings);
    updateSliderFill();
  };

  slider.addEventListener('input', calculateSavings);

  yearBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      yearBtns.forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      currentYears = parseInt(e.currentTarget.getAttribute('data-years'), 10);
      calculateSavings();
    });
  });

  calculateSavings();
});

/* ── Mobile nav toggle ── */
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');

  if (!toggle || !links) return;

  const closeMenu = () => {
    links.classList.remove('open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Serviços: toggle accordion no mobile
  const servicesItem = links.querySelector('.has-dropdown');
  if (servicesItem) {
    servicesItem.querySelector('a').addEventListener('click', e => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        servicesItem.classList.toggle('mob-open');
      }
    });
  }

  // fechar no clique fora (click + touchstart para mobile)
  ['click', 'touchstart'].forEach(evt => {
    document.addEventListener(evt, e => {
      if (!toggle.contains(e.target) && !links.contains(e.target)) {
        closeMenu();
      }
    }, { passive: true });
  });
})();

/* ── Header scroll: adiciona classe .scrolled para background sólido ── */
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── Steps: clique nos path-cards troca consumidor ↔ investidor ── */
(function () {
  const stepsSection = document.getElementById('passos');
  const pathCards    = document.querySelectorAll('.path-card');

  if (!stepsSection || !pathCards.length) return;

  pathCards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();

      /* remove ativo de todos */
      pathCards.forEach(c => c.classList.remove('path-active'));
      /* marca o clicado */
      card.classList.add('path-active');

      /* inverte os steps conforme o card */
      if (card.href && card.href.includes('investimentos')) {
        stepsSection.classList.add('show-investor');
      } else {
        stepsSection.classList.remove('show-investor');
      }
    });
  });

  /* estado inicial: consumidor ativo */
  const consumerCard = document.querySelector('.path-card:not([href="investimentos.html"])');
  if (consumerCard) consumerCard.classList.add('path-active');
})();

/* ── FAQ accordion ── */
(function () {
  document.querySelectorAll('.faq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });
})();

/* ── Scroll-reveal (IntersectionObserver) ── */
(function () {
  const targets = document.querySelectorAll(
    '.benefit-card, .service-card, .step, .env-card, .app-card, .path-card'
  );

  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.55s ease, transform 0.55s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }
  `;
  document.head.appendChild(style);

  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });

  targets.forEach(el => io.observe(el));
})();
