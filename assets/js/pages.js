/**
 * RoamRoots – Cultural Travel & Heritage Experiences
 * Page-Specific Interactive Controllers
 */
(function () {
  'use strict';

  const inPagesDir = window.location.pathname.replace(/\\/g, '/').includes('/pages/');
  const toPage = (name) => (inPagesDir ? name : `pages/${name}`);
  const toAsset = (rel) => (inPagesDir ? rel.replace(/^\.\//, '../') : rel);

  document.addEventListener('DOMContentLoaded', () => {
    initHeroSearch();
    initTabGroups();
    initStoryCarousel();
    initPhilosophySwitcher();
    initProcessSteps();
    initServiceDetails();
    initBlogFilter();
    initBlogDetails();
    initDestinationsFilter();
    initDestinationMatcher();
    initExperiencesFilter();
    initPackagesFilterAndCalc();
    initGuidesDirectory();
    initItineraryPage();
    initBookingPage();
    initContactForm();
    init404Finder();
    initComingSoonCountdown();
    initSitemapFilter();
    initPrivacyReset();
  });

  function initHeroSearch() {
    const form = document.getElementById('hero-journey-search');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const dest = (form.querySelector('[name="destination"]')?.value || '').trim();
      const style = form.querySelector('[name="style"]')?.value || '';
      const season = form.querySelector('[name="season"]')?.value || '';
      const params = new URLSearchParams();
      if (dest) params.set('q', dest);
      if (style) params.set('vibe', style);
      if (season) params.set('season', season);
      window.location.href = `${toPage('destinations.html')}${params.toString() ? '?' + params.toString() : ''}`;
    });
  }

  function initTabGroups() {
    document.querySelectorAll('[data-tab-group]').forEach((group) => {
      const buttons = group.querySelectorAll('[data-tab-btn]');
      const panels = group.querySelectorAll('[data-tab-panel]');
      const filterTarget = group.getAttribute('data-filter-grid');

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-tab-btn');
          buttons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', String(active));
          });

          if (panels.length) {
            panels.forEach((p) => {
              const show = p.getAttribute('data-tab-panel') === key;
              p.classList.toggle('hidden', !show);
            });
          }

          if (filterTarget) {
            const cards = document.querySelectorAll(`${filterTarget} [data-category]`);
            cards.forEach((card) => {
              const cats = (card.getAttribute('data-category') || '').split(',');
              const match = key === 'all' || cats.includes(key);
              card.classList.toggle('hidden', !match);
            });
          }
        });
      });
    });
  }

  function initStoryCarousel() {
    const root = document.getElementById('stories-carousel');
    if (!root) return;
    const slides = Array.from(root.querySelectorAll('[data-story-slide]'));
    const dots = Array.from(root.querySelectorAll('[data-story-dot]'));
    const prev = root.querySelector('[data-story-prev]');
    const next = root.querySelector('[data-story-next]');
    if (!slides.length) return;

    let current = 0;
    const render = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('hidden', i !== current));
      dots.forEach((d, i) => {
        const active = i === current;
        d.classList.toggle('bg-gold-400', active);
        d.classList.toggle('w-8', active);
        d.classList.toggle('bg-forest-900/25', !active);
        d.classList.toggle('dark:bg-ivory/25', !active);
        d.classList.toggle('w-2.5', !active);
      });
    };

    prev?.addEventListener('click', () => render(current - 1));
    next?.addEventListener('click', () => render(current + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => render(i)));
    render(0);
  }

  function initPhilosophySwitcher() {
    const container = document.getElementById('philosophy-switcher');
    if (!container) return;
    const rows = container.querySelectorAll('[data-phil-row]');
    const img = document.getElementById('philosophy-preview-img');
    const caption = document.getElementById('philosophy-preview-caption');

    rows.forEach((row) => {
      const activate = () => {
        rows.forEach((r) => r.classList.remove('is-active', 'border-terracotta-500', 'dark:border-gold-400', 'bg-sand-100/70', 'dark:bg-forest-850'));
        row.classList.add('is-active', 'border-terracotta-500', 'dark:border-gold-400', 'bg-sand-100/70', 'dark:bg-forest-850');
        const src = row.getAttribute('data-img');
        const cap = row.getAttribute('data-caption');
        if (img && src) img.src = src;
        if (caption && cap) caption.textContent = cap;
      };
      row.addEventListener('click', activate);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  function initProcessSteps() {
    const root = document.getElementById('process-ribbon');
    if (!root) return;
    const steps = root.querySelectorAll('[data-process-step]');
    const titleEl = document.getElementById('process-detail-title');
    const descEl = document.getElementById('process-detail-desc');
    const metaEl = document.getElementById('process-detail-meta');

    steps.forEach((btn) => {
      btn.addEventListener('click', () => {
        steps.forEach((s) => s.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (titleEl) titleEl.textContent = btn.getAttribute('data-title') || '';
        if (descEl) descEl.textContent = btn.getAttribute('data-desc') || '';
        if (metaEl) metaEl.textContent = btn.getAttribute('data-meta') || '';
      });
    });
  }

  function initServiceDetails() {
    const root = document.getElementById('service-details-app');
    if (!root) return;

    const services = {
      customized: {
        eyebrow: 'Bespoke Commission · 01',
        title: 'Customized Private Tours',
        subtitle: 'Tailored around your intellectual curiosities, unhurried pace, and architectural taste — built from a blank parchment.',
        duration: '7 to 21 Days · Fully Private',
        investment: 'From $1,150 per guest / day',
        leadTime: 'Recommended 3–8 months prior',
        heroImg: './assets/images/sd-custom.jpg',
        heroAlt: 'Traditional lateen-sail wooden felucca gliding along the Nile at sunset in Aswan',
        leadQuote: '“No two travellers share the same lineage of curiosity; a journey should be drafted with the rigor of an architectural monograph.”',
        narrative1: 'Every Customized Private Tour begins with an unhurried ninety-minute dialogue between you and our Senior Regional Curators. Rather than adjusting pre-existing templates, we trace historical connections across regions — pairing private felucca crossings in Upper Egypt with archival visits alongside temple epigraphers, or weaving Kyoto’s hidden moss gardens with private dinners inside centuries-old machiya townhouses.',
        narrative2: 'Your field team handles every border crossing, conservation permit, boutique heritage estate allocation, and seasonal weather contingency invisibly behind the curtain. You move through living cultures unhurried, accompanied only by companions of your choosing and resident scholars.'
      },
      guided: {
        eyebrow: 'Scholarly Access · 02',
        title: 'Scholar-Led Guided Experiences',
        subtitle: 'Walk sacred precincts, excavations, and historic medinas alongside published historians, conservators, and elder guild masters.',
        duration: 'Half-Day to Multi-Day Modules',
        investment: 'From $680 per private session',
        leadTime: 'Recommended 4–12 weeks prior',
        heroImg: './assets/images/sd-guided.jpg',
        heroAlt: 'Marble facade and sunlit columns of the ancient Library of Celsus in Ephesus',
        leadQuote: '“Standing before carved limestone with an archaeologist who excavated its threshold transforms monument into memory.”',
        narrative1: 'Conventional sightseeing skims surfaces. Our Scholar-Led Guided Experiences connect you directly with resident academics, restoration architects, ceramic lineage holders, and culinary historians whose life’s work centers on the site beneath your feet.',
        narrative2: 'Whether stepping onto the marble library steps of Ephesus prior to public opening or examining pre-Columbian stonework joints with an Andean structural researcher, every dialogue is unscripted, deeply researched, and calibrated to your level of prior knowledge.'
      },
      planning: {
        eyebrow: 'Atelier Logistics · 03',
        title: 'End-to-End Travel Planning',
        subtitle: 'Seamless orchestration of private rail charters, heritage palace suites, conservation permits, and 24-hour regional desk support.',
        duration: 'Complete Journey Architecture',
        investment: 'Retainer applied directly to booking',
        leadTime: 'Available for immediate or 2027 dates',
        heroImg: './assets/images/sd-planning.jpg',
        heroAlt: 'Sunlit courtyard pool surrounded by citrus trees inside a Moroccan riad hotel',
        leadQuote: '“True luxury in remote landscapes is never noticing the extraordinary logistics required to make serenity effortless.”',
        narrative1: 'Crossing mountain passes, desert dunes, and island archipelagos demands precision without rigidity. Our Atelier Planning Desk coordinates vetted overland vehicles, heritage sleeper carriages, helicopter transfers, and restorative sanctuary riads.',
        narrative2: 'Before departure, you receive a cloth-bound archival dossier alongside a synchronized digital briefing containing reading lists, seasonal textile notes, etiquette insights, and direct hotline numbers to your named destination host.'
      },
      cultural: {
        eyebrow: 'Living Heritage · 04',
        title: 'Immersive Cultural Journeys',
        subtitle: 'Multi-day creative residencies inside craft ateliers, regional kitchens, monastic valleys, and seasonal harvest festivals.',
        duration: '5 to 14 Days · Slow Residency',
        investment: 'From $5,900 per guest',
        leadTime: 'Limited by seasonal workshop calendars',
        heroImg: './assets/images/sd-journey.jpg',
        heroAlt: 'Prayer flags spanning a suspension bridge across a misted Himalayan river valley',
        leadQuote: '“We enter workshops not as spectators with lenses, but as guests seated respectfully at the loom and hearth.”',
        narrative1: 'Designed for travellers seeking genuine participation over passive observation, our Immersive Cultural Journeys anchor you in one valley or medina long enough to learn the cadence of daily craft.',
        narrative2: 'Spend three unhurried days beside natural indigo dye vats in rural valleys, forage heirloom botanicals with village cooks, or attend quiet monastic dawn chants where direct community endowments preserve endangered traditions for the next generation.'
      }
    };

    const applyService = (key) => {
      const data = services[key] || services.customized;
      document.querySelectorAll('[data-service-tab]').forEach((btn) => {
        const active = btn.getAttribute('data-service-tab') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
      set('sd-eyebrow', data.eyebrow);
      set('sd-title', data.title);
      set('sd-subtitle', data.subtitle);
      set('sd-duration', data.duration);
      set('sd-investment', data.investment);
      set('sd-leadtime', data.leadTime);
      set('sd-quote', data.leadQuote);
      set('sd-narrative-1', data.narrative1);
      set('sd-narrative-2', data.narrative2);
      const heroImg = document.getElementById('sd-hero-img');
      if (heroImg) {
        heroImg.src = toAsset(data.heroImg);
        heroImg.alt = data.heroAlt;
      }
      const bookLink = document.getElementById('sd-book-link');
      if (bookLink) {
        bookLink.href = `${toPage('booking.html')}?service=${encodeURIComponent(data.title)}`;
      }
    };

    const params = new URLSearchParams(window.location.search);
    const initial = params.get('service');
    if (initial && services[initial]) applyService(initial);

    document.querySelectorAll('[data-service-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyService(btn.getAttribute('data-service-tab'));
      });
    });
  }

  function initBlogFilter() {
    const grid = document.getElementById('blog-posts-grid');
    if (!grid) return;
    const pills = document.querySelectorAll('[data-blog-cat]');
    const search = document.getElementById('blog-search-input');
    const empty = document.getElementById('blog-empty-state');
    let activeCat = 'all';

    const update = () => {
      const q = (search?.value || '').trim().toLowerCase();
      let visible = 0;
      grid.querySelectorAll('[data-post-card]').forEach((card) => {
        const cat = card.getAttribute('data-category') || '';
        const text = card.textContent.toLowerCase();
        const show = (activeCat === 'all' || cat === activeCat) && (!q || text.includes(q));
        card.classList.toggle('hidden', !show);
        if (show) visible++;
      });
      empty?.classList.toggle('hidden', visible > 0);
    };

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        activeCat = pill.getAttribute('data-blog-cat') || 'all';
        pills.forEach((p) => p.classList.toggle('is-active', p === pill));
        update();
      });
    });

    search?.addEventListener('input', update);
  }

  function initBlogDetails() {
    const root = document.getElementById('blog-details-app');
    if (!root) return;

    const copyBtn = document.getElementById('bd-copy-link');
    copyBtn?.addEventListener('click', () => {
      const shareUrl = window.location.href;
      if (navigator.share) {
        navigator.share({
          title: document.getElementById('bd-title')?.textContent || document.title,
          url: shareUrl
        }).catch(() => {});
        return;
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          window.RoamRoots?.toast('Article link copied to clipboard');
        }).catch(() => {});
        return;
      }
      try {
        const tmp = document.createElement('textarea');
        tmp.value = shareUrl;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
        window.RoamRoots?.toast('Article link copied to clipboard');
      } catch {}
    });

    const articles = {
      nabataean: {
        cat: 'Architecture & Antiquity',
        title: 'Echoes in Rose Sandstone: The Lost Water Engineers of Petra',
        meta: 'By Dr. Tariq El-Mansouri · 9 Min Read · Autumn Dispatch',
        img: './assets/images/bd-lead.jpg',
        alt: 'Carved sandstone facade of Petra royal tombs illuminated by warm desert light',
        deck: 'Beneath the dramatic rose-red facades of Petra lies an even subtler masterpiece: miles of terracotta conduits, hidden cisterns, and monsoon dams engineered to bloom gardens in the heart of arid canyon stone.'
      },
      kintsugi: {
        cat: 'Living Crafts',
        title: 'Gold in the Fracture: Morning Hours with Kyoto’s Lacquer Lineages',
        meta: 'By Aiko Takahashi · 7 Min Read · Kyoto Notebook',
        img: './assets/images/bl-post-1.jpg',
        alt: 'Traditional wooden machiya alley illuminated by paper lanterns in Gion, Kyoto',
        deck: 'Inside a quiet Higashiyama courtyard studio, raw tree sap urushi and powdered twenty-four-karat gold turn shattered heirloom tea bowls into vessels richer for having survived time.'
      },
      indigo: {
        cat: 'Cultural Heritage',
        title: 'The Living Blue: Fermented Indigo & Natural Dye Guilds',
        meta: 'By Leyla Demir · 8 Min Read · Textile Archive',
        img: './assets/images/bl-post-3.jpg',
        alt: 'Vibrant spices and natural botanical pigments displayed in market cones',
        deck: 'Long before synthetic pigments standardized color, village dyers coaxed deep midnight blues and saffron golds from fermented leaves, pomegranate rinds, and mineral spring waters.'
      },
      murano: {
        cat: 'Craft Lineages',
        title: 'Breath in Molten Sand: Inside Venice’s Quiet Glass Furnaces',
        meta: 'By Chiara Bellini · 6 Min Read · Lagoon Archive',
        img: './assets/images/bl-post-2.jpg',
        alt: 'Handblown painted Venetian goblet crafted with historic enameling techniques',
        deck: 'Far from crowded tourist glass showrooms, third-generation Murano furnace masters preserve seventeenth-century mineral pigment recipes behind brick walls.'
      },
      cusco: {
        cat: 'Architecture & Antiquity',
        title: 'Twelve Angles in Diorite: Reading Seismic Inca Stonecraft',
        meta: 'By Mateo Quispe · 10 Min Read · Andean Dossier',
        img: './assets/images/bl-post-4.jpg',
        alt: 'Close-up of the famous twelve-angled Inca diorite stone in Hatun Rumiyoc, Cusco',
        deck: 'Dry-fitted without a drop of mortar, polygonal Andean stone blocks interlock at precise millimeter bevels engineered to ride out centuries of earthquakes.'
      },
      lalibela: {
        cat: 'Sacred Pilgrimage',
        title: 'Carved Downward: Dawn Hymns in Lalibela’s Basalt Monoliths',
        meta: 'By Dr. Tariq El-Mansouri · 9 Min Read · Highland Notes',
        img: './assets/images/bl-post-5.jpg',
        alt: 'Sacred fresco painted inside rock-hewn Ethiopian church in Lalibela',
        deck: 'Descending through candlelit rock trenches at 5 a.m., pilgrims gather around living churches chiselled from a single volcanic ridge eight centuries ago.'
      },
      amalfi: {
        cat: 'Garden Landscapes',
        title: 'Terraces Above the Tyrrhenian: Ravello’s Cliffside Botanical Legacy',
        meta: 'By Chiara Bellini · 7 Min Read · Coastal Estates',
        img: './assets/images/bl-post-6.jpg',
        alt: 'Stone pergola walkway and blooming gardens overlooking the Amalfi Coast at Villa Cimbrone',
        deck: 'Anchored by dry-stone lemon pergolas and nineteenth-century cypress avenues, Ravello’s historic cliff estates remain quiet sanctuaries of Mediterranean cultivation.'
      }
    };

    const params = new URLSearchParams(window.location.search);
    const artKey = params.get('article');
    if (artKey && articles[artKey]) {
      const a = articles[artKey];
      const set = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
      set('bd-category', a.cat);
      set('bd-title', a.title);
      set('bd-meta', a.meta);
      set('bd-deck', a.deck);
      const img = document.getElementById('bd-lead-img');
      if (img) { img.src = toAsset(a.img); img.alt = a.alt; }
    }

    const commentForm = document.getElementById('bd-comment-form');
    const commentList = document.getElementById('bd-comment-list');
    commentForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (commentForm.querySelector('[name="name"]')?.value || '').trim();
      const note = (commentForm.querySelector('[name="comment"]')?.value || '').trim();
      if (!name || !note) {
        window.RoamRoots?.toast('Please include both your name and reflection.', 'error');
        return;
      }
      if (commentList) {
        const card = document.createElement('article');
        card.className = 'rr-card p-6';
        card.innerHTML = `<div class="flex items-center justify-between gap-4 mb-2"><strong class="font-serif text-lg"></strong><span class="text-xs uppercase tracking-widest text-terracotta-500 dark:text-gold-400">Just now</span></div><p class="text-sm text-ink-muted dark:text-sand-200 leading-relaxed"></p>`;
        card.querySelector('strong').textContent = name;
        card.querySelector('p').textContent = note;
        commentList.prepend(card);
      }
      commentForm.reset();
      window.RoamRoots?.toast('Thank you — your field note has been added.');
    });
  }

  function initDestinationsFilter() {
    const grid = document.getElementById('destinations-grid');
    if (!grid) return;

    const scopeBtns = document.querySelectorAll('[data-dest-scope]');
    const regionSelect = document.getElementById('dest-region-select');
    const vibeSelect = document.getElementById('dest-vibe-select');
    const searchInput = document.getElementById('dest-search-input');
    const countLabel = document.getElementById('dest-result-count');
    const emptyEl = document.getElementById('dest-empty-state');
    const resetBtn = document.getElementById('dest-reset-filters');

    let scope = 'all';

    const params = new URLSearchParams(window.location.search);
    if (params.get('q') && searchInput) searchInput.value = params.get('q');
    if (params.get('vibe') && vibeSelect) vibeSelect.value = params.get('vibe');

    const applyFilters = () => {
      const region = regionSelect?.value || 'all';
      const vibe = vibeSelect?.value || 'all';
      const q = (searchInput?.value || '').trim().toLowerCase();
      let count = 0;

      grid.querySelectorAll('[data-dest-card]').forEach((card) => {
        const cScope = card.getAttribute('data-scope') || '';
        const cRegion = card.getAttribute('data-region') || '';
        const cVibes = (card.getAttribute('data-vibe') || '').split(',');
        const text = card.textContent.toLowerCase();

        const matchScope = scope === 'all' || cScope === scope;
        const matchRegion = region === 'all' || cRegion === region;
        const matchVibe = vibe === 'all' || cVibes.includes(vibe);
        const matchSearch = !q || text.includes(q);

        const visible = matchScope && matchRegion && matchVibe && matchSearch;
        card.classList.toggle('hidden', !visible);
        if (visible) count++;
      });

      if (countLabel) countLabel.textContent = `${count} ${count === 1 ? 'Destination' : 'Destinations'} Shown`;
      emptyEl?.classList.toggle('hidden', count > 0);
    };

    scopeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        scope = btn.getAttribute('data-dest-scope') || 'all';
        scopeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        applyFilters();
      });
    });

    regionSelect?.addEventListener('change', applyFilters);
    vibeSelect?.addEventListener('change', applyFilters);
    searchInput?.addEventListener('input', applyFilters);

    resetBtn?.addEventListener('click', () => {
      scope = 'all';
      scopeBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-dest-scope') === 'all'));
      if (regionSelect) regionSelect.value = 'all';
      if (vibeSelect) vibeSelect.value = 'all';
      if (searchInput) searchInput.value = '';
      applyFilters();
    });

    applyFilters();
  }

  function initDestinationMatcher() {
    const form = document.getElementById('dest-matcher-form');
    const result = document.getElementById('dest-matcher-result');
    if (!form || !result) return;

    const recs = {
      'desert-heritage': {
        title: 'Marrakech, Draa Kasbahs & AlUla',
        desc: 'Earthen citadels, cedar carving guilds, and stargazing across rose sandstone canyons.',
        link: toPage('itinerary.html') + '?route=atlas-sahara'
      },
      'mountain-spiritual': {
        title: 'Kyoto, Nakasendo & Sacred Valley',
        desc: 'Ancient stone pilgrimage trails, cedar ryokans, and contemplative mountain monasteries.',
        link: toPage('itinerary.html') + '?route=kyoto-nakasendo'
      },
      'culinary-coastal': {
        title: 'Oaxaca, Sicily & Valletta',
        desc: 'Heirloom harvest tables, ancestral olive mills, and sunlit Mediterranean limestone ports.',
        link: toPage('packages.html')
      }
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = form.querySelector('[name="mood"]')?.value || 'desert-heritage';
      const r = recs[val] || recs['desert-heritage'];
      result.querySelector('[data-match-title]').textContent = r.title;
      result.querySelector('[data-match-desc]').textContent = r.desc;
      result.querySelector('[data-match-link]').setAttribute('href', r.link);
      result.classList.remove('hidden');
      window.RoamRoots?.toast('Curated match ready below');
    });
  }

  function initExperiencesFilter() {
    const grid = document.getElementById('experiences-grid');
    if (!grid) return;

    const catBtns = document.querySelectorAll('[data-exp-cat]');
    const paceSelect = document.getElementById('exp-pace-select');
    const countEl = document.getElementById('exp-count-label');
    let cat = 'all';

    const update = () => {
      const pace = paceSelect?.value || 'all';
      let count = 0;
      grid.querySelectorAll('[data-exp-card]').forEach((card) => {
        const cCat = card.getAttribute('data-cat') || '';
        const cPace = card.getAttribute('data-pace') || '';
        const show = (cat === 'all' || cCat === cat) && (pace === 'all' || cPace === pace);
        card.classList.toggle('hidden', !show);
        if (show) count++;
      });
      if (countEl) countEl.textContent = `${count} Experiences Available`;
    };

    catBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        cat = btn.getAttribute('data-exp-cat') || 'all';
        catBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });

    paceSelect?.addEventListener('change', update);
    update();
  }

  function initPackagesFilterAndCalc() {
    const grid = document.getElementById('packages-grid');
    if (grid) {
      const durBtns = document.querySelectorAll('[data-pkg-dur]');
      const styleSelect = document.getElementById('pkg-style-select');
      let dur = 'all';

      const update = () => {
        const style = styleSelect?.value || 'all';
        grid.querySelectorAll('[data-pkg-card]').forEach((card) => {
          const cDur = card.getAttribute('data-duration') || '';
          const cStyle = card.getAttribute('data-style') || '';
          const show = (dur === 'all' || cDur === dur) && (style === 'all' || cStyle === style);
          card.classList.toggle('hidden', !show);
        });
      };

      durBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          dur = btn.getAttribute('data-pkg-dur') || 'all';
          durBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
          update();
        });
      });

      styleSelect?.addEventListener('change', update);
    }

    const calc = document.getElementById('flagship-estimator');
    if (calc) {
      const guestsEl = document.getElementById('est-guests');
      const tierEl = document.getElementById('est-tier');
      const totalEl = document.getElementById('est-total');
      const perGuestEl = document.getElementById('est-per-guest');

      const recalculate = () => {
        const guests = parseInt(guestsEl?.value || '2', 10);
        const tierMult = parseFloat(tierEl?.value || '1');
        const base = 9800;
        const groupDisc = guests >= 4 ? 0.92 : guests === 1 ? 1.18 : 1;
        const perGuest = Math.round(base * tierMult * groupDisc);
        const total = perGuest * guests;
        if (perGuestEl) perGuestEl.textContent = `$${perGuest.toLocaleString()}`;
        if (totalEl) totalEl.textContent = `$${total.toLocaleString()}`;
      };

      guestsEl?.addEventListener('change', recalculate);
      tierEl?.addEventListener('change', recalculate);
      recalculate();
    }
  }

  function initGuidesDirectory() {
    const grid = document.getElementById('guides-grid');
    const modal = document.getElementById('guide-bio-modal');
    if (!grid) return;

    const filterBtns = document.querySelectorAll('[data-guide-filter]');
    const langSelect = document.getElementById('guide-lang-select');
    let activeExp = 'all';

    const update = () => {
      const lang = langSelect?.value || 'all';
      grid.querySelectorAll('[data-guide-card]').forEach((card) => {
        const exp = card.getAttribute('data-expertise') || '';
        const langs = (card.getAttribute('data-languages') || '').toLowerCase();
        const show = (activeExp === 'all' || exp === activeExp) && (lang === 'all' || langs.includes(lang.toLowerCase()));
        card.classList.toggle('hidden', !show);
      });
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeExp = btn.getAttribute('data-guide-filter') || 'all';
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });

    langSelect?.addEventListener('change', update);

    if (modal) {
      const closeBtn = modal.querySelector('[data-modal-close]');
      const backdrop = modal.querySelector('[data-modal-backdrop]');

      const closeModal = () => {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
      };

      grid.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-guide-open]');
        if (!trigger) return;
        const card = trigger.closest('[data-guide-card]');
        if (!card) return;

        const imgWrap = modal.querySelector('[data-m-img-wrap]');
        if (imgWrap) {
          const im = document.createElement('img');
          im.src = toAsset(card.getAttribute('data-m-img') || '');
          im.alt = card.getAttribute('data-m-name') || 'Resident Tour Guide';
          im.className = 'h-full w-full object-cover object-top';
          imgWrap.replaceChildren(im);
        }
        modal.querySelector('[data-m-name]').textContent = card.getAttribute('data-m-name') || '';
        modal.querySelector('[data-m-role]').textContent = card.getAttribute('data-m-role') || '';
        modal.querySelector('[data-m-langs]').textContent = card.getAttribute('data-m-langs') || '';
        modal.querySelector('[data-m-years]').textContent = card.getAttribute('data-m-years') || '';
        modal.querySelector('[data-m-bio]').textContent = card.getAttribute('data-m-bio') || '';
        modal.querySelector('[data-m-credits]').textContent = card.getAttribute('data-m-credits') || '';
        modal.querySelector('[data-m-book]').setAttribute('href', `${toPage('booking.html')}?guide=${encodeURIComponent(card.getAttribute('data-m-name') || '')}`);

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });

      closeBtn?.addEventListener('click', closeModal);
      backdrop?.addEventListener('click', closeModal);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
      });
    }
  }

  function initItineraryPage() {
    const root = document.getElementById('itinerary-app');
    if (!root) return;

    const routes = {
      'kyoto-nakasendo': {
        tag: '8 Days · Japan Heritage',
        title: 'Kyoto Courtyards & The Old Nakasendo Way',
        subtitle: 'Follow Edo-period stone post towns through Kiso Valley cedar forests before settling into private tea gardens in Kyoto.',
        hero: './assets/images/it-route-kyoto.jpg',
        distance: '480 km Private Rail & Walking',
        elevation: 'Max 1,180m (Magome Pass)',
        season: 'March – May & October – November',
        packageName: 'Kyoto & Nakasendo Guild Trail',
        days: [
          { d: 'Day 01', loc: 'Kyoto Higashiyama', title: 'Arrival at the Cedar Ryokan & Dusk Lantern Walk', transit: 'Private sedan from Kansai Airport (75 min)', meals: 'Kaiseki Welcome Dinner', body: 'Check into a restored 19th-century wooden machiya residence tucked behind Yasaka Pagoda. At twilight, walk quiet stone lanes alongside an architectural conservationist.' },
          { d: 'Day 02', loc: 'Fushimi & Uji', title: 'Dawn Shrine Torii Ascent & First-Harvest Matcha Estate', transit: 'Chauffeur van (35 min)', meals: 'Breakfast, Tea Tasting Lunch', body: 'Ascend Mount Inari before dawn crowds arrive, then continue south to Uji for a private stone-milling demonstration with a seventh-generation tea family.' },
          { d: 'Day 03', loc: 'Arashiyama & Sagano', title: 'Moss Temples, Bamboo Groves & Private River Boat', transit: 'Scenic electric tram & wooden pole boat', meals: 'Breakfast, Zen Shojin Lunch', body: 'Enjoy exclusive morning entry to a quiet moss temple prior to public hours, followed by vegetarian monastic cuisine overlooking Oi River.' },
          { d: 'Day 04', loc: 'Kinkaku-ji & Nishijin', title: 'Gilded Pavilions & Silk Brocade Loom Workshop', transit: 'Private city transfers', meals: 'Breakfast, Artisan Courtyard Dinner', body: 'Observe hand-guided silk weaving inside a historic Nishijin workshop before exploring northern Kyoto’s lakeside reflection gardens.' },
          { d: 'Day 05', loc: 'Kiso Valley · Tsumago', title: 'Bullet Train East & Stone Post-Town Preservation', transit: 'Shinkansen + Private Valley Coach (2.5 hrs)', meals: 'Breakfast, Mountain Hearth Dinner', body: 'Travel into the Japanese Alps to Tsumago-juku, where utility wires remain buried to preserve Edo-period wooden inns.' },
          { d: 'Day 06', loc: 'Magome Pass Trail', title: 'Guided 8km Cobblestone Walk Through Cedar Woods', transit: 'On foot (luggage transferred ahead)', meals: 'Breakfast, Soba Trail Lunch, Dinner', body: 'Walk the historic samurai courier footpath connecting Magome and Tsumago across bamboo streams and mountain tea stalls.' },
          { d: 'Day 07', loc: 'Matsumoto', title: 'Crow Castle Architecture & Indigo Craft Studio', transit: 'Private alpine train (65 min)', meals: 'Breakfast, Farewell Kaiseki', body: 'Inspect sixteenth-century timber defenses at Matsumoto Castle before a quiet afternoon learning natural aizome dyeing.' },
          { d: 'Day 08', loc: 'Tokyo Departure', title: 'Express Rail Transfer & Private Airport Lounge', transit: 'Limited Express Azusa', meals: 'Breakfast', body: 'Morning scenic rail glide eastward for international onward flights or extended private residencies.' }
        ]
      },
      'atlas-sahara': {
        tag: '9 Days · Morocco Heritage',
        title: 'From High Atlas Kasbahs to Sahara Erg Chebbi',
        subtitle: 'Traverse cedar passes, earthen citadels, and date-palm oasis valleys into star-lit desert dunes.',
        hero: './assets/images/it-route-morocco.jpg',
        distance: '790 km Private 4x4 Overland',
        elevation: 'Max 2,260m (Tizi n’Tichka)',
        season: 'September – November & March – May',
        packageName: 'Imperial Kasbah & Atlas Odyssey',
        days: [
          { d: 'Day 01', loc: 'Marrakech Medina', title: 'Riad Courtyard Welcome & Mint Tea Ceremony', transit: 'Private arrival transfer (20 min)', meals: 'Courtyard Tagine Dinner', body: 'Settle inside a serene zellige-tiled sanctuary courtyard before an orientation stroll through Jemaa el-Fna lanterns.' },
          { d: 'Day 02', loc: 'Marrakech Palaces', title: 'Bahia Palace Geometry & Artisanal Souk Guilds', transit: 'On foot with Islamic Art Historian', meals: 'Breakfast, Rooftop Saffron Lunch', body: 'Decode geometric cedar carving and stucco calligraphy alongside Dr. Tariq El-Mansouri and master metalworkers.' },
          { d: 'Day 03', loc: 'High Atlas Mountains', title: 'Berber Terrace Walk & Kasbah Toubkal', transit: 'Private 4x4 (90 min)', meals: 'Breakfast, Walnut Valley Lunch, Dinner', body: 'Ascend terraced walnut groves and spend the evening fireside overlooking North Africa’s highest peaks.' },
          { d: 'Day 04', loc: 'Ait Benhaddou', title: 'Crossing Tizi n’Tichka to Earthen Fortresses', transit: 'Scenic mountain pass (3.5 hrs)', meals: 'Breakfast, Kasbah Dinner', body: 'Explore the UNESCO earthen ksar of Ait Benhaddou at late-afternoon golden light after day buses depart.' },
          { d: 'Day 05', loc: 'Draa Valley & Todra', title: 'Date-Palm Oasis Palaces & Canyon Gorge', transit: 'Overland 4x4 (3 hrs)', meals: 'Breakfast, Oasis Picnic, Dinner', body: 'Walk beneath canyon limestone cliffs in Todra Gorge and dine beside ancient subterranean irrigation channels.' },
          { d: 'Day 06', loc: 'Erg Chebbi Dunes', title: 'Camel Caravan Sunset & Luxury Desert Tents', transit: '4x4 & Dromedary Caravan', meals: 'Breakfast, Berber Fire Feast', body: 'Cross apricot-colored sand ridges to a remote five-tent private camp with astronomer-guided constellation viewing.' },
          { d: 'Day 07', loc: 'Midelt Cedar Forests', title: 'Nomadic Steppe Crossing Northward', transit: 'Overland route (4.5 hrs)', meals: 'Breakfast, Highland Trout Dinner', body: 'Ascend through fossil-rich plateaus and ancient Atlas cedar forests inhabited by Barbary macaques.' },
          { d: 'Day 08', loc: 'Fez El-Bali', title: 'Private Tannery Overlook & Medieval Madrasas', transit: 'Private transfer (2.5 hrs)', meals: 'Breakfast, Fez Palace Farewell Dinner', body: 'Tour historic Bou Inania tilework and traditional cobalt ceramic kilns in Morocco’s spiritual capital.' },
          { d: 'Day 09', loc: 'Fez / Casablanca Departure', title: 'Morning Courtyard Coffee & Airport Escort', transit: 'Private chauffeur', meals: 'Breakfast', body: 'Seamless transfer to Fez-Saïss or Casablanca international terminals.' }
        ]
      },
      'sacred-valley': {
        tag: '10 Days · Peru Heritage',
        title: 'Andean Cloud Kingdoms: Cusco, Moray & Machu Picchu',
        subtitle: 'Acclimatize unhurriedly amidst Sacred Valley stone terraces, high-altitude salt pans, and weavers’ cooperatives.',
        hero: './assets/images/it-route-peru.jpg',
        distance: '340 km Private Rail & Valley Drives',
        elevation: 'Max 3,700m (Sacsayhuamán)',
        season: 'April – October (Dry Andean Window)',
        packageName: 'Sacred Valley & Cloud Kingdoms',
        days: [
          { d: 'Day 01', loc: 'Urubamba Valley', title: 'Gentle Acclimatization Among Sacred Valley Orchards', transit: 'Direct descent from Cusco (70 min)', meals: 'Coca Herbal Tea & Valley Dinner', body: 'Descend immediately to lower valley elevation (2,870m) to rest gently inside a historic stone hacienda.' },
          { d: 'Day 02', loc: 'Chinchero & Moray', title: 'Botanical Cochineal Dyeing & Inca Agricultural Bowls', transit: 'Private overland (45 min)', meals: 'Breakfast, Andean Pachamanca Feast', body: 'Meet Quechua master weavers spinning natural wool before inspecting Moray’s climate-engineered circular stone terraces.' },
          { d: 'Day 03', loc: 'Maras & Ollantaytambo', title: 'Pre-Inca Salt Terraces & Living Citadel', transit: 'Private vehicle + light downhill walk', meals: 'Breakfast, Riverside Tasting Dinner', body: 'Walk the labyrinth of thousands of hillside evaporation pans fed by a warm subterranean mountain spring.' },
          { d: 'Day 04', loc: 'Inca Trail Day Hike', title: 'Cloud Forest Footpath to the Sun Gate', transit: 'Luxury train + guided 6-hour trail', meals: 'Breakfast, Trail Box, Sanctuary Dinner', body: 'Trek stone staircases draped in orchids to behold Machu Picchu emerging through afternoon mountain mist.' },
          { d: 'Day 05', loc: 'Machu Picchu Citadel', title: 'Dawn Entry & Solar Alignment Architecture', transit: 'Private shuttle', meals: 'Breakfast, Belmond Lunch, Dinner', body: 'Explore Intihuatana stonework and residential quarters early morning with archaeologist Mateo Quispe.' },
          { d: 'Day 06', loc: 'Hiram Bingham Rail', title: 'Return Train Through Urubamba Canyon to Cusco', transit: 'Vintage luxury rail carriage', meals: 'Breakfast, Afternoon Tea, Cusco Dinner', body: 'Glide through cloud-forest river gorges with live Andean acoustic strings back toward imperial Cusco.' },
          { d: 'Day 07', loc: 'Cusco Historic Core', title: 'Coricancha Temple & Twelve-Angled Stone Walls', transit: 'On foot', meals: 'Breakfast, Heritage Patio Lunch', body: 'Trace Inca seismic stonework foundations supporting baroque colonial cloisters in San Blas.' },
          { d: 'Day 08', loc: 'Sacsayhuamán', title: 'Monolithic Zigzag Ramparts & Studio Visits', transit: 'Private car (15 min)', meals: 'Breakfast, Contemporary Andean Dinner', body: 'Examine cyclopean limestone boulders fitted without mortar before visiting local ceramic and silver studios.' },
          { d: 'Day 09', loc: 'Tipón Water Shrines', title: 'Hydraulic Terraces & Farewell Tasting Menu', transit: 'Private valley loop', meals: 'Breakfast, Nine-Course Farewell', body: 'Marvel at continuously flowing five-hundred-year-old stone fountains before a celebratory culinary finale.' },
          { d: 'Day 10', loc: 'Cusco / Lima Departure', title: 'Private Airport Transfer & Lounge Access', transit: 'Private chauffeur & domestic flight', meals: 'Breakfast', body: 'Smooth connections onward through Lima for evening international departures.' }
        ]
      }
    };

    const daysList = document.getElementById('itinerary-days-list');
    const toggleAllBtn = document.getElementById('itinerary-toggle-all');
    let allOpen = false;

    const renderRoute = (key) => {
      const data = routes[key] || routes['kyoto-nakasendo'];
      document.querySelectorAll('[data-route-tab]').forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-route-tab') === key);
      });
      const set = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
      set('it-tag', data.tag);
      set('it-title', data.title);
      set('it-subtitle', data.subtitle);
      set('it-distance', data.distance);
      set('it-elevation', data.elevation);
      set('it-season', data.season);
      const heroImg = document.getElementById('it-hero-img');
      if (heroImg) heroImg.src = toAsset(data.hero);
      const ctaBtn = document.getElementById('it-book-cta');
      if (ctaBtn) ctaBtn.href = `${toPage('booking.html')}?package=${encodeURIComponent(data.packageName)}`;

      if (daysList) {
        daysList.innerHTML = '';
        data.days.forEach((day, idx) => {
          const isOpen = idx === 0;
          const item = document.createElement('article');
          item.className = `rr-accordion-item rr-card overflow-hidden ${isOpen ? 'is-open' : ''}`;
          item.innerHTML = `
            <button type="button" data-accordion-trigger aria-expanded="${isOpen}" class="flex w-full items-center justify-between gap-4 p-6 text-start transition-colors hover:bg-sand-100/50 dark:hover:bg-forest-850/60">
              <div class="flex flex-wrap items-center gap-3 sm:gap-5">
                <span class="inline-flex h-10 min-w-[4.75rem] items-center justify-center rounded-full bg-forest-900 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory dark:bg-gold-400 dark:text-forest-950">${day.d}</span>
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta-500 dark:text-gold-400">${day.loc}</p>
                  <h3 class="mt-0.5 font-serif text-lg sm:text-xl font-medium">${day.title}</h3>
                </div>
              </div>
              <span data-accordion-icon class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest-900/15 text-lg transition-transform duration-300 dark:border-gold-400/25 ${isOpen ? 'rotate-45' : ''}">+</span>
            </button>
            <div class="rr-accordion-body">
              <div class="rr-accordion-inner px-6 pb-6">
                <div class="border-t border-forest-900/10 pt-5 dark:border-gold-400/15">
                  <p class="text-sm sm:text-base leading-relaxed text-ink-muted dark:text-sand-200">${day.body}</p>
                  <div class="mt-4 flex flex-wrap gap-3 text-xs">
                    <span class="rounded-full bg-sand-100 px-3.5 py-1.5 font-medium text-forest-800 dark:bg-forest-950 dark:text-sand-200"><strong>Transit:</strong> ${day.transit}</span>
                    <span class="rounded-full bg-sand-100 px-3.5 py-1.5 font-medium text-forest-800 dark:bg-forest-950 dark:text-sand-200"><strong>Included:</strong> ${day.meals}</span>
                  </div>
                </div>
              </div>
            </div>
          `;
          const btn = item.querySelector('[data-accordion-trigger]');
          btn.addEventListener('click', () => {
            const open = item.classList.toggle('is-open');
            btn.setAttribute('aria-expanded', String(open));
            item.querySelector('[data-accordion-icon]')?.classList.toggle('rotate-45', open);
          });
          daysList.appendChild(item);
        });
      }
    };

    const params = new URLSearchParams(window.location.search);
    const paramRoute = params.get('route');
    renderRoute(paramRoute && routes[paramRoute] ? paramRoute : 'kyoto-nakasendo');

    document.querySelectorAll('[data-route-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        allOpen = false;
        if (toggleAllBtn) toggleAllBtn.textContent = 'Expand All Days';
        renderRoute(btn.getAttribute('data-route-tab'));
      });
    });

    toggleAllBtn?.addEventListener('click', () => {
      allOpen = !allOpen;
      toggleAllBtn.textContent = allOpen ? 'Collapse All Days' : 'Expand All Days';
      daysList?.querySelectorAll('.rr-accordion-item').forEach((item) => {
        item.classList.toggle('is-open', allOpen);
        item.querySelector('[data-accordion-trigger]')?.setAttribute('aria-expanded', String(allOpen));
        item.querySelector('[data-accordion-icon]')?.classList.toggle('rotate-45', allOpen);
      });
    });
  }

  function initBookingPage() {
    const form = document.getElementById('booking-enquiry-form');
    if (!form) return;

    const destSelect = document.getElementById('bk-destination');
    const pkgSelect = document.getElementById('bk-package');
    const depInput = document.getElementById('bk-departure');
    const retInput = document.getElementById('bk-return');
    const adultsInput = document.getElementById('bk-adults');
    const childrenInput = document.getElementById('bk-children');
    const suiteSelect = document.getElementById('bk-suite');
    const guideSelect = document.getElementById('bk-guide');
    const notesInput = document.getElementById('bk-requests');

    const summaryDest = document.getElementById('bk-sum-dest');
    const summaryPkg = document.getElementById('bk-sum-pkg');
    const summaryGuests = document.getElementById('bk-sum-guests');
    const summaryTotal = document.getElementById('bk-sum-total');
    const wishlistSlot = document.getElementById('bk-saved-experiences');
    const confirmationBox = document.getElementById('bk-confirmation');
    const refCodeEl = document.getElementById('bk-ref-code');

    const pkgPrices = {
      'Imperial Kasbah & Atlas Odyssey': 6850,
      'Kyoto & Nakasendo Guild Trail': 8400,
      'Sacred Valley & Cloud Kingdoms': 7650,
      'Silk Road Turquoise & Minarets': 9800,
      'Mediterranean Classical Heritage': 8900,
      'Highland Castles & Speyside': 6400,
      'Custom Bespoke Journey': 7500
    };

    const params = new URLSearchParams(window.location.search);
    if (params.get('destination') && destSelect) {
      const opt = Array.from(destSelect.options).find((o) => o.value.toLowerCase().includes(params.get('destination').toLowerCase()));
      if (opt) destSelect.value = opt.value;
    }
    if (params.get('package') && pkgSelect) {
      const opt = Array.from(pkgSelect.options).find((o) => o.value.toLowerCase().includes(params.get('package').toLowerCase()));
      if (opt) pkgSelect.value = opt.value;
    }
    if (params.get('guide') && guideSelect) {
      const opt = Array.from(guideSelect.options).find((o) => o.value.toLowerCase().includes(params.get('guide').toLowerCase()));
      if (opt) guideSelect.value = opt.value;
    }
    if (params.get('service') && notesInput && !notesInput.value) {
      notesInput.value = `Interested in service: ${params.get('service')}.`;
    }

    const today = new Date().toISOString().split('T')[0];
    if (depInput) depInput.min = today;
    if (retInput) retInput.min = today;

    const renderSavedShortlist = () => {
      if (!wishlistSlot) return;
      const saved = window.RoamRoots?.getWishlist() || [];
      wishlistSlot.replaceChildren();
      if (!saved.length) {
        if (window.location.hash === '#bk-saved-experiences') {
          const note = document.createElement('p');
          note.className = 'text-xs text-ink-muted dark:text-sand-200';
          note.textContent = 'No saved shortlist items yet — explore our curated experiences to save favorites here.';
          wishlistSlot.appendChild(note);
          wishlistSlot.classList.remove('hidden');
        } else {
          wishlistSlot.classList.add('hidden');
        }
        return;
      }

      const heading = document.createElement('p');
      heading.className = 'text-xs font-semibold uppercase tracking-[0.16em] text-terracotta-500 dark:text-gold-400 mb-2';
      heading.textContent = 'Included from Your Shortlist:';

      const wrap = document.createElement('div');
      wrap.className = 'flex flex-wrap gap-2';
      saved.forEach((item) => {
        const chip = document.createElement('span');
        chip.className = 'inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-sand-100 px-3 py-1 text-xs font-medium text-forest-900 dark:bg-forest-900 dark:text-sand-100';

        const label = document.createElement('span');
        label.textContent = item;

        const rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.setAttribute('aria-label', `Remove ${item} from shortlist`);
        rmBtn.className = 'inline-flex items-center justify-center opacity-70 transition-opacity';
        rmBtn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
        rmBtn.addEventListener('click', () => {
          const next = (window.RoamRoots?.getWishlist() || []).filter((x) => x !== item);
          window.RoamRoots?.saveWishlist(next);
          window.RoamRoots?.toast(`Removed "${item}" from shortlist`);
        });

        chip.append(label, rmBtn);
        wrap.appendChild(chip);
      });

      wishlistSlot.append(heading, wrap);
      wishlistSlot.classList.remove('hidden');
    };

    renderSavedShortlist();
    window.addEventListener('rr:wishlist-change', renderSavedShortlist);
    if (window.location.hash === '#bk-saved-experiences' && wishlistSlot) {
      requestAnimationFrame(() => wishlistSlot.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    }

    const updateSummary = () => {
      const dest = destSelect?.value || 'Flexible / Curate for Me';
      const pkg = pkgSelect?.value || 'Custom Bespoke Journey';
      const adults = Math.max(1, parseInt(adultsInput?.value || '2', 10));
      const kids = Math.max(0, parseInt(childrenInput?.value || '0', 10));
      const suiteMult = suiteSelect?.value === 'sovereign' ? 1.35 : suiteSelect?.value === 'palace' ? 1.15 : 1;
      const base = pkgPrices[pkg] || 7500;
      const estimate = Math.round((adults * base + kids * base * 0.65) * suiteMult);

      if (summaryDest) summaryDest.textContent = dest;
      if (summaryPkg) summaryPkg.textContent = pkg;
      if (summaryGuests) summaryGuests.textContent = `${adults} Adult${adults > 1 ? 's' : ''}${kids ? `, ${kids} Child${kids > 1 ? 'ren' : ''}` : ''}`;
      if (summaryTotal) summaryTotal.textContent = `$${estimate.toLocaleString()}`;
    };

    [destSelect, pkgSelect, adultsInput, childrenInput, suiteSelect].forEach((el) => {
      el?.addEventListener('change', updateSummary);
      el?.addEventListener('input', updateSummary);
    });
    updateSummary();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (depInput?.value && retInput?.value && retInput.value < depInput.value) {
        window.RoamRoots?.toast('Return date must be after departure date.', 'error');
        retInput.focus();
        return;
      }
      const ref = `RR-2027-${Math.floor(1000 + Math.random() * 9000)}`;
      if (refCodeEl) refCodeEl.textContent = ref;
      form.classList.add('hidden');
      confirmationBox?.classList.remove('hidden');
      confirmationBox?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.RoamRoots?.toast(`Dossier request ${ref} submitted to our Senior Concierge`);
    });

    document.getElementById('bk-new-enquiry')?.addEventListener('click', () => {
      form.reset();
      updateSummary();
      confirmationBox?.classList.add('hidden');
      form.classList.remove('hidden');
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-salon-form');
    const confirm = document.getElementById('contact-confirmation');
    if (!form) return;

    const deskEmails = {
      'London Global Salon': 'london@roamroots.travel',
      'Marrakech & Mediterranean Desk': 'atlas@roamroots.travel',
      'Kyoto & East Asia Desk': 'kyoto@roamroots.travel',
      'Cusco & Americas Desk': 'andes@roamroots.travel',
      'Press & Academic Partnerships': 'press@roamroots.travel'
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const desk = document.getElementById('ct-desk')?.value || 'London Global Salon';
      const channel = document.getElementById('ct-channel')?.value || 'Email Monograph';
      const name = document.getElementById('ct-name')?.value?.trim() || 'Guest';
      const email = document.getElementById('ct-email')?.value?.trim() || '';
      const msg = document.getElementById('ct-msg')?.value?.trim() || '';

      const confirmMsg = document.getElementById('contact-confirm-msg');
      if (confirmMsg) {
        confirmMsg.textContent = `Thank you, ${name}. Your note for our ${desk} (${channel}) is queued—our curator will respond within twelve business hours.`;
      }

      const mailtoFallback = document.getElementById('contact-mailto-fallback');
      if (mailtoFallback) {
        const destEmail = deskEmails[desk] || 'hello@roamroots.travel';
        const subject = encodeURIComponent(`RoamRoots Enquiry — ${desk}`);
        const body = encodeURIComponent(`Name: ${name}\nReply Email: ${email}\nPreferred Channel: ${channel}\n\n${msg}`);
        mailtoFallback.href = `mailto:${destEmail}?subject=${subject}&body=${body}`;
      }

      form.classList.add('hidden');
      confirm?.classList.remove('hidden');
      window.RoamRoots?.toast(`Message prepared for ${desk}.`);
    });

    document.getElementById('contact-reset-btn')?.addEventListener('click', () => {
      form.reset();
      confirm?.classList.add('hidden');
      form.classList.remove('hidden');
    });
  }

  function init404Finder() {
    const input = document.getElementById('e404-search-input');
    const list = document.getElementById('e404-route-list');
    if (!input || !list) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      list.querySelectorAll('[data-route-item]').forEach((item) => {
        const match = !q || item.textContent.toLowerCase().includes(q);
        item.classList.toggle('hidden', !match);
      });
    });
  }

  function initComingSoonCountdown() {
    const daysEl = document.getElementById('cs-days');
    const hoursEl = document.getElementById('cs-hours');
    const minsEl = document.getElementById('cs-mins');
    const secsEl = document.getElementById('cs-secs');
    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    const targetTime = new Date(Date.now() + 45 * 24 * 60 * 60 * 1000 + 7 * 3600 * 1000).getTime();

    const tick = () => {
      const diff = Math.max(0, targetTime - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      daysEl.textContent = String(days).padStart(2, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minsEl.textContent = String(mins).padStart(2, '0');
      secsEl.textContent = String(secs).padStart(2, '0');
    };

    tick();
    setInterval(tick, 1000);
  }

  function initSitemapFilter() {
    const grid = document.getElementById('sm-directory-grid');
    if (!grid) return;

    const searchInput = document.getElementById('sm-search');
    const pills = document.querySelectorAll('[data-sm-cat]');
    const countEl = document.getElementById('sm-count');
    let activeCat = 'all';

    const applyFilter = () => {
      const q = (searchInput?.value || '').trim().toLowerCase();
      let visibleItems = 0;

      grid.querySelectorAll('[data-sm-group]').forEach((group) => {
        const groupCat = group.getAttribute('data-sm-cat-group') || '';
        const catMatch = activeCat === 'all' || groupCat === activeCat;
        let groupVisible = 0;

        group.querySelectorAll('[data-sm-item]').forEach((item) => {
          const textMatch = !q || item.textContent.toLowerCase().includes(q);
          const show = catMatch && textMatch;
          item.classList.toggle('hidden', !show);
          if (show) {
            groupVisible++;
            visibleItems++;
          }
        });

        group.classList.toggle('hidden', groupVisible === 0);
      });

      if (countEl) countEl.textContent = String(visibleItems);
    };

    pills.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-sm-cat') || 'all';
        pills.forEach((p) => {
          const active = p === btn;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-pressed', String(active));
        });
        applyFilter();
      });
    });

    searchInput?.addEventListener('input', applyFilter);
    applyFilter();
  }

  function initPrivacyReset() {
    const btn = document.getElementById('pr-clear-storage');
    if (!btn) return;

    const syncStatus = () => {
      const themeEl = document.getElementById('pr-theme-val');
      const dirEl = document.getElementById('pr-dir-val');
      const wishEl = document.getElementById('pr-wishlist-len');
      if (themeEl) themeEl.textContent = localStorage.getItem('rr-theme') || 'light';
      if (dirEl) dirEl.textContent = (localStorage.getItem('rr-dir') || 'ltr').toUpperCase();
      if (wishEl) {
        const list = window.RoamRoots?.getWishlist?.() || [];
        wishEl.textContent = `${list.length} saved`;
      }
    };

    syncStatus();
    btn.addEventListener('click', () => {
      localStorage.removeItem('rr-wishlist');
      localStorage.removeItem('rr-theme');
      localStorage.removeItem('rr-dir');
      window.RoamRoots?.applyTheme?.('light', false);
      window.RoamRoots?.applyDirection?.('ltr', false);
      window.RoamRoots?.syncWishlistUI?.();
      syncStatus();
      window.RoamRoots?.toast('Saved browser preferences and shortlist cleared.');
    });
  }
})();
