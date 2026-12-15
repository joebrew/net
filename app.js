/* ==========================================================================
   net | Interactive Behaviour & Localization (CA / EN)
   Voice: straightforward, strong brand identity, zero em-dashes, zero exclamation marks.
   Math: 1 bottle = 620 g carbs = 28 gels (22 g carbs/gel) @ 15.00 EUR = 0.54 EUR/gel.
   ========================================================================== */

(function () {
  'use strict';

  // Optional: paste a Formspree / Basin endpoint to collect live waitlist signups on GitHub Pages.
  const FORM_ENDPOINT = '';

  const CARBS_PER_GEL = 22;
  const CARBS_PER_BOTTLE = 620;
  const GELS_PER_BOTTLE = Math.floor(CARBS_PER_BOTTLE / CARBS_PER_GEL); // 28 gels
  const BOTTLE_PRICE_EUR = 15;
  const COST_PER_GEL_NET = BOTTLE_PRICE_EUR / GELS_PER_BOTTLE; // ~0.5357 EUR
  const COST_PER_GEL_MARKET = 3.0;

  const translations = {
    ca: {
      nav_phil: 'Per què net',
      nav_formula: 'Fórmula',
      nav_ratio: 'Ràtio 1:1',
      nav_compare: 'Els altres vs. net',
      nav_story: 'Història',
      nav_cta: "Llista d'espera 2027",

      hero_meta: 'SANTA COLOMA DE QUERALT, CATALUNYA · ZERO CONSERVANTS · ZERO RESIDUS',
      hero_tagline: 'Energia sostenible.',
      hero_identity: 'Per al ciclista que respecta el seu cos i respecta la Mare Natura.',
      hero_lead:
        'Quatre ingredients: aigua, sucre, suc de llima i sal. Zero conservants i zero residus. Un sol envàs reutilitzable conté 620 g de carbohidrats (28 gels de 22 g) a 0,54 € per gel.',
      hero_cta_primary: "Apunta't a la llista d'espera (2027)",
      hero_cta_note:
        "Disponible a principis de 2027. Els inscrits a la llista d'espera tindran accés prioritari i un descompte de regal.",
      hero_spec_1: 'ZERO CONSERVANTS',
      hero_spec_2: 'ZERO RESIDUS',
      hero_spec_3: '620 G HC (28 GELS)',
      hero_spec_4: '0,54 € PER GEL',
      video_pause: 'Pausa',
      video_play: 'Reprodueix',

      sec1_label: 'IDENTITAT I PROPÒSIT',
      sec1_heading: 'Zero conservants. Zero residus. Només combustible real.',
      sec1_p1:
        "<strong>net</strong> és per al ciclista que respecta el seu cos i respecta la Mare Natura. No acceptem omplir-nos l'estómac de conservants i aromes sintètiques, ni omplir les carreteres i les butxaques de sobres de plàstic d'un sol ús. Pagues només per allò que et mou endavant: carbohidrats, aigua, llima i sal.",

      pillar1_t: 'Zero conservants',
      pillar1_d: 'Només aigua, sucre, suc de llima i sal. Cap additiu, cap goma ni aroma artificial al teu cos.',
      pillar2_t: 'Zero residus',
      pillar2_d: "Un envàs reutilitzable i un flascó tou al mallot. Cap sobre d'un sol ús a les muntanyes ni a les escombraries.",
      pillar3_t: '0,54 € per gel',
      pillar3_d: '620 g de carbohidrats per 15 €: equival a 28 gels de 22 g, sense intermediaris ni sobres.',
      pillar4_t: 'Fet a Catalunya',
      pillar4_d: 'Nascut a Santa Coloma de Queralt per a ciclistes que estimen les tirades llargues i el territori.',

      sec2_label: 'FÓRMULA I DOSIFICACIÓ',
      sec2_caption: 'ENVÀS REUTILITZABLE (620 G HC / 28 GELS) + FLASCÓ TOU PER AL MALLOT',
      sec2_title: 'Aigua. Sucre. Llima. Sal.',
      sec2_subtitle: 'Quatre ingredients. Zero conservants. 620 g de carbohidrats per envàs (28 gels de 22 g).',

      label_badge: '620 G HC · 28 GELS',
      label_line1: 'GEL ENERGÈTIC · ENVÀS REUTILITZABLE · 22 G CARBOHIDRATS PER GEL',
      label_line2: 'INGREDIENTS: AIGUA, SUCRE, SUC DE LLIMA, SAL.',
      label_line3: 'SANTA COLOMA DE QUERALT, CATALUNYA · 15,00 € (0,54 € / GEL)',
      label_line4: 'ZERO CONSERVANTS · ZERO RESIDUS · RÀTIO 1:1 GLUCOSA:FRUCTOSA',

      ing1_n: 'Aigua',
      ing1_r: "Textura fluida, fàcil d'empassar i ràpida de digerir sense glops forçats.",
      ing2_n: 'Sucre',
      ing2_r: '620 g de carbohidrats per envàs en proporció natural 1:1 de glucosa i fructosa.',
      ing3_n: 'Suc de llima',
      ing3_r: 'Acidesa fresca que talla la dolçor quan portes hores sobre la bici.',
      ing4_n: 'Sal',
      ing4_r: 'Sodi essencial per mantenir la hidratació i evitar rampes.',

      sec_ratio_label: 'RENDIMENT · RÀTIO 1:1 GLUCOSA : FRUCTOSA',
      sec_ratio_title: 'La ràtio 1:1 és gairebé perfecta per al rendiment òptim.',
      sec_ratio_p1:
        'El sucre comú (sacarosa) ja té de manera natural una proporció exacta de 50 % glucosa i 50 % fructosa (1:1). Com que el cos absorbeix cada sucre per una via intestinal diferent (SGLT1 i GLUT5), aquesta combinació permet assimilar més carbohidrats per hora amb millor tolerància digestiva, sense necessitat de pagar per fórmules de laboratori.',
      croissant_kicker: 'VOLS UNA MICA MÉS DE GLUCOSA?',
      croissant_text:
        'Si prefereixes acostar-te a una ràtio 1:0,8 en una sortida llarga, simplement menja un tros de pa o un croissant abans de sortir o a la parada del cafè. El midó es transforma directament en glucosa pura i equilibra la ràtio de manera natural i bona.',
      ratio_card_title: 'COMPOSICIÓ DE CARBOHIDRATS',
      ratio_glu: 'GLUCOSA (SGLT1)',
      ratio_fru: 'FRUCTOSA (GLUT5)',
      rn1_t: 'AMB NET',
      rn1_d: 'Ràtio 1:1 natural directament del sucre. Alta absorció i digestió lleugera.',
      rn2_t: '+ PA O CROISSANT',
      rn2_d: 'Afegeix glucosa pura (midó) per pujar lleugerament la proporció cap a 1:0,8 si ho prefereixes.',

      sec3_label: 'ELS ALTRES VS. NET',
      sec3_title: '620 g de carbohidrats. Dues maneres de fer-ho.',
      sec3_lead:
        'Assumint 22 g de carbohidrats per gel, un sol envàs de net (620 g HC) equival a 28 gels comercials. La diferència en residus i en cost per gel és directa.',

      vs_them_pill: 'ELS ALTRES · 28 SOBRES BUITS',
      vs_them_title: "28 sobres d'un sol ús",
      vs_them_price: '70 € - 98 €',
      vs_them_desc:
        'Sobres buits, arrugats i enganxosos de mil marques per aconseguir els mateixos 620 g de carbohidrats.',

      vs_us_pill: 'NET · 1 ENVÀS = 28 GELS',
      vs_us_title: '1 envàs reutilitzable (620 g HC)',
      vs_us_desc:
        'Mateixos 620 g de carbohidrats (28 gels de 22 g), zero conservants, zero residus i un flascó tou net.',

      cost_kicker: 'DESGLOSSAMENT DE COST PER GEL',
      cost_title: 'Els números clars (base: 22 g de carbohidrats per gel)',
      cost_big_label: 'PER GEL AMB NET (VS. 2,50 € - 3,50 €)',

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
      row5_n: '<strong>0 sobres (zero residus)</strong>',
      row6_m: 'Conservants i additius',
      row6_t: '15+ ingredients, conservants i aromes',
      row6_n: '<strong>0 conservants (4 ingredients reals)</strong>',

      calc_kicker: 'CALCULADORA ANUAL (22 G HC / GEL)',
      calc_title: 'Quants gels prens en una setmana normal?',
      calc_label: 'GELS PER SETMANA:',
      calc_m1: 'SOBRES EVITATS / ANY',
      calc_m2: 'COST ANUAL AMB NET',
      calc_m3: 'ESTALVI ANUAL',
      calc_m3_sub: 'respecte a 3,00 € / gel',

      sec4_label: 'LA NOSTRA HISTÒRIA',
      sec4_caption: 'CONCA DE BARBERÀ · SANTA COLOMA DE QUERALT, CATALUNYA',
      sec4_title: "Nascut a Santa Coloma de Queralt d'una pregunta simple.",
      sec4_byline: 'EN JOSEP (PEP) I EN JOSEPH (JOE)',
      sec4_p1:
        'Després de massa sortides llargues amb butxaques enganxoses, sobres de plàstic i gels de tres euros plens de conservants, en Josep (Pep) i en Joseph (Joe) es van fer una pregunta senzilla: per què pagar això quan el cos només necessita carbohidrats, aigua, acidesa i sal?',
      sec4_p2:
        'Van provar receptes a casa: quatre ingredients, zero conservants, un envàs reutilitzable amb 620 g de carbohidrats i un flascó tou al mallot. Millor digestió, zero residus i 0,54 € per gel. Així va néixer <strong>net</strong>.',

      wl_kicker: 'DISPONIBLE A PRINCIPIS DE 2027',
      wl_title: "Apunta't a la llista d'espera. Sigues dels primers i rep un descompte de regal.",
      wl_desc:
        "Encara no estem venent: el producte sortirà a principis de 2027. Si t'apuntes ara a la llista d'espera, seràs dels primers a tenir-hi accés quan obrim i rebràs un descompte de regal per a la teva primera comanda.",
      wl_p1: '01 · ACCÉS PRIORITARI A PRINCIPIS DE 2027',
      wl_p2: '02 · DESCOMPTE DE REGAL A LA PRIMERA COMANDA',
      wl_p3: '03 · SENSE COMPROMÍS NI CORREU BROSSA',

      form_name_l: 'NOM',
      form_email_l: 'CORREU ELECTRÒNIC',
      form_submit: "Apuntar-me a la llista d'espera",
      form_note: "LLISTA D'ESPERA PER AL 2027 · NOMÉS T'ESCRIUREM QUAN ESTIGUI DISPONIBLE",
      form_err: 'Introdueix un nom i una adreça de correu vàlida.',
      form_ok: "INSCRIT A LA LLISTA D'ESPERA 2027. REBRÀS ACCÉS PRIORITARI I EL TEU DESCOMPTE DE REGAL.",

      footer_copy: '© 2026 net · Els Joseps · Santa Coloma de Queralt',
      footer_video_credit: 'Vídeo rural:'
    },

    en: {
      nav_phil: 'Why net',
      nav_formula: 'Formula',
      nav_ratio: '1:1 Ratio',
      nav_compare: 'Them vs. us',
      nav_story: 'Story',
      nav_cta: '2027 Waitlist',

      hero_meta: 'SANTA COLOMA DE QUERALT, CATALONIA · ZERO PRESERVATIVES · ZERO WASTE',
      hero_tagline: 'Sustainable energy.',
      hero_identity: 'For the cyclist who respects their body and respects Mother Nature.',
      hero_lead:
        'Four ingredients: water, sugar, lime juice, and salt. Zero preservatives and zero waste. One reusable bottle holds 620 g of carbs (28 gels at 22 g each) at €0.54 per gel.',
      hero_cta_primary: 'Join the Early 2027 Waitlist',
      hero_cta_note:
        'Available in early 2027. Waitlist members get first access at launch plus a gift discount on their first order.',
      hero_spec_1: 'ZERO PRESERVATIVES',
      hero_spec_2: 'ZERO WASTE',
      hero_spec_3: '620 G CARBS (28 GELS)',
      hero_spec_4: '€0.54 PER GEL',
      video_pause: 'Pause',
      video_play: 'Play',

      sec1_label: 'IDENTITY & PURPOSE',
      sec1_heading: 'Zero preservatives. Zero waste. Pure real fuel.',
      sec1_p1:
        '<strong>net</strong> is built for the cyclist who respects their body and respects Mother Nature. No stuffing your stomach with preservatives and synthetic flavorings, and no littering roads or jersey pockets with single-use plastic wrappers. You pay only for what moves you forward: carbs, water, lime, and salt.',

      pillar1_t: 'Zero preservatives',
      pillar1_d: 'Only water, sugar, lime juice, and salt. No additives, gums, or artificial flavors in your body.',
      pillar2_t: 'Zero waste',
      pillar2_d: 'One reusable bottle and one soft flask in your pocket. Zero single-use sachets in nature or landfills.',
      pillar3_t: '€0.54 per gel',
      pillar3_d: '620 g of carbs for €15: equal to 28 gels of 22 g, with no middlemen or plastic sachets.',
      pillar4_t: 'Made in Catalonia',
      pillar4_d: 'Born in Santa Coloma de Queralt for cyclists who care about long rides and the land they ride through.',

      sec2_label: 'FORMULA & DOSING',
      sec2_caption: 'REUSABLE BOTTLE (620 G CARBS / 28 GELS) + SOFT FLASK FOR YOUR JERSEY',
      sec2_title: 'Water. Sugar. Lime. Salt.',
      sec2_subtitle: 'Four ingredients. Zero preservatives. 620 g of carbs per bottle (28 gels at 22 g).',

      label_badge: '620 G CARBS · 28 GELS',
      label_line1: 'ENDURANCE GEL · REUSABLE BOTTLE · 22 G CARBS PER GEL',
      label_line2: 'INGREDIENTS: WATER, SUGAR, LIME JUICE, SALT.',
      label_line3: 'SANTA COLOMA DE QUERALT, CATALONIA · €15.00 (€0.54 / GEL)',
      label_line4: 'ZERO PRESERVATIVES · ZERO WASTE · 1:1 GLUCOSE:FRUCTOSE RATIO',

      ing1_n: 'Water',
      ing1_r: 'Fluid texture that goes down easily and digests fast without forced gulps.',
      ing2_n: 'Sugar',
      ing2_r: '620 g of carbs per bottle in a natural 1:1 glucose-to-fructose ratio.',
      ing3_n: 'Lime juice',
      ing3_r: 'Fresh citrus acidity that cuts through sweetness deep into long rides.',
      ing4_n: 'Salt',
      ing4_r: 'Essential sodium to support hydration and help prevent cramping.',

      sec_ratio_label: 'PERFORMANCE · 1:1 GLUCOSE : FRUCTOSE RATIO',
      sec_ratio_title: 'The 1:1 ratio is almost perfect for optimal performance.',
      sec_ratio_p1:
        'Plain sugar (sucrose) naturally gives you an exact 50% glucose and 50% fructose (1:1) split. Because your gut absorbs glucose and fructose through two separate transporters (SGLT1 and GLUT5), a 1:1 ratio unlocks high hourly carb oxidation with smooth digestion, without paying for lab-engineered hydrogels.',
      croissant_kicker: 'WANT SLIGHTLY MORE GLUCOSE?',
      croissant_text:
        'If you prefer to nudge the ratio closer to 1:0.8 on a big ride, simply eat a piece of bread or a croissant before rolling out or at the coffee stop. Starch breaks down straight into pure glucose, balancing the ratio naturally and enjoyably.',
      ratio_card_title: 'CARBOHYDRATE SPLIT',
      ratio_glu: 'GLUCOSE (SGLT1)',
      ratio_fru: 'FRUCTOSE (GLUT5)',
      rn1_t: 'WITH NET',
      rn1_d: 'Natural 1:1 split straight from sucrose. High absorption and easy digestion.',
      rn2_t: '+ BREAD OR CROISSANT',
      rn2_d: 'Adds pure glucose (starch) to nudge your ride ratio slightly toward 1:0.8 whenever you want.',

      sec3_label: 'THEM VS. US',
      sec3_title: '620 g of carbs. Two ways to carry it.',
      sec3_lead:
        'At 22 g of carbs per gel, a single bottle of net (620 g carbs) replaces 28 commercial gel sachets. The difference in trash and cost per gel is clear.',

      vs_them_pill: 'THEM · 28 EMPTY PACKETS',
      vs_them_title: '28 single-use gel packets',
      vs_them_price: '€70 - €98',
      vs_them_desc:
        'Empty, crumpled, sticky packets from an assortment of brands just to carry the same 620 g of carbs.',

      vs_us_pill: 'NET · 1 BOTTLE = 28 GELS',
      vs_us_title: '1 reusable bottle (620 g carbs)',
      vs_us_desc:
        'The same 620 g of carbs (28 gels at 22 g), zero preservatives, zero waste, and one clean soft flask.',

      cost_kicker: 'COST PER GEL BREAKDOWN',
      cost_title: 'Plain math (baseline: 22 g of carbs per gel)',
      cost_big_label: 'PER GEL WITH NET (VS. €2.50 - €3.50)',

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
      row5_n: '<strong>0 sachets (zero waste)</strong>',
      row6_m: 'Preservatives & additives',
      row6_t: '15+ ingredients, preservatives & flavorings',
      row6_n: '<strong>0 preservatives (4 real ingredients)</strong>',

      calc_kicker: 'ANNUAL CALCULATOR (22 G CARBS / GEL)',
      calc_title: 'How many gels do you take in a typical week?',
      calc_label: 'GELS PER WEEK:',
      calc_m1: 'SACHETS AVOIDED / YEAR',
      calc_m2: 'ANNUAL COST WITH NET',
      calc_m3: 'ANNUAL SAVINGS',
      calc_m3_sub: 'compared to €3.00 / gel',

      sec4_label: 'OUR STORY',
      sec4_caption: 'CONCA DE BARBERÀ · SANTA COLOMA DE QUERALT, CATALONIA',
      sec4_title: 'Started in Santa Coloma de Queralt from one simple question.',
      sec4_byline: 'JOSEP (PEP) & JOSEPH (JOE)',
      sec4_p1:
        'After too many long rides with sticky pockets, plastic wrappers, and three-euro gels full of preservatives, Josep (Pep) and Joseph (Joe) asked a simple question: why pay that when your body only needs carbs, water, acidity, and salt?',
      sec4_p2:
        'They tested recipes at home: four ingredients, zero preservatives, one reusable bottle with 620 g of carbs, and a soft flask in the jersey pocket. Easier digestion, zero waste, and €0.54 per gel. That became <strong>net</strong>.',

      wl_kicker: 'AVAILABLE IN EARLY 2027',
      wl_title: 'Join the waitlist. Be first in line and receive a gift discount.',
      wl_desc:
        'We are not selling yet: net launches in early 2027. Join the waiting list today to be first to get access when doors open and receive a gift discount on your first order.',
      wl_p1: '01 · FIRST ACCESS IN EARLY 2027',
      wl_p2: '02 · GIFT DISCOUNT ON YOUR FIRST ORDER',
      wl_p3: '03 · NO COMMITMENT AND NO SPAM',

      form_name_l: 'NAME',
      form_email_l: 'EMAIL ADDRESS',
      form_submit: 'Join the 2027 Waitlist',
      form_note: 'EARLY 2027 WAITING LIST · WE WILL ONLY WRITE WHEN LAUNCH OPENS',
      form_err: 'Please enter a valid name and email address.',
      form_ok: 'YOU ARE ON THE 2027 WAITLIST. YOU WILL GET FIRST ACCESS AND YOUR GIFT DISCOUNT.',

      footer_copy: '© 2026 net · Els Joseps · Santa Coloma de Queralt',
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

  /* ------------------------------------------------------------------------
     6. Early 2027 Waitlist Form
     ------------------------------------------------------------------------ */
  const form = document.getElementById('waitlist-form');
  const feedback = document.getElementById('form-feedback');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailOk) {
      feedback.textContent = translations[currentLang].form_err;
      feedback.classList.remove('is-success');
      feedback.classList.add('is-error');
      return;
    }

    if (FORM_ENDPOINT) {
      try {
        await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, launch: 'Early 2027 Waitlist', lang: currentLang })
        });
      } catch (_) {}
    }

    try {
      const existing = JSON.parse(localStorage.getItem('net_waitlist_2027') || '[]');
      existing.push({ name, email, timestamp: new Date().toISOString() });
      localStorage.setItem('net_waitlist_2027', JSON.stringify(existing));
    } catch (_) {}

    feedback.textContent = translations[currentLang].form_ok;
    feedback.classList.remove('is-error');
    feedback.classList.add('is-success');
    form.reset();
  });
})();
