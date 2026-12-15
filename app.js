/* ==========================================================================
   net. | Interactive Behaviour & Localization (CA / EN)
   Voice: calm, straightforward, no em-dashes, no exclamation marks.
   Math: 1 bottle = 620 g carbs = 28 gels (22 g carbs/gel) @ 15.00 EUR = 0.54 EUR/gel.
   ========================================================================== */

(function () {
  'use strict';

  const CARBS_PER_GEL = 22;
  const CARBS_PER_BOTTLE = 620;
  const GELS_PER_BOTTLE = Math.floor(CARBS_PER_BOTTLE / CARBS_PER_GEL); // 28 gels
  const BOTTLE_PRICE_EUR = 15;
  const COST_PER_GEL_NET = BOTTLE_PRICE_EUR / GELS_PER_BOTTLE; // ~0.5357 EUR
  const COST_PER_GEL_MARKET = 3.0;

  const translations = {
    ca: {
      nav_phil: 'Per què net.',
      nav_formula: 'Fórmula',
      nav_compare: 'Els altres vs. net.',
      nav_story: 'Història',

      hero_meta: 'SANTA COLOMA DE QUERALT, CATALUNYA',
      hero_tagline: 'Energia sostenible.',
      hero_lead:
        "Gel energètic de quatre ingredients: aigua, sucre, suc de llima i sal. Un sol envàs reutilitzable conté 620 g de carbohidrats (28 gels de 22 g), sense sobres d'un sol ús i a 0,54 € per gel.",
      hero_cta_primary: 'Els altres vs. net.',
      hero_cta_secondary: 'Veure la fórmula',
      hero_spec_1: '620 G CARBOHIDRATS',
      hero_spec_2: '28 GELS (22 G / GEL)',
      hero_spec_3: '0,54 € PER GEL',
      video_pause: 'Pausa',
      video_play: 'Reprodueix',

      sec1_label: 'PER QUÈ NET.',
      sec1_heading: 'Només allò que el cos necessita. Res més.',
      sec1_p1:
        "La nutrició esportiva s'ha omplert d'additius, sobres de plàstic i preus inflats. Amb <strong>net.</strong> pagues només pel combustible real: carbohidrats, aigua, llima i sal. En un envàs reutilitzable amb 620 g de carbohidrats (28 gels), a una fracció del preu habitual.",

      pillar1_t: 'Pur',
      pillar1_d: 'Només aigua, sucre, suc de llima i sal. Sense conservants ni aromes artificials.',
      pillar2_t: '0,54 € per gel',
      pillar2_d: '620 g de carbohidrats per 15 €: equival a 28 gels de 22 g, sense intermediaris ni sobres.',
      pillar3_t: 'Zero sobres',
      pillar3_d: 'Omples un flascó tou reutilitzable abans de sortir. Cap embolcall enganxós al mallot.',
      pillar4_t: 'Fet aquí',
      pillar4_d: 'Nascut a Santa Coloma de Queralt i pensat per a tirades llargues per carretera i muntanya.',

      sec2_label: 'FÓRMULA I DOSIFICACIÓ',
      sec2_caption: 'ENVÀS REUTILITZABLE (620 G HC / 28 GELS) + FLASCÓ TOU PER AL MALLOT',
      sec2_title: 'Aigua. Sucre. Llima. Sal.',
      sec2_subtitle: 'Quatre ingredients. 620 g de carbohidrats per envàs. 28 gels de 22 g.',

      label_badge: '620 G HC · 28 GELS',
      label_line1: 'GEL ENERGÈTIC · ENVÀS REUTILITZABLE · 22 G CARBOHIDRATS PER GEL',
      label_line2: 'INGREDIENTS: AIGUA, SUCRE, SUC DE LLIMA, SAL.',
      label_line3: 'SANTA COLOMA DE QUERALT, CATALUNYA · 15,00 € (0,54 € / GEL)',
      label_line4: "ENERGIA SOSTENIBLE. · ZERO SOBRES D'UN SOL ÚS",

      ing1_n: 'Aigua',
      ing1_r: "Textura fluida, fàcil d'empassar i ràpida de digerir sense glops forçats.",
      ing2_n: 'Sucre',
      ing2_r: '620 g de carbohidrats per envàs (glucosa i fructosa en proporció natural).',
      ing3_n: 'Suc de llima',
      ing3_r: 'Acidesa fresca que talla la dolçor quan portes hores sobre la bici.',
      ing4_n: 'Sal',
      ing4_r: 'Sodi essencial per mantenir la hidratació i evitar rampes.',

      sec3_label: 'ELS ALTRES VS. NET.',
      sec3_title: '620 g de carbohidrats. Dues maneres de fer-ho.',
      sec3_lead:
        'Assumint 22 g de carbohidrats per gel, un sol envàs de net. (620 g HC) equival a 28 gels comercials. La diferència en residus i en cost per gel és directa.',

      vs_them_pill: 'ELS ALTRES · 28 SOBRES',
      vs_them_title: "28 sobres d'un sol ús",
      vs_them_price: '70 € - 98 €',
      vs_them_desc:
        'Plàstic, alumini, llengüetes estripades i butxaques enganxoses per aconseguir els mateixos 620 g de carbohidrats.',

      vs_us_pill: 'NET. · 1 ENVÀS = 28 GELS',
      vs_us_title: '1 envàs reutilitzable (620 g HC)',
      vs_us_desc:
        "Mateixos 620 g de carbohidrats (28 gels de 22 g), zero sobres d'un sol ús i un flascó tou net al mallot.",

      cost_kicker: 'DESGLOSSAMENT DE COST PER GEL',
      cost_title: 'Els números clars (base: 22 g de carbohidrats per gel)',
      cost_big_label: 'PER GEL AMB NET. (VS. 2,50 € - 3,50 €)',

      th_metric: 'MÈTRICA',
      th_them: 'ELS ALTRES (SOBRES)',
      row1_m: 'Carbohidrats per envàs',
      row1_t: '22 g (1 gel)',
      row1_n: '<strong>620 g (28 gels de 22 g)</strong>',
      row2_m: 'Cost per gel (22 g HC)',
      row2_t: '2,50 € - 3,50 €',
      row3_m: 'Cost de 28 gels (620 g HC)',
      row3_t: '70,00 € - 98,00 € (mitjana 84 €)',
      row4_m: 'Cost per 100 g de carbohidrats',
      row4_t: '11,36 € - 15,91 €',
      row5_m: 'Residu per cada 620 g de carbohidrats',
      row5_t: '28 sobres de plàstic',
      row5_n: '<strong>0 sobres</strong>',
      row6_m: 'Ingredients',
      row6_t: '15+ (conservants, gomes, aromes)',
      row6_n: '<strong>4 (aigua, sucre, llima, sal)</strong>',

      calc_kicker: 'CALCULADORA ANUAL (22 G HC / GEL)',
      calc_title: 'Quants gels prens en una setmana normal?',
      calc_label: 'GELS PER SETMANA:',
      calc_m1: 'SOBRES EVITATS / ANY',
      calc_m2: 'COST ANUAL AMB NET.',
      calc_m3: 'ESTALVI ANUAL',
      calc_m3_sub: 'respecte a 3,00 € / gel',

      sec4_label: 'LA NOSTRA HISTÒRIA',
      sec4_caption: 'CONCA DE BARBERÀ · SANTA COLOMA DE QUERALT, CATALUNYA',
      sec4_title: "Nascut a Santa Coloma de Queralt d'una pregunta simple.",
      sec4_byline: 'EN JOSEP (PEP) I EN JOSEPH (JOE)',
      sec4_p1:
        "Després de massa sortides llargues amb butxaques enganxoses, sobres de plàstic i gels de tres euros plens d'additius, en Josep (Pep) i en Joseph (Joe) es van fer una pregunta senzilla: per què pagar això quan el cos només necessita carbohidrats, aigua, acidesa i sal?",
      sec4_p2:
        'Van provar receptes a casa: quatre ingredients, un envàs reutilitzable amb 620 g de carbohidrats i un flascó tou al mallot. Millor digestió a la quarta hora, zero escombraries i 0,54 € per gel. Així va néixer <strong>net.</strong>',

      footer_copy: '© 2026 net. · Els Joseps · Santa Coloma de Queralt',
      footer_video_credit: 'Vídeo rural:'
    },

    en: {
      nav_phil: 'Why net.',
      nav_formula: 'Formula',
      nav_compare: 'Them vs. us',
      nav_story: 'Story',

      hero_meta: 'SANTA COLOMA DE QUERALT, CATALONIA',
      hero_tagline: 'Sustainable energy.',
      hero_lead:
        'Four-ingredient endurance gel: water, sugar, lime juice, and salt. One reusable bottle holds 620 g of carbs (28 gels at 22 g each), with zero single-use sachets at €0.54 per gel.',
      hero_cta_primary: 'Them vs. us',
      hero_cta_secondary: 'See the formula',
      hero_spec_1: '620 G CARBS',
      hero_spec_2: '28 GELS (22 G / GEL)',
      hero_spec_3: '€0.54 PER GEL',
      video_pause: 'Pause',
      video_play: 'Play',

      sec1_label: 'WHY NET.',
      sec1_heading: 'Only what your body needs. Nothing else.',
      sec1_p1:
        'Sports nutrition is packed with additives, plastic wrappers, and inflated markups. With <strong>net.</strong> you pay only for real fuel: carbs, water, lime, and salt. One reusable bottle holds 620 g of carbs (28 gels) at a fraction of the usual price.',

      pillar1_t: 'Pure',
      pillar1_d: 'Only water, sugar, lime juice, and salt. No preservatives or artificial flavors.',
      pillar2_t: '€0.54 per gel',
      pillar2_d: '620 g of carbs for €15: equal to 28 gels of 22 g, with no middlemen or sachets.',
      pillar3_t: 'Zero wrappers',
      pillar3_d: 'Fill a reusable soft flask before you ride. No sticky plastic trash in your jersey.',
      pillar4_t: 'Made locally',
      pillar4_d: 'Born in Santa Coloma de Queralt and built for long days on the road and trail.',

      sec2_label: 'FORMULA & DOSING',
      sec2_caption: 'REUSABLE BOTTLE (620 G CARBS / 28 GELS) + SOFT FLASK FOR YOUR JERSEY',
      sec2_title: 'Water. Sugar. Lime. Salt.',
      sec2_subtitle: 'Four ingredients. 620 g of carbs per bottle. 28 gels of 22 g.',

      label_badge: '620 G CARBS · 28 GELS',
      label_line1: 'ENDURANCE GEL · REUSABLE BOTTLE · 22 G CARBS PER GEL',
      label_line2: 'INGREDIENTS: WATER, SUGAR, LIME JUICE, SALT.',
      label_line3: 'SANTA COLOMA DE QUERALT, CATALONIA · €15.00 (€0.54 / GEL)',
      label_line4: 'SUSTAINABLE ENERGY. · ZERO SINGLE-USE SACHETS',

      ing1_n: 'Water',
      ing1_r: 'Fluid texture that goes down easily and digests fast without forced gulps.',
      ing2_n: 'Sugar',
      ing2_r: '620 g of carbs per bottle (natural glucose and fructose ratio).',
      ing3_n: 'Lime juice',
      ing3_r: 'Fresh citrus acidity that cuts through sweetness deep into long rides.',
      ing4_n: 'Salt',
      ing4_r: 'Essential sodium to support hydration and help prevent cramping.',

      sec3_label: 'THEM VS. US',
      sec3_title: '620 g of carbs. Two ways to carry it.',
      sec3_lead:
        'At 22 g of carbs per gel, a single bottle of net. (620 g carbs) replaces 28 commercial gel sachets. The difference in trash and cost per gel is clear.',

      vs_them_pill: 'THEM · 28 PACKETS',
      vs_them_title: '28 single-use gel packets',
      vs_them_price: '€70 - €98',
      vs_them_desc:
        'Plastic, foil, ripped tear-tabs, and sticky pockets just to carry the same 620 g of carbs.',

      vs_us_pill: 'NET. · 1 BOTTLE = 28 GELS',
      vs_us_title: '1 reusable bottle (620 g carbs)',
      vs_us_desc:
        'The same 620 g of carbs (28 gels at 22 g), zero single-use sachets, and one clean soft flask.',

      cost_kicker: 'COST PER GEL BREAKDOWN',
      cost_title: 'Plain math (baseline: 22 g of carbs per gel)',
      cost_big_label: 'PER GEL WITH NET. (VS. €2.50 - €3.50)',

      th_metric: 'METRIC',
      th_them: 'THEM (SACHETS)',
      row1_m: 'Carbs per container',
      row1_t: '22 g (1 gel)',
      row1_n: '<strong>620 g (28 gels at 22 g)</strong>',
      row2_m: 'Cost per gel (22 g carbs)',
      row2_t: '€2.50 - €3.50',
      row3_m: 'Cost of 28 gels (620 g carbs)',
      row3_t: '€70.00 - €98.00 (avg. €84)',
      row4_m: 'Cost per 100 g of carbs',
      row4_t: '€11.36 - €15.91',
      row5_m: 'Waste per 620 g of carbs',
      row5_t: '28 plastic sachets',
      row5_n: '<strong>0 sachets</strong>',
      row6_m: 'Ingredients',
      row6_t: '15+ (preservatives, gums, flavors)',
      row6_n: '<strong>4 (water, sugar, lime, salt)</strong>',

      calc_kicker: 'ANNUAL CALCULATOR (22 G CARBS / GEL)',
      calc_title: 'How many gels do you take in a typical week?',
      calc_label: 'GELS PER WEEK:',
      calc_m1: 'SACHETS AVOIDED / YEAR',
      calc_m2: 'ANNUAL COST WITH NET.',
      calc_m3: 'ANNUAL SAVINGS',
      calc_m3_sub: 'compared to €3.00 / gel',

      sec4_label: 'OUR STORY',
      sec4_caption: 'CONCA DE BARBERÀ · SANTA COLOMA DE QUERALT, CATALONIA',
      sec4_title: 'Started in Santa Coloma de Queralt from one simple question.',
      sec4_byline: 'JOSEP (PEP) & JOSEPH (JOE)',
      sec4_p1:
        'After too many long rides with sticky pockets, plastic wrappers, and three-euro gels full of additives, Josep (Pep) and Joseph (Joe) asked a simple question: why pay that when your body only needs carbs, water, acidity, and salt?',
      sec4_p2:
        'They tested recipes at home: four ingredients, one reusable bottle with 620 g of carbs, and a soft flask in the jersey pocket. Easier digestion in hour four, zero trash, and €0.54 per gel. That became <strong>net.</strong>',

      footer_copy: '© 2026 net. · Els Joseps · Santa Coloma de Queralt',
      footer_video_credit: 'Rural cycling footage:'
    }
  };

  let currentLang = 'ca';

  /* ------------------------------------------------------------------------
     1. Sticky Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function updateHeaderScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('is-open');
    header.classList.toggle('is-menu-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      header.classList.remove('is-menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });

  /* ------------------------------------------------------------------------
     2. Hero Video Playback Toggle
     ------------------------------------------------------------------------ */
  const heroVideo = document.getElementById('hero-video');
  const videoToggle = document.getElementById('video-toggle');
  const videoToggleIcon = videoToggle.querySelector('.video-toggle-icon');
  const videoToggleLabel = document.getElementById('video-toggle-label');

  function syncVideoControl() {
    const paused = heroVideo.paused;
    videoToggleIcon.textContent = paused ? '▶' : 'II';
    videoToggleLabel.textContent = paused
      ? translations[currentLang].video_play
      : translations[currentLang].video_pause;
    videoToggleLabel.setAttribute('data-i18n', paused ? 'video_play' : 'video_pause');
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReducedMotion.matches) {
    heroVideo.pause();
  }

  videoToggle.addEventListener('click', () => {
    if (heroVideo.paused) {
      heroVideo.play().catch(() => {});
    } else {
      heroVideo.pause();
    }
    syncVideoControl();
  });

  heroVideo.addEventListener('play', syncVideoControl);
  heroVideo.addEventListener('pause', syncVideoControl);

  /* ------------------------------------------------------------------------
     3. Annual Calculator (22 g carbs/gel, 620 g carbs = 28 gels/bottle)
     ------------------------------------------------------------------------ */
  const slider = document.getElementById('gels-slider');
  const gelsVal = document.getElementById('gels-value');
  const calcSachets = document.getElementById('calc-sachets');
  const calcCarbs = document.getElementById('calc-carbs');
  const calcNetCost = document.getElementById('calc-net-cost');
  const calcBottles = document.getElementById('calc-bottles');
  const calcSavings = document.getElementById('calc-savings');

  function updateCalculator() {
    const perWeek = Number(slider.value);
    const annualGels = perWeek * 52;
    const annualCarbs = annualGels * CARBS_PER_GEL;
    const bottles = Math.max(1, Math.ceil(annualGels / GELS_PER_BOTTLE));
    const netCost = Math.round(annualGels * COST_PER_GEL_NET);
    const marketCost = Math.round(annualGels * COST_PER_GEL_MARKET);
    const savings = marketCost - netCost;

    const locale = currentLang === 'ca' ? 'ca-ES' : 'en-US';
    gelsVal.textContent = String(perWeek);
    calcSachets.textContent = annualGels.toLocaleString(locale);

    if (currentLang === 'ca') {
      calcCarbs.textContent = `${annualCarbs.toLocaleString(locale)} g de carbohidrats`;
      calcNetCost.textContent = `${netCost} €`;
      calcSavings.textContent = `${savings} €`;
      calcBottles.textContent =
        bottles === 1 ? '~1 envàs (0,54 €/gel)' : `~${bottles} envasos (0,54 €/gel)`;
    } else {
      calcCarbs.textContent = `${annualCarbs.toLocaleString(locale)} g of carbs`;
      calcNetCost.textContent = `€${netCost}`;
      calcSavings.textContent = `€${savings}`;
      calcBottles.textContent =
        bottles === 1 ? '~1 bottle (€0.54/gel)' : `~${bottles} bottles (€0.54/gel)`;
    }
  }

  slider.addEventListener('input', updateCalculator);
  updateCalculator();

  /* ------------------------------------------------------------------------
     4. Language Switcher (CA / EN)
     ------------------------------------------------------------------------ */
  const langButtons = document.querySelectorAll('.lang-btn');

  function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = translations[lang][key];
      if (!val) return;
      if (val.includes('<')) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    syncVideoControl();
    updateCalculator();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     5. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
