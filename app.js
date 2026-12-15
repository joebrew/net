/* ==========================================================================
   net. — Interactive Behaviour & Localization (CA / EN)
   Voice: calm, precise, no exclamation marks (net.pdf Section 09).
   ========================================================================== */

(function () {
  'use strict';

  // Optional: paste your Formspree / Basin endpoint here to receive live email submissions on GitHub Pages.
  const FORM_ENDPOINT = '';

  const translations = {
    ca: {
      nav_phil: 'Filosofia',
      nav_formula: 'Fórmula',
      nav_compare: 'Comparativa',
      nav_story: 'Història',
      nav_lot: 'Lot 01',
      nav_cta: 'Reservar Lot 01',

      hero_meta: 'SANTA COLOMA DE QUERALT, CATALUNYA · VENDA DIRECTA · LOT 01 / 50 KG',
      hero_tagline: 'Energia sostenible.',
      hero_lead:
        "Gel energètic minimalista distribuït directament en ampolles reutilitzables d'1 litre. Quatre ingredients reals —aigua, sucre, suc de llima i sal—, zero sobres d'un sol ús i un preu radicalment honest.",
      hero_cta_primary: 'Reservar Lot 01 — 15 €',
      hero_cta_secondary: 'Veure la fórmula',
      hero_spec_1: '4 INGREDIENTS',
      hero_spec_2: '1.000 ML / ~20 DOSIS',
      hero_spec_3: '~0,75 € PER DOSI',
      video_pause: 'Pausa',
      video_play: 'Reprodueix',

      sec1_label: 'FILOSOFIA I IDENTITAT',
      sec1_quote: "«La forma més alta de luxe en l'esport és la claredat.»",
      sec1_p1:
        "La nutrició esportiva s'ha tornat sorollosa, artificiosa i plena de residus. <strong>net.</strong> respira la disciplina estètica del ciclisme contemporani i dels torradors de cafè d'especialitat —on cada detall i cada envàs està pensat amb ofici—, però manté un preu assequible perquè rebutgem cobrar a l'esportista tot allò que és prescindible.",
      sec1_p2:
        "En català, <em>net</em> vol dir pur, sense impureses ni artificis; en el llenguatge econòmic i tècnic, allò que queda quan s'elimina tot el sobrant.",

      pillar1_t: 'Pur',
      pillar1_d:
        'Només quatre ingredients reconeixibles: aigua, sucre, suc de llima i sal. Sense conservants, sense aromes artificials ni barreges opaques.',
      pillar2_t: 'Assequible',
      pillar2_d:
        "La simplicitat de la fórmula i la venda directa eliminen intermediaris i sobrecostos d'envasat individual, amb un preu per dosi molt inferior al mercat.",
      pillar3_t: 'Reutilitzable',
      pillar3_d:
        "Venut exclusivament en ampolles reutilitzables d'1 litre pensades per omplir flascons tous. Zero sobres de plàstic d'un sol ús, mai.",
      pillar4_t: 'Català',
      pillar4_d:
        'Nascut a Santa Coloma de Queralt i inspirat en la Catalunya interior —pedra seca, oliveres, xiprers i carreteres tranquil·les— amb ofici honest i exigent.',

      sec2_label: 'FÓRMULA I SISTEMA DE PRODUCTE',
      sec2_caption: "FIG. 01 · AMPOLLA REUTILITZABLE D'1 L + FLASCÓ TOU DE 250 ML · EL RITUAL DEL MATÍ",
      sec2_title: 'Aigua. Sucre. Llima. Sal.',
      sec2_subtitle:
        'Res més a amagar. Si ho pots llegir en dos segons, el teu estómac ho agrairà a la quarta hora.',

      label_line1: "GEL ENERGÈTIC · AMPOLLA REUTILITZABLE · 1.000 ML",
      label_line2: 'INGREDIENTS: AIGUA, SUCRE, SUC DE LLIMA, SAL.',
      label_line3: 'SANTA COLOMA DE QUERALT, CATALUNYA · ~18–20 DOSIS',
      label_line4: "ENERGIA SOSTENIBLE. · ZERO SOBRES D'UN SOL ÚS",

      ing1_n: 'Aigua',
      ing1_r:
        "Textura fluida i fàcil d'empassar que accelera el buidatge gàstric sense necessitat de beure grans glops immediats.",
      ing2_n: 'Sucre',
      ing2_r:
        'Proporció natural de glucosa i fructosa per a una absorció eficient i sostinguda dels hidrats de carboni.',
      ing3_n: 'Suc de llima',
      ing3_r:
        "Acidesa cítrica fresca que talla la dolçor a les hores finals d'entrenament i aporta gust natural real.",
      ing4_n: 'Sal',
      ing4_r:
        "Reposició essencial de sodi per mantenir la hidratació, la funció muscular i l'equilibri electrolític.",

      sec3_label: 'ELS ALTRES VS. NET.',
      sec3_title: 'La diferència no és estètica. És estructural.',
      sec3_lead:
        "Eliminant l'envàs individual i la química innecessària, millorem alhora la salut digestiva, l'impacte ambiental i la butxaca de l'esportista.",

      cmp_others: 'Els altres',
      cmp_others_tag: 'CONVENCIONAL',
      cmp_net_tag: 'VENDA DIRECTA',
      cmp_o1_t: '15+ ingredients artificials',
      cmp_o1_d: 'Conservants, gomes i aromes',
      cmp_o2_t: '2,50 € – 3,50 € per gel',
      cmp_o2_d: "Sobrecost d'envàs i intermediaris",
      cmp_o3_t: "Sobres de plàstic d'un sol ús",
      cmp_o3_d: 'Butxaques enganxoses i residus',
      cmp_o4_t: 'Màrqueting agressiu',
      cmp_o4_d: 'Promeses exagerades i soroll visual',

      cmp_n1_t: '4 ingredients reals',
      cmp_n1_d: 'Aigua, sucre, suc de llima i sal',
      cmp_n2_t: "Menys d'1 € per dosi",
      cmp_n2_d: '~0,75 € / dosi en venda directa (15 € / 1 L)',
      cmp_n3_t: "Ampolla reutilitzable d'1 L",
      cmp_n3_d: 'Recàrrega de flascó tou, zero sobres',
      cmp_n4_t: 'Energia sostenible',
      cmp_n4_d: 'Simplicitat, salut digestiva i ofici',

      calc_kicker: 'CÀLCUL ANUAL · TRANSPARÈNCIA DE COST I RESIDU',
      calc_title: 'Quants gels consumeixes en una setmana habitual?',
      calc_label: 'DOSIS PER SETMANA:',
      calc_m1: 'SOBRES EVITATS / ANY',
      calc_m1_sub: "embolcalls d'un sol ús",
      calc_m2: 'COST ANUAL AMB NET.',
      calc_m3: 'ESTALVI ESTIMAT / ANY',
      calc_m3_sub: 'respecte a 3,00 € / gel',

      sec4_label: 'LA NOSTRA HISTÒRIA · ELS JOSEPS',
      sec4_caption: 'CARRETERES SECUNDÀRIES DE LA CONCA DE BARBERÀ · SANTA COLOMA DE QUERALT, CATALUNYA',
      sec4_title: 'Nascut entre massa hores de bicicleta i una pregunta òbvia.',
      sec4_byline: 'EN JOSEP (PEP) I EN JOSEPH (JOE) · SANTA COLOMA DE QUERALT',
      sec4_p1:
        "<strong>net.</strong> va néixer d'una conversa repetida durant massa hores de bicicleta i muntanya entre dos amics de Santa Coloma de Queralt —en Josep (Pep) i en Joseph (Joe), «els Joseps»— que compartien nom i una mateixa frustració. Tots dos estimaven les tirades llargues pels camins i carreteres secundàries de casa seva, però tots dos estaven cansats del mateix ritual: butxaques enganxoses plenes d'embolcalls de plàstic, llistes d'ingredients impossibles de pronunciar i factures absurdes per un combustible que havia de ser senzill.",
      sec4_quote:
        "«Per què estem pagant tres euros per un sobre d'un sol ús ple d'additius quan el nostre cos només necessita carbohidrats, aigua, un punt d'acidesa i sal?»",
      sec4_p2:
        "Van començar a provar receptes a la cuina de casa. Quatre ingredients. Una ampolla reutilitzable. Un flascó tou al mallot. El resultat va ser immediat: millor digestió a la quarta hora, cap residu a la motxilla i un cost molt inferior al de qualsevol gel comercial.",

      sec5_label: 'PLA DE LLANÇAMENT · PRIMER LOT DE 50 KG',
      sec5_title: 'Lot 01: 40 ampolles numerades a mà.',
      sec5_lead:
        "Comencem en petit, amb rigor i sense presses. Un primer lot estrictament limitat de 50 kg elaborat en obrador autoritzat, envasat íntegrament en ampolles reutilitzables d'1 litre numerades de la 01/40 a la 40/40.",

      lot_b1: 'VOLUM DEL LOT',
      lot_b2: 'PREU DIRECTE (IVA INCLÒS)',
      lot_b3: 'COST PER DOSI',
      lot_b4: 'ENVIAMENT',
      lot_b4_v: '24–48 H · CAIXA SENSE PLÀSTIC',

      ph1_tag: 'FASE 01',
      ph1_time: 'SETMANES 1–2',
      ph1_t: 'Producció i numeració',
      ph1_d:
        "Elaboració dels 50 kg en obrador autoritzat, envasat en ~40 ampolles d'1 L numerades a mà (01/40 a 40/40), validació d'etiquetatge sanitari i caixes de cartró sense plàstic.",
      ph2_tag: 'FASE 02',
      ph2_time: 'SETMANA 3',
      ph2_t: 'Comunitat propera',
      ph2_d:
        'Lliurament de 8–10 ampolles a ciclistes, corredors de muntanya i grups esportius de Santa Coloma de Queralt, la Conca de Barberà i Catalunya a canvi de retorn honest.',
      ph3_tag: 'FASE 03',
      ph3_time: 'SETMANES 4–6',
      ph3_t: 'Venda directa',
      ph3_d:
        "Assignació directa de les ~30 ampolles restants amb enviament en 24–48 h i obertura de llista d'espera per al Lot 02 (200 kg).",

      res_kicker: 'OMPLE. SURT. REPETEIX.',
      res_title: 'Reserva una ampolla del Lot 01.',
      res_desc:
        "Deixa el teu correu per rebre avís directe quan s'obri l'assignació de les 30 ampolles de venda pública del Lot 01 o per sumar-te a la llista del Lot 02. Sense correu brossa ni promeses exagerades.",
      ritual_1: '01 · OMPLE EL FLASCÓ TOU',
      ritual_2: '02 · SURT A LA CARRETERA',
      ritual_3: "03 · REUTILITZA L'ENVÀS",

      form_name_l: 'NOM',
      form_email_l: 'CORREU ELECTRÒNIC',
      form_format_l: 'FORMAT PREFERIT',
      form_opt1: "Ampolla reutilitzable d'1 L — 15,00 €",
      form_opt2: "Paquet d'inici (Ampolla 1 L + Flascó tou 250 ml)",
      form_opt3: 'Enviament periòdic (clients recurrents)',
      form_submit: 'Sol·licitar accés al Lot 01',
      form_note: 'SENSE COMPROMÍS DE COMPRA · PAGAMENT NOMÉS EN CONFIRMAR DISPONIBILITAT',
      form_err: 'Introdueix un nom i una adreça de correu vàlida.',
      form_ok: 'SOL·LICITUD REGISTRADA PER AL LOT 01. T’ESCRIUREM QUAN S’OBRI L’ASSIGNACIÓ.',

      footer_copy: '© 2026 net. · Els Joseps · Santa Coloma de Queralt',
      footer_video_credit: 'Vídeo rural:'
    },

    en: {
      nav_phil: 'Philosophy',
      nav_formula: 'Formula',
      nav_compare: 'Comparison',
      nav_story: 'Story',
      nav_lot: 'Batch 01',
      nav_cta: 'Reserve Batch 01',

      hero_meta: 'SANTA COLOMA DE QUERALT, CATALONIA · DIRECT TO ATHLETE · BATCH 01 / 50 KG',
      hero_tagline: 'Sustainable energy.',
      hero_lead:
        'Minimalist endurance gel shipped directly in reusable 1-liter bottles. Four real ingredients —water, sugar, lime juice, and salt—, zero single-use sachets, and a radically honest price.',
      hero_cta_primary: 'Reserve Batch 01 — €15',
      hero_cta_secondary: 'Read the formula',
      hero_spec_1: '4 INGREDIENTS',
      hero_spec_2: '1,000 ML / ~20 DOSES',
      hero_spec_3: '~€0.75 PER DOSE',
      video_pause: 'Pause',
      video_play: 'Play',

      sec1_label: 'PHILOSOPHY & IDENTITY',
      sec1_quote: '«The highest form of luxury in endurance sport is clarity.»',
      sec1_p1:
        'Sports nutrition has become loud, artificial, and full of waste. <strong>net.</strong> draws from the calm visual discipline of contemporary cycling and specialty coffee roasters —where every vessel and typographic detail is crafted with care—, while keeping the price accessible by refusing to charge athletes for everything unnecessary.',
      sec1_p2:
        'In Catalan, <em>net</em> means clean and pure, free of artifice; in technical and economic language, it is what remains once everything superfluous is removed.',

      pillar1_t: 'Pure',
      pillar1_d:
        'Only four recognizable ingredients: water, sugar, lime juice, and salt. No preservatives, no artificial flavors, no opaque blends.',
      pillar2_t: 'Accessible',
      pillar2_d:
        'A simple formula and direct-to-athlete shipping remove middlemen and individual packaging overhead, keeping cost per dose far below conventional gels.',
      pillar3_t: 'Reusable',
      pillar3_d:
        'Sold exclusively in reusable 1-liter bottles designed to refill soft flasks. Zero single-use plastic sachets, ever.',
      pillar4_t: 'Catalan',
      pillar4_d:
        'Born in Santa Coloma de Queralt and shaped by interior Catalonia —dry stone walls, olive groves, cypresses, and quiet roads— with honest, exacting craft.',

      sec2_label: 'FORMULA & PRODUCT SYSTEM',
      sec2_caption: 'FIG. 01 · REUSABLE 1 L BOTTLE + 250 ML SOFT FLASK · THE MORNING RITUAL',
      sec2_title: 'Water. Sugar. Lime. Salt.',
      sec2_subtitle:
        'Nothing left to hide. If you can read it in two seconds, your stomach will thank you in hour four.',

      label_line1: 'ENDURANCE GEL · REUSABLE BOTTLE · 1,000 ML',
      label_line2: 'INGREDIENTS: WATER, SUGAR, LIME JUICE, SALT.',
      label_line3: 'SANTA COLOMA DE QUERALT, CATALONIA · ~18–20 DOSES',
      label_line4: 'SUSTAINABLE ENERGY. · ZERO SINGLE-USE SACHETS',

      ing1_n: 'Water',
      ing1_r:
        'Fluid texture that goes down easily and supports rapid gastric emptying without needing immediate heavy gulps.',
      ing2_n: 'Sugar',
      ing2_r:
        'Natural glucose-to-fructose ratio for steady, efficient carbohydrate absorption over long efforts.',
      ing3_n: 'Lime juice',
      ing3_r:
        'Crisp citrus acidity that cuts through sweetness in the final hours of training with real natural flavor.',
      ing4_n: 'Salt',
      ing4_r:
        'Essential sodium replenishment to support hydration, muscular function, and electrolyte balance.',

      sec3_label: 'THE OTHERS VS. NET.',
      sec3_title: 'The difference is not aesthetic. It is structural.',
      sec3_lead:
        'By removing individual plastic sachets and unnecessary chemistry, we improve digestive comfort, environmental footprint, and cost per ride at once.',

      cmp_others: 'The others',
      cmp_others_tag: 'CONVENTIONAL',
      cmp_net_tag: 'DIRECT TO ATHLETE',
      cmp_o1_t: '15+ artificial ingredients',
      cmp_o1_d: 'Preservatives, gums, and flavorings',
      cmp_o2_t: '€2.50 – €3.50 per gel',
      cmp_o2_d: 'Packaging and middleman markup',
      cmp_o3_t: 'Single-use plastic sachets',
      cmp_o3_d: 'Sticky jersey pockets and waste',
      cmp_o4_t: 'Aggressive marketing',
      cmp_o4_d: 'Exaggerated claims and visual noise',

      cmp_n1_t: '4 real ingredients',
      cmp_n1_d: 'Water, sugar, lime juice, and salt',
      cmp_n2_t: 'Under €1 per dose',
      cmp_n2_d: '~€0.75 / dose direct (€15 / 1 L)',
      cmp_n3_t: 'Reusable 1 L bottle',
      cmp_n3_d: 'Soft flask refill, zero sachets',
      cmp_n4_t: 'Sustainable energy',
      cmp_n4_d: 'Simplicity, digestive comfort, and craft',

      calc_kicker: 'ANNUAL ESTIMATE · COST & WASTE TRANSPARENCY',
      calc_title: 'How many gels do you use in a typical week?',
      calc_label: 'DOSES PER WEEK:',
      calc_m1: 'SACHETS AVOIDED / YEAR',
      calc_m1_sub: 'single-use plastic wrappers',
      calc_m2: 'ANNUAL COST WITH NET.',
      calc_m3: 'ESTIMATED SAVINGS / YEAR',
      calc_m3_sub: 'compared to €3.00 / gel',

      sec4_label: 'OUR STORY · ELS JOSEPS',
      sec4_caption: 'QUIET BACKROADS OF LA CONCA DE BARBERÀ · SANTA COLOMA DE QUERALT, CATALONIA',
      sec4_title: 'Born from long hours in the saddle and one obvious question.',
      sec4_byline: 'JOSEP (PEP) & JOSEPH (JOE) · SANTA COLOMA DE QUERALT',
      sec4_p1:
        '<strong>net.</strong> began during a recurring conversation over long rides and mountain days between two friends in Santa Coloma de Queralt —Josep (Pep) and Joseph (Joe), «els Joseps»— who shared both a name and a frustration. Both loved long days on the quiet secondary roads around home, yet both were tired of the same ritual: sticky jersey pockets stuffed with plastic wrappers, unpronounceable ingredient labels, and steep bills for fuel that ought to be simple.',
      sec4_quote:
        '«Why are we paying three euros for a single-use sachet full of additives when our body only needs carbohydrates, water, a touch of acidity, and salt?»',
      sec4_p2:
        'They started testing recipes at home. Four ingredients. One reusable bottle. One soft flask in the jersey pocket. The difference was immediate: calmer digestion in hour four, zero wrappers in the pack, and a fraction of the cost of any commercial gel.',

      sec5_label: 'LAUNCH PLAN · FIRST BATCH OF 50 KG',
      sec5_title: 'Batch 01: 40 hand-numbered bottles.',
      sec5_lead:
        'We are starting small, carefully, and without rush. A strictly limited first run of 50 kg produced in an authorized food kitchen and filled entirely into reusable 1-liter bottles numbered 01/40 through 40/40.',

      lot_b1: 'BATCH VOLUME',
      lot_b2: 'DIRECT PRICE (VAT INCL.)',
      lot_b3: 'COST PER DOSE',
      lot_b4: 'SHIPPING',
      lot_b4_v: '24–48 H · PLASTIC-FREE BOX',

      ph1_tag: 'PHASE 01',
      ph1_time: 'WEEKS 1–2',
      ph1_t: 'Production & numbering',
      ph1_d:
        '50 kg crafted in an authorized kitchen, bottled into ~40 hand-numbered 1 L vessels (01/40 to 40/40), food-label compliance validation, and plastic-free cardboard mailers.',
      ph2_tag: 'PHASE 02',
      ph2_time: 'WEEK 3',
      ph2_t: 'Local community',
      ph2_d:
        '8–10 bottles handed to cyclists, trail runners, and riding groups across Santa Coloma de Queralt, la Conca de Barberà, and Catalonia in exchange for candid feedback.',
      ph3_tag: 'PHASE 03',
      ph3_time: 'WEEKS 4–6',
      ph3_t: 'Direct release',
      ph3_d:
        'Direct allocation of the remaining ~30 bottles shipped in 24–48 h, alongside the waitlist for Batch 02 (200 kg).',

      res_kicker: 'FILL. RIDE. REPEAT.',
      res_title: 'Reserve a bottle from Batch 01.',
      res_desc:
        'Leave your email to receive a direct note when public allocation of the 30 Batch 01 bottles opens, or to join the Batch 02 list. No spam and no exaggerated promises.',
      ritual_1: '01 · FILL YOUR SOFT FLASK',
      ritual_2: '02 · HEAD FOR THE ROAD',
      ritual_3: '03 · REUSE THE BOTTLE',

      form_name_l: 'NAME',
      form_email_l: 'EMAIL ADDRESS',
      form_format_l: 'PREFERRED FORMAT',
      form_opt1: 'Reusable 1 L bottle — €15.00',
      form_opt2: 'Starter pack (1 L bottle + 250 ml soft flask)',
      form_opt3: 'Recurring delivery (repeat riders)',
      form_submit: 'Request Batch 01 access',
      form_note: 'NO COMMITMENT · PAYMENT ONLY WHEN AVAILABILITY IS CONFIRMED',
      form_err: 'Please enter a valid name and email address.',
      form_ok: 'REQUEST RECORDED FOR BATCH 01. WE WILL WRITE WHEN ALLOCATION OPENS.',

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
    if (window.scrollY > 40) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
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
     2. Hero Video Playback Toggle (Respects Reduced Motion)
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
     3. Annual Ride & Cost Calculator
     ------------------------------------------------------------------------ */
  const slider = document.getElementById('gels-slider');
  const gelsVal = document.getElementById('gels-value');
  const calcSachets = document.getElementById('calc-sachets');
  const calcNetCost = document.getElementById('calc-net-cost');
  const calcBottles = document.getElementById('calc-bottles');
  const calcSavings = document.getElementById('calc-savings');

  function updateCalculator() {
    const perWeek = Number(slider.value);
    const annualDoses = perWeek * 52;
    const bottles = Math.max(1, Math.ceil(annualDoses / 20));
    const netCost = Math.round(annualDoses * 0.75);
    const marketCost = Math.round(annualDoses * 3.0);
    const savings = marketCost - netCost;

    gelsVal.textContent = String(perWeek);
    calcSachets.textContent = annualDoses.toLocaleString(currentLang === 'ca' ? 'ca-ES' : 'en-US');

    if (currentLang === 'ca') {
      calcNetCost.textContent = `${netCost} €`;
      calcSavings.textContent = `${savings} €`;
      calcBottles.textContent = bottles === 1 ? "~1 ampolla d'1 L" : `~${bottles} ampolles d'1 L`;
    } else {
      calcNetCost.textContent = `€${netCost}`;
      calcSavings.textContent = `€${savings}`;
      calcBottles.textContent = bottles === 1 ? '~1 bottle of 1 L' : `~${bottles} bottles of 1 L`;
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
     6. Lot 01 Reservation Form (Static-safe + Optional Formspree Hook)
     ------------------------------------------------------------------------ */
  const form = document.getElementById('reserve-form');
  const feedback = document.getElementById('form-feedback');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const format = form.elements.format.value;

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
          body: JSON.stringify({ name, email, format, batch: 'Lot 01', lang: currentLang })
        });
      } catch (_) {
        // Fallback silently to local confirmation
      }
    }

    try {
      const existing = JSON.parse(localStorage.getItem('net_lot01_requests') || '[]');
      existing.push({ name, email, format, timestamp: new Date().toISOString() });
      localStorage.setItem('net_lot01_requests', JSON.stringify(existing));
    } catch (_) {}

    feedback.textContent = translations[currentLang].form_ok;
    feedback.classList.remove('is-error');
    feedback.classList.add('is-success');
    form.reset();
  });
})();
