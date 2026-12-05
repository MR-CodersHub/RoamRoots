/**
 * RoamRoots – Cultural Travel & Heritage Experiences
 * Global UI Controller (Theme, RTL, Navigation, Drawer, Reveal, Wishlist, Toast)
 */
(function () {
  'use strict';

  const STORAGE_THEME = 'rr-theme';
  const STORAGE_DIR = 'rr-dir';
  const STORAGE_WISHLIST = 'rr-wishlist';

  const RoamRoots = {
    init() {
      this.initTheme();
      this.initDirection();
      this.initHeaderScroll();
      this.initDropdowns();
      this.initMobileDrawer();
      this.initAccordions();
      this.initReveal();
      this.initWishlist();
      this.initNewsletterForms();
      this.highlightActiveNav();
    },

    initTheme() {
      const root = document.documentElement;
      const saved = localStorage.getItem(STORAGE_THEME);
      const theme = saved === 'dark' ? 'dark' : 'light';
      this.applyTheme(theme, false);

      document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = root.classList.contains('dark') ? 'light' : 'dark';
          this.applyTheme(next, true);
        });
      });
    },

    applyTheme(theme, notify) {
      const root = document.documentElement;
      const isDark = theme === 'dark';
      root.classList.toggle('dark', isDark);
      localStorage.setItem(STORAGE_THEME, theme);

      document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(isDark));
        btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
        const sun = btn.querySelector('[data-icon-sun]');
        const moon = btn.querySelector('[data-icon-moon]');
        if (sun && moon) {
          sun.classList.toggle('hidden', !isDark);
          moon.classList.toggle('hidden', isDark);
        }
      });

      if (notify) {
        this.toast(isDark ? 'Midnight Heritage theme enabled' : 'Sunlit Ivory theme enabled');
      }
    },

    initDirection() {
      const saved = localStorage.getItem(STORAGE_DIR) || 'ltr';
      this.applyDirection(saved, false);

      document.querySelectorAll('[data-dir-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const current = document.documentElement.getAttribute('dir') === 'rtl' ? 'rtl' : 'ltr';
          const next = current === 'rtl' ? 'ltr' : 'rtl';
          this.applyDirection(next, true);
        });
      });
    },

    applyDirection(dir, notify) {
      const root = document.documentElement;
      const isRtl = dir === 'rtl';
      root.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
      root.setAttribute('lang', isRtl ? 'ar' : 'en');
      localStorage.setItem(STORAGE_DIR, isRtl ? 'rtl' : 'ltr');

      document.querySelectorAll('[data-dir-toggle]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(isRtl));
        const label = btn.querySelector('[data-dir-label]');
        if (label) label.textContent = isRtl ? 'LTR' : 'RTL';
      });

      if (notify) {
        this.toast(isRtl ? 'RTL layout enabled (Right-to-Left)' : 'LTR layout enabled (Left-to-Right)');
      }
    },

    initHeaderScroll() {
      const header = document.getElementById('site-header');
      if (!header) return;
      const onScroll = () => {
        header.classList.toggle('rr-header-scrolled', window.scrollY > 24);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    },

    initDropdowns() {
      const containers = document.querySelectorAll('[data-dropdown]');
      if (!containers.length) return;

      const closeAll = (except) => {
        containers.forEach((box) => {
          if (box === except) return;
          const btn = box.querySelector('[data-dropdown-trigger]');
          const menu = box.querySelector('[data-dropdown-menu]');
          if (btn) btn.setAttribute('aria-expanded', 'false');
          if (menu) {
            menu.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
            menu.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
          }
        });
      };

      containers.forEach((box) => {
        const btn = box.querySelector('[data-dropdown-trigger]');
        const menu = box.querySelector('[data-dropdown-menu]');
        if (!btn || !menu) return;

        let closeTimer = null;

        const openMenu = () => {
          clearTimeout(closeTimer);
          closeAll(box);
          btn.setAttribute('aria-expanded', 'true');
          menu.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
          menu.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
        };

        const scheduleClose = () => {
          closeTimer = setTimeout(() => {
            btn.setAttribute('aria-expanded', 'false');
            menu.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
            menu.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
          }, 140);
        };

        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const expanded = btn.getAttribute('aria-expanded') === 'true';
          if (expanded) closeAll(null);
          else openMenu();
        });

        box.addEventListener('mouseenter', openMenu);
        box.addEventListener('mouseleave', scheduleClose);
      });

      document.addEventListener('click', (e) => {
        if (!e.target.closest('[data-dropdown]')) {
          closeAll(null);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAll(null);
      });
    },

    initMobileDrawer() {
      const drawer = document.getElementById('mobile-drawer');
      const backdrop = document.getElementById('mobile-drawer-backdrop');
      const openBtn = document.getElementById('mobile-menu-open');
      const closeBtn = document.getElementById('mobile-menu-close');
      if (!drawer || !openBtn) return;

      const setInert = (value) => {
        // Prevent focus inside a hidden drawer (fixes aria-hidden focus warning)
        if ('inert' in drawer) drawer.inert = value;
        if (value) drawer.setAttribute('inert', '');
        else drawer.removeAttribute('inert');
      };

      const setOpen = (isOpen) => {
        if (isOpen) {
          setInert(false);
          drawer.setAttribute('aria-hidden', 'false');
          openBtn.setAttribute('aria-expanded', 'true');
          drawer.classList.remove('pointer-events-none', 'opacity-0');
          drawer.querySelector('[data-drawer-panel]')?.classList.remove('translate-x-full', 'rtl:-translate-x-full');
          backdrop?.classList.remove('opacity-0');
          document.body.style.overflow = 'hidden';
          document.documentElement.style.overflow = 'hidden';
          // Move focus into the drawer for accessibility
          requestAnimationFrame(() => closeBtn?.focus({ preventScroll: true }));
        } else {
          // Move focus out before hiding to avoid aria-hidden-on-focused-descendant
          if (drawer.contains(document.activeElement)) {
            openBtn.focus({ preventScroll: true });
          }
          drawer.setAttribute('aria-hidden', 'true');
          openBtn.setAttribute('aria-expanded', 'false');
          drawer.querySelector('[data-drawer-panel]')?.classList.add('translate-x-full', 'rtl:-translate-x-full');
          backdrop?.classList.add('opacity-0');
          document.body.style.overflow = '';
          document.documentElement.style.overflow = '';
          setTimeout(() => {
            drawer.classList.add('pointer-events-none', 'opacity-0');
            setInert(true);
          }, 280);
        }
      };

      // Ensure closed state is inert on load
      if (drawer.getAttribute('aria-hidden') !== 'false') {
        setInert(true);
      }

      this._closeDrawer = () => {
        if (drawer.getAttribute('aria-hidden') === 'false') {
          setOpen(false);
        }
      };

      openBtn.addEventListener('click', () => setOpen(true));
      closeBtn?.addEventListener('click', () => setOpen(false));
      backdrop?.addEventListener('click', () => setOpen(false));

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.getAttribute('aria-hidden') === 'false') {
          setOpen(false);
        }
      });

      drawer.querySelectorAll('[data-mobile-group-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-mobile-group-btn');
          const list = document.getElementById(targetId);
          if (!list) return;
          const expanded = btn.getAttribute('aria-expanded') === 'true';
          btn.setAttribute('aria-expanded', String(!expanded));
          list.classList.toggle('hidden', expanded);
          btn.querySelector('[data-chevron]')?.classList.toggle('rotate-180', !expanded);
        });
      });
    },

    initAccordions() {
      document.querySelectorAll('[data-accordion-trigger]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.rr-accordion-item');
          if (!item) return;
          const group = item.closest('[data-accordion-group]');
          const wasOpen = item.classList.contains('is-open');

          if (group && group.getAttribute('data-accordion-single') !== 'false') {
            group.querySelectorAll('.rr-accordion-item.is-open').forEach((other) => {
              if (other !== item) {
                other.classList.remove('is-open');
                other.querySelector('[data-accordion-trigger]')?.setAttribute('aria-expanded', 'false');
                other.querySelector('[data-accordion-icon]')?.classList.remove('rotate-45');
              }
            });
          }

          item.classList.toggle('is-open', !wasOpen);
          btn.setAttribute('aria-expanded', String(!wasOpen));
          item.querySelector('[data-accordion-icon]')?.classList.toggle('rotate-45', !wasOpen);
        });
      });
    },

    initReveal() {
      const els = document.querySelectorAll('[data-reveal]');
      if (!els.length) return;

      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !('IntersectionObserver' in window)) {
        els.forEach((el) => el.setAttribute('data-reveal', 'visible'));
        return;
      }

      document.documentElement.classList.add('rr-reveal-active');

      const revealVisible = () => {
        els.forEach((el) => {
          if (el.getAttribute('data-reveal') === 'visible') return;
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.96) {
            el.setAttribute('data-reveal', 'visible');
          }
        });
      };

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute('data-reveal', 'visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
      );

      revealVisible();
      els.forEach((el) => {
        if (el.getAttribute('data-reveal') !== 'visible') observer.observe(el);
      });
      window.addEventListener('scroll', revealVisible, { passive: true });
    },

    getWishlist() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_WISHLIST) || '[]');
      } catch {
        return [];
      }
    },

    saveWishlist(list) {
      localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(list));
      this.syncWishlistUI();
    },

    initWishlist() {
      this.syncWishlistUI();
      document.addEventListener('click', (e) => {
        const shortlistTrigger = e.target.closest('a[href]');
        if (shortlistTrigger && !shortlistTrigger.closest('#rr-shortlist-modal')) {
          const isHeaderBookmark = shortlistTrigger.getAttribute('aria-label') === 'Saved Experiences Shortlist';
          const isDrawerShortlist = Boolean(shortlistTrigger.closest('#mobile-drawer') && shortlistTrigger.querySelector('[data-wishlist-count]'));
          const isHeroShortlist = Boolean(shortlistTrigger.closest('main') && (shortlistTrigger.textContent || '').trim().toLowerCase() === 'review shortlist');
          if (isHeaderBookmark || isDrawerShortlist || isHeroShortlist) {
            e.preventDefault();
            this._closeDrawer?.();
            this.openShortlistModal(shortlistTrigger);
            return;
          }
        }

        const btn = e.target.closest('[data-wishlist-btn]');
        if (!btn) return;
        e.preventDefault();
        const itemTitle = btn.getAttribute('data-wishlist-btn');
        if (!itemTitle) return;
        const list = this.getWishlist();
        const idx = list.indexOf(itemTitle);
        if (idx === -1) {
          list.push(itemTitle);
          this.toast(`Saved "${itemTitle}" to your curation shortlist`);
        } else {
          list.splice(idx, 1);
          this.toast(`Removed "${itemTitle}" from shortlist`);
        }
        this.saveWishlist(list);
      });
    },

    getShortlistModal() {
      let modal = document.getElementById('rr-shortlist-modal');
      if (modal) return modal;

      modal = document.createElement('div');
      modal.id = 'rr-shortlist-modal';
      modal.className = 'rr-shortlist-modal';
      modal.setAttribute('hidden', '');

      const backdrop = document.createElement('div');
      backdrop.className = 'rr-shortlist-backdrop';
      backdrop.setAttribute('data-shortlist-close', '');

      const dialog = document.createElement('div');
      dialog.className = 'rr-shortlist-dialog';
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.setAttribute('aria-labelledby', 'rr-shortlist-title');

      const header = document.createElement('div');
      header.className = 'rr-shortlist-header';

      const titleWrap = document.createElement('div');
      const eyebrow = document.createElement('span');
      eyebrow.className = 'rr-eyebrow';
      eyebrow.textContent = 'Curated Collection';
      const title = document.createElement('h2');
      title.id = 'rr-shortlist-title';
      title.className = 'mt-1 font-serif text-2xl font-medium';
      title.textContent = 'Your Saved Shortlist';
      titleWrap.append(eyebrow, title);

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.id = 'rr-shortlist-close';
      closeBtn.className = 'rr-shortlist-close';
      closeBtn.setAttribute('aria-label', 'Close saved shortlist');
      closeBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

      header.append(titleWrap, closeBtn);

      const body = document.createElement('div');
      body.id = 'rr-shortlist-body';

      dialog.append(header, body);
      modal.append(backdrop, dialog);
      document.body.appendChild(modal);

      backdrop.addEventListener('click', () => this.closeShortlistModal());
      closeBtn.addEventListener('click', () => this.closeShortlistModal());
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
          this.closeShortlistModal();
        }
      });

      return modal;
    },

    renderShortlistModal() {
      const modal = document.getElementById('rr-shortlist-modal');
      const body = document.getElementById('rr-shortlist-body');
      if (!modal || !body) return;

      const list = this.getWishlist();
      const inPages = window.location.pathname.replace(/\\/g, '/').includes('/pages/');
      const toPage = (name) => (inPages ? name : `pages/${name}`);
      body.replaceChildren();

      if (!list.length) {
        const emptyMsg = document.createElement('p');
        emptyMsg.className = 'py-5 text-sm leading-relaxed';
        emptyMsg.style.color = 'var(--rr-text-muted)';
        emptyMsg.textContent = 'Your shortlist is currently empty. Save cultural walks, workshops, and private table experiences to review them here or include them in an enquiry.';

        const actions = document.createElement('div');
        actions.className = 'rr-shortlist-actions';

        const browseBtn = document.createElement('a');
        browseBtn.href = toPage('experiences.html');
        browseBtn.className = 'rr-btn-primary w-full';
        browseBtn.textContent = 'Explore Experiences';
        browseBtn.addEventListener('click', (e) => {
          const catalog = document.getElementById('exp-catalog');
          if (catalog) {
            e.preventDefault();
            this.closeShortlistModal();
            catalog.scrollIntoView({ behavior: 'smooth' });
          }
        });

        actions.appendChild(browseBtn);
        body.append(emptyMsg, actions);
        return;
      }

      const ul = document.createElement('ul');
      ul.className = 'rr-shortlist-list';

      list.forEach((itemTitle) => {
        const li = document.createElement('li');
        li.className = 'rr-shortlist-item';

        const span = document.createElement('span');
        span.className = 'rr-shortlist-item-title';
        span.textContent = itemTitle;

        const rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.className = 'rr-shortlist-remove';
        rmBtn.setAttribute('aria-label', `Remove ${itemTitle} from shortlist`);
        rmBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
        rmBtn.addEventListener('click', () => {
          const next = this.getWishlist().filter((x) => x !== itemTitle);
          this.saveWishlist(next);
          this.toast(`Removed "${itemTitle}" from shortlist`);
        });

        li.append(span, rmBtn);
        ul.appendChild(li);
      });

      const actions = document.createElement('div');
      actions.className = 'rr-shortlist-actions';

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'rr-btn-outline';
      clearBtn.textContent = 'Clear All';
      clearBtn.addEventListener('click', () => {
        this.saveWishlist([]);
        this.toast('Cleared all items from your shortlist');
      });

      const bookLink = document.createElement('a');
      bookLink.href = `${toPage('booking.html')}#bk-saved-experiences`;
      bookLink.className = 'rr-btn-primary';
      bookLink.textContent = `Commission (${list.length})`;
      bookLink.addEventListener('click', (e) => {
        const bookingSlot = document.getElementById('bk-saved-experiences');
        if (bookingSlot) {
          e.preventDefault();
          this.closeShortlistModal();
          bookingSlot.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });

      actions.append(clearBtn, bookLink);
      body.append(ul, actions);
    },

    openShortlistModal(triggerEl) {
      this._shortlistTrigger = triggerEl || document.activeElement;
      const modal = this.getShortlistModal();
      this.renderShortlistModal();
      modal.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => document.getElementById('rr-shortlist-close')?.focus({ preventScroll: true }));
    },

    closeShortlistModal() {
      const modal = document.getElementById('rr-shortlist-modal');
      if (!modal || modal.hasAttribute('hidden')) return;
      modal.setAttribute('hidden', '');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      const target = this._shortlistTrigger && !this._shortlistTrigger.closest('#mobile-drawer')
        ? this._shortlistTrigger
        : document.getElementById('mobile-menu-open');
      if (target && typeof target.focus === 'function') {
        target.focus({ preventScroll: true });
      }
    },

    syncWishlistUI() {
      const list = this.getWishlist();
      document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
        el.textContent = String(list.length);
        el.classList.toggle('hidden', list.length === 0);
      });
      document.querySelectorAll('[data-wishlist-btn]').forEach((btn) => {
        const itemTitle = btn.getAttribute('data-wishlist-btn');
        const active = list.includes(itemTitle);
        btn.classList.toggle('is-saved', active);
        btn.setAttribute('aria-pressed', String(active));
        const label = btn.querySelector('[data-wishlist-label]');
        if (label) label.textContent = active ? 'Saved in Shortlist' : 'Add to Shortlist';
      });
      const modal = document.getElementById('rr-shortlist-modal');
      if (modal && !modal.hasAttribute('hidden')) {
        this.renderShortlistModal();
      }
      window.dispatchEvent(new CustomEvent('rr:wishlist-change'));
    },

    initNewsletterForms() {
      document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = form.querySelector('input[type="email"]');
          const email = input ? input.value.trim() : '';
          if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            this.toast('Please enter a valid email address.', 'error');
            input?.focus();
            return;
          }
          const msg = form.getAttribute('data-success-msg') || 'Welcome to the RoamRoots Private Dispatch.';
          this.toast(msg);
          form.reset();
        });
      });
    },

    highlightActiveNav() {
      const file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
      document.querySelectorAll('header nav[aria-label="Primary navigation"] a[href], #mobile-drawer nav a[href]').forEach((a) => {
        const hrefFile = (a.getAttribute('href') || '').split('?')[0].split('#')[0].split('/').pop().toLowerCase();
        if (hrefFile && hrefFile === file) {
          a.classList.add('text-terracotta-500', 'dark:text-gold-300', 'font-semibold');
          const dropdownTrigger = a.closest('[data-dropdown]')?.querySelector('[data-dropdown-trigger]');
          if (dropdownTrigger) {
            dropdownTrigger.classList.add('text-terracotta-500', 'dark:text-gold-300');
          }
          const mobGroup = a.closest('#mobile-drawer nav div[id]');
          if (mobGroup && mobGroup.id) {
            mobGroup.classList.remove('hidden');
            const mobBtn = document.querySelector(`[data-mobile-group-btn="${mobGroup.id}"]`);
            if (mobBtn) {
              mobBtn.setAttribute('aria-expanded', 'true');
              mobBtn.querySelector('[data-chevron]')?.classList.add('rotate-180');
            }
          }
        }
      });
    },

    toast(message, variant) {
      let box = document.getElementById('rr-toast');
      if (!box) {
        box = document.createElement('div');
        box.id = 'rr-toast';
        box.setAttribute('role', 'status');
        box.setAttribute('aria-live', 'polite');
        box.className = 'rr-toast rounded-2xl border border-gold-400/35 bg-forest-950 px-5 py-3.5 text-sm text-ivory shadow-2xl';
        document.body.appendChild(box);
      }
      box.textContent = message;
      box.style.borderColor = variant === 'error' ? '#D27654' : 'rgba(209, 176, 108, 0.45)';
      box.classList.add('is-visible');
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => {
        box.classList.remove('is-visible');
      }, 3400);
    }
  };

  window.RoamRoots = RoamRoots;
  document.addEventListener('DOMContentLoaded', () => RoamRoots.init());
})();
