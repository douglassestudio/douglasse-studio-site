(() => {
  'use strict';

  const projects = Array.isArray(window.DOUGLASSE_PROJECTS) ? window.DOUGLASSE_PROJECTS : [];

  const state = {
    query: '',
    filter: 'all',
    sort: 'recent'
  };

  const dom = {
    projectsContainer: document.getElementById('projects-container'),
    searchInput: document.getElementById('project-search'),
    searchClear: document.getElementById('search-clear'),
    sortSelect: document.getElementById('project-sort'),
    filterButtons: document.querySelectorAll('#filter-pills .filter-btn'),
    resultsMeta: document.getElementById('results-meta'),

    navIndicator: document.getElementById('nav-indicator'),
    navLinks: document.querySelectorAll('#main-nav .nav-link'),
    sideDots: document.querySelectorAll('#side-dots .side-dot'),

    themeToggle: document.getElementById('theme-toggle'),

    copyEmailBtn: document.getElementById('copy-email-btn'),
    studioEmail: document.getElementById('studio-email'),
    contactForm: document.getElementById('contact-form'),
    formFeedback: document.getElementById('form-feedback'),
    currentYear: document.getElementById('current-year')
  };

  // --------------------------------------------------------------------------
  // Indicateur coulissant de la navbar + repères sur le côté droit
  // --------------------------------------------------------------------------
  let activeSectionId = 'produits';
  let isManualNavScroll = false;
  let navScrollTimeout = null;

  function moveNavIndicator(linkEl) {
    if (!dom.navIndicator || !linkEl) return;
    dom.navIndicator.style.width = `${linkEl.offsetWidth}px`;
    dom.navIndicator.style.transform = `translateX(${linkEl.offsetLeft}px)`;
  }

  function setActiveNav(sectionId) {
    if (!sectionId) return;
    activeSectionId = sectionId;
    let activeLink = null;

    dom.navLinks.forEach((link) => {
      const isMatch = link.dataset.section === sectionId;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) activeLink = link;
    });

    dom.sideDots.forEach((dot) => {
      dot.classList.toggle('is-active', dot.dataset.section === sectionId);
    });

    if (activeLink) moveNavIndicator(activeLink);
  }

  function initScrollSpy() {
    const sections = Array.from(dom.navLinks)
      .map((link) => document.getElementById(link.dataset.section))
      .filter(Boolean);

    if (!sections.length) return;

    function detectActiveSection() {
      if (isManualNavScroll) return;

      const scrollY = window.scrollY;
      const docBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docBottom >= docHeight - 60) {
        setActiveNav(sections[sections.length - 1].id);
        return;
      }

      const pivot = scrollY + window.innerHeight * 0.35;
      let current = sections[0].id;

      for (const sec of sections) {
        if (sec.offsetTop <= pivot) current = sec.id;
      }

      if (current !== activeSectionId) setActiveNav(current);
    }

    const handleNavClick = (sectionId) => {
      isManualNavScroll = true;
      setActiveNav(sectionId);
      clearTimeout(navScrollTimeout);
      navScrollTimeout = setTimeout(() => {
        isManualNavScroll = false;
      }, 700);
    };

    dom.navLinks.forEach((link) => {
      link.addEventListener('click', () => handleNavClick(link.dataset.section));
    });

    dom.sideDots.forEach((dot) => {
      dot.addEventListener('click', () => handleNavClick(dot.dataset.section));
    });

    window.addEventListener('scroll', detectActiveSection, { passive: true });
    window.addEventListener('resize', () => setActiveNav(activeSectionId));

    requestAnimationFrame(() => setActiveNav(activeSectionId));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => setActiveNav(activeSectionId));
    }
  }

  // --------------------------------------------------------------------------
  // Thème automatique navigateur + bascule manuelle
  // --------------------------------------------------------------------------
  const themeMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (dom.themeToggle) {
      const label = isDark ? 'Passer en thème clair' : 'Passer en thème sombre';
      dom.themeToggle.setAttribute('aria-label', label);
      dom.themeToggle.setAttribute('title', label);
    }
  }

  function initTheme() {
    let saved = null;
    try {
      const stored = localStorage.getItem('douglasse-theme');
      if (stored === 'dark' || stored === 'light') saved = stored;
    } catch (_) {}

    const systemTheme = themeMedia && themeMedia.matches ? 'dark' : 'light';
    applyTheme(saved || systemTheme);

    if (themeMedia && typeof themeMedia.addEventListener === 'function') {
      themeMedia.addEventListener('change', (e) => {
        let hasManual = false;
        try {
          hasManual = Boolean(localStorage.getItem('douglasse-theme'));
        } catch (_) {}
        if (!hasManual) applyTheme(e.matches ? 'dark' : 'light');
      });
    }
  }

  // --------------------------------------------------------------------------
  // Filtrage, tri & rendu Grille App Store Connect
  // --------------------------------------------------------------------------
  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function matchesFilter(project, filter) {
    if (filter === 'all') return true;
    if (filter === 'application' || filter === 'extension') {
      return project.category === filter;
    }
    return Array.isArray(project.platformKeys) && project.platformKeys.includes(filter);
  }

  function getFilteredProjects() {
    const q = normalizeText(state.query.trim());

    const filtered = projects.filter((project) => {
      if (!matchesFilter(project, state.filter)) return false;
      if (!q) return true;

      const haystack = normalizeText(
        [
          project.name,
          project.shortDesc,
          project.description,
          project.categoryLabel,
          ...(project.platforms || []),
          ...(project.tags || [])
        ].join(' ')
      );

      return haystack.includes(q);
    });

    const sorted = [...filtered];
    switch (state.sort) {
      case 'az':
        sorted.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
        break;
      case 'za':
        sorted.sort((a, b) => b.name.localeCompare(a.name, 'fr'));
        break;
      case 'category':
        sorted.sort(
          (a, b) =>
            a.categoryLabel.localeCompare(b.categoryLabel, 'fr') ||
            a.name.localeCompare(b.name, 'fr')
        );
        break;
      case 'recent':
      default:
        sorted.sort((a, b) => (b.year - a.year) || (b.dateOrder - a.dateOrder));
        break;
    }

    return sorted;
  }

  function renderProjects() {
    if (!dom.projectsContainer) return;

    const list = getFilteredProjects();

    if (dom.resultsMeta) {
      dom.resultsMeta.textContent = list.length <= 1 ? `${list.length} produit` : `${list.length} produits`;
    }

    if (list.length === 0) {
      dom.projectsContainer.className = '';
      dom.projectsContainer.innerHTML = `
        <div class="empty-state">
          <div class="mono" style="font-size: 0.75rem; color: var(--ink-muted);">AUCUN RÉSULTAT</div>
          <p>Aucun produit ne correspond à « ${escapeHtml(state.query)} ».</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">
            Réinitialiser
          </button>
        </div>
      `;

      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) resetBtn.addEventListener('click', resetFilters);
      return;
    }

    dom.projectsContainer.className = 'apps-grid';
    dom.projectsContainer.innerHTML = list
      .map(
        (project) => `
          <a class="app-item" href="produit.html?id=${encodeURIComponent(project.id)}" aria-label="Ouvrir la fiche de ${escapeHtml(project.name)}">
            <div class="app-squircle">
              ${window.renderAppIcon(project)}
            </div>
            <div class="app-info">
              <div class="app-name-row">
                <h3>${escapeHtml(project.name)}</h3>
                <svg class="app-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
              <p class="app-desc">${escapeHtml(project.shortDesc)}</p>
              <div class="app-meta">
                <span class="status-dot" aria-hidden="true"></span>
                <span>${escapeHtml(project.platforms.join(' · '))}</span>
              </div>
            </div>
          </a>
        `
      )
      .join('');
  }

  function resetFilters() {
    state.query = '';
    state.filter = 'all';
    state.sort = 'recent';

    if (dom.searchInput) dom.searchInput.value = '';
    if (dom.sortSelect) dom.sortSelect.value = 'recent';
    updateSearchIndicators();

    dom.filterButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.filter === 'all');
    });

    renderProjects();
  }

  // --------------------------------------------------------------------------
  // Événements
  // --------------------------------------------------------------------------
  function updateSearchIndicators() {
    const hasQuery = Boolean(dom.searchInput && dom.searchInput.value.length > 0);
    if (dom.searchClear) dom.searchClear.classList.toggle('is-visible', hasQuery);
  }

  function bindEvents() {
    if (dom.searchInput) {
      dom.searchInput.addEventListener('input', (e) => {
        state.query = e.target.value;
        updateSearchIndicators();
        renderProjects();
      });
    }

    if (dom.searchClear) {
      dom.searchClear.addEventListener('click', () => {
        state.query = '';
        dom.searchInput.value = '';
        updateSearchIndicators();
        renderProjects();
        dom.searchInput.focus();
      });
    }

    if (dom.sortSelect) {
      dom.sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderProjects();
      });
    }

    dom.filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter || 'all';
        dom.filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderProjects();
      });
    });

    if (dom.themeToggle) {
      dom.themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try {
          localStorage.setItem('douglasse-theme', next);
        } catch (_) {}
      });
    }

    if (dom.copyEmailBtn && dom.studioEmail) {
      dom.copyEmailBtn.addEventListener('click', async () => {
        const email = dom.studioEmail.textContent.trim();
        try {
          await navigator.clipboard.writeText(email);
          dom.copyEmailBtn.textContent = 'Copié ✓';
          setTimeout(() => {
            dom.copyEmailBtn.textContent = 'Copier';
          }, 2000);
        } catch (_) {
          dom.copyEmailBtn.textContent = email;
        }
      });
    }

    if (dom.contactForm) {
      dom.contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = dom.contactForm.name.value.trim();
        const email = dom.contactForm.email.value.trim();
        const subject = dom.contactForm.subject.value;
        const message = dom.contactForm.message.value.trim();
        const submitBtn = dom.contactForm.querySelector('button[type="submit"]');

        if (!name || !email || !message) {
          dom.formFeedback.textContent = 'Merci de renseigner votre nom, e-mail et message.';
          return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          dom.formFeedback.textContent = 'Adresse e-mail invalide.';
          return;
        }

        // Préfixe fixe dans l'objet pour filtrage automatique dans Outlook / Infomaniak
        const subjectTagMap = {
          'Question sur un produit': '[PRODUIT]',
          'Support ou bug': '[SUPPORT]',
          Collaboration: '[COLLABORATION]',
          Autre: '[CONTACT]'
        };
        const tag = subjectTagMap[subject] || '[CONTACT]';
        const formattedSubject = `${tag} ${subject} — ${name}`;

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Envoi...';
        }
        dom.formFeedback.textContent = 'Envoi en cours...';

        try {
          const response = await fetch('https://formsubmit.co/ajax/contact@douglassestudio.com', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify({
              _subject: formattedSubject,
              _replyto: email,
              _template: 'table',
              _captcha: 'false',
              Catégorie: subject,
              Nom: name,
              Email: email,
              Message: message
            })
          });

          if (!response.ok) {
            throw new Error('HTTP ' + response.status);
          }

          dom.formFeedback.textContent = 'Message envoyé ✓ Merci, nous vous répondrons rapidement.';
          dom.contactForm.reset();
        } catch (_) {
          dom.formFeedback.textContent =
            'Envoi impossible pour le moment. Vous pouvez écrire directement à contact@douglassestudio.com.';
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Envoyer';
          }
        }
      });
    }
  }

  function init() {
    if (dom.currentYear) dom.currentYear.textContent = String(new Date().getFullYear());
    initTheme();
    renderProjects();
    bindEvents();
    initScrollSpy();
  }

  init();
})();
