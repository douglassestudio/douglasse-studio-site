(() => {
  'use strict';

  const projects = Array.isArray(window.DOUGLASSE_PROJECTS) ? window.DOUGLASSE_PROJECTS : [];
  const root = document.getElementById('product-page-root');
  const themeToggle = document.getElementById('theme-toggle');
  const sideDots = document.querySelectorAll('#side-dots .side-dot');

  // --------------------------------------------------------------------------
  // Thème synchronisé avec les réglages du navigateur
  // --------------------------------------------------------------------------
  const themeMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeToggle) {
      const label = isDark ? 'Passer en thème clair' : 'Passer en thème sombre';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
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

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try {
          localStorage.setItem('douglasse-theme', next);
        } catch (_) {}
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // --------------------------------------------------------------------------
  // Icônes des stores (avec couleurs officielles Play Store / Chrome / Web)
  // --------------------------------------------------------------------------
  function getStoreIcon(store) {
    switch (store) {
      case 'ios':
        return `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.36 12.7c-.02-2.08 1.7-3.08 1.78-3.13-.97-1.42-2.48-1.61-3.01-1.63-1.28-.13-2.5.75-3.15.75-.66 0-1.66-.73-2.73-.71-1.41.02-2.71.82-3.43 2.08-1.46 2.53-.37 6.28 1.05 8.33.7 1 1.53 2.13 2.62 2.09 1.05-.04 1.45-.68 2.72-.68 1.27 0 1.63.68 2.74.66 1.13-.02 1.85-1.02 2.54-2.03.8-1.17 1.13-2.3 1.15-2.36-.03-.01-2.25-.86-2.28-3.37ZM14.3 6.53c.58-.7.97-1.68.86-2.65-.83.03-1.84.55-2.44 1.25-.53.61-1 1.61-.87 2.56.93.07 1.88-.47 2.45-1.16Z"/></svg>`;
      case 'android':
        return `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3.6 2.9C3.2 3.3 3 3.9 3 4.7v14.6c0 .8.2 1.4.6 1.8l.1.1 8.2-8.2v-.2L3.7 2.8l-.1.1Z" fill="#4285F4"/>
            <path d="M14.6 15.7 11.9 13v-.2l2.7-2.7.1.1 3.2 1.8c.9.5.9 1.4 0 1.9l-3.2 1.8h-.1Z" fill="#FBBC04"/>
            <path d="M14.7 15.6 11.9 12.8 3.6 21.1c.3.3.8.4 1.5 0l9.6-5.5Z" fill="#EA4335"/>
            <path d="M14.7 10.2 5.1 4.7c-.7-.4-1.2-.3-1.5 0l8.3 8.3 2.8-2.8Z" fill="#34A853"/>
          </svg>
        `;
      case 'chrome':
        return `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3a9 9 0 0 1 7.8 4.5H12a4.5 4.5 0 0 0-3.9 2.25L5.2 4.7A9 9 0 0 1 12 3Z" fill="#EA4335"/>
            <path d="M4.2 7.5A9 9 0 0 0 11.5 21l3.9-6.75A4.5 4.5 0 0 1 8.1 14.25L4.2 7.5Z" fill="#34A853"/>
            <path d="M19.8 7.5H12a4.5 4.5 0 0 1 3.9 6.75L11.5 21A9 9 0 0 0 19.8 7.5Z" fill="#FBBC04"/>
            <circle cx="12" cy="12" r="3.6" fill="#4285F4" stroke="#FFFFFF" stroke-width="1.2"/>
          </svg>
        `;
      default:
        return `
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#0A84FF" stroke-width="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="9"/>
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
          </svg>
        `;
    }
  }

  // --------------------------------------------------------------------------
  // Écrans de démonstration dans le carrousel (avec fallback auto si image absente)
  // --------------------------------------------------------------------------
  function getFallbackScreenSVG(shot, project) {
    if (project.deviceType === 'phone') {
      return `
        <svg viewBox="0 0 270 570" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(shot.title)}">
          <rect width="270" height="570" fill="var(--bg)"/>
          <text x="24" y="68" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="0.08em">${escapeHtml(project.name.toUpperCase())}</text>
          <text x="24" y="102" fill="var(--ink)" font-family="Inter, sans-serif" font-size="22" font-weight="600">${escapeHtml(shot.title)}</text>
          <rect x="24" y="128" width="222" height="148" rx="14" fill="var(--bg-elevated)" stroke="var(--border-strong)"/>
          <rect x="40" y="150" width="64" height="64" rx="12" fill="var(--ink)"/>
          <text x="72" y="190" text-anchor="middle" fill="var(--bg)" font-family="Inter, sans-serif" font-size="20" font-weight="600">${project.id === 'critik' ? '9.2' : 'Aa'}</text>
          <rect x="118" y="156" width="110" height="10" rx="4" fill="var(--ink)"/>
          <rect x="118" y="176" width="84" height="8" rx="4" fill="var(--ink-muted)" opacity="0.5"/>
          <rect x="118" y="194" width="96" height="8" rx="4" fill="var(--ink-muted)" opacity="0.35"/>
          <rect x="40" y="236" width="188" height="8" rx="4" fill="var(--bg-muted)"/>
          <rect x="40" y="252" width="134" height="8" rx="4" fill="var(--bg-muted)"/>

          <rect x="24" y="296" width="222" height="88" rx="14" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <rect x="40" y="318" width="130" height="9" rx="4" fill="var(--ink-secondary)"/>
          <rect x="40" y="338" width="186" height="7" rx="3" fill="var(--bg-muted)"/>
          <rect x="40" y="354" width="152" height="7" rx="3" fill="var(--bg-muted)"/>

          <rect x="24" y="402" width="222" height="88" rx="14" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <rect x="40" y="424" width="108" height="9" rx="4" fill="var(--ink-secondary)"/>
          <rect x="40" y="444" width="180" height="7" rx="3" fill="var(--bg-muted)"/>
          <rect x="40" y="460" width="128" height="7" rx="3" fill="var(--bg-muted)"/>

          <rect x="85" y="544" width="100" height="5" rx="3" fill="var(--ink)" opacity="0.25"/>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 460 270" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(shot.title)}">
        <rect width="460" height="270" fill="var(--bg)"/>
        <rect x="24" y="24" width="412" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
        <text x="44" y="56" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace" font-size="10">${escapeHtml(project.name.toUpperCase())} · CHROME</text>
        <text x="44" y="88" fill="var(--ink)" font-family="Inter, sans-serif" font-size="20" font-weight="600">${escapeHtml(shot.title)}</text>
        <rect x="44" y="108" width="372" height="56" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-dasharray="4 4"/>
        <rect x="60" y="132" width="180" height="8" rx="4" fill="var(--ink-muted)" opacity="0.5"/>
        <rect x="44" y="182" width="260" height="10" rx="4" fill="var(--ink)"/>
        <rect x="44" y="202" width="330" height="8" rx="4" fill="var(--bg-muted)"/>
        <rect x="44" y="218" width="240" height="8" rx="4" fill="var(--bg-muted)"/>
      </svg>
    `;
  }

  window.handleScreenImageError = function handleScreenImageError(imgEl, projectId, shotIndex) {
    const base = imgEl.dataset.base || '';
    const exts = ['png', 'webp', 'jpg', 'jpeg'];
    const step = Number(imgEl.dataset.extStep || '0') + 1;

    if (base && step < exts.length) {
      imgEl.dataset.extStep = String(step);
      imgEl.src = `${base}.${exts[step]}`;
      return;
    }

    const project = projects.find((p) => p.id === projectId);
    const shot = project && project.screenshots ? project.screenshots[shotIndex] : null;
    const parent = imgEl.parentElement;
    if (parent && project && shot) {
      parent.innerHTML = getFallbackScreenSVG(shot, project);
    }
  };

  function renderScreenVisual(shot, project, shotIndex) {
    if (shot.image) {
      const base = shot.image.replace(/\.(png|webp|jpe?g)$/i, '');
      return `<img src="${escapeHtml(shot.image)}" data-base="${escapeHtml(base)}" data-ext-step="0" alt="${escapeHtml(shot.title)}" onerror="window.handleScreenImageError(this, '${escapeHtml(project.id)}', ${shotIndex})" />`;
    }
    return getFallbackScreenSVG(shot, project);
  }

  function renderVideoSection(project) {
    if (project.videoUrl) {
      if (project.videoUrl.includes('youtube.com') || project.videoUrl.includes('youtu.be') || project.videoUrl.includes('vimeo.com')) {
        return `<iframe src="${escapeHtml(project.videoUrl)}" title="Vidéo de présentation ${escapeHtml(project.name)}" allowfullscreen></iframe>`;
      }
      return `<video autoplay muted loop controls playsinline preload="metadata" src="${escapeHtml(project.videoUrl)}"></video>`;
    }

    return `
      <div class="video-placeholder">
        <div class="play-circle" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M6.5 4.5L15.5 10L6.5 15.5V4.5Z"/>
          </svg>
        </div>
        <strong>Vidéo de présentation — ${escapeHtml(project.name)}</strong>
        <span>Aperçu vidéo bientôt disponible.</span>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Rendu de la page produit
  // --------------------------------------------------------------------------
  function renderPage() {
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const project = projects.find((p) => p.id === id) || projects[0];

    if (!project) {
      root.innerHTML = `<div class="container"><p>Produit introuvable.</p></div>`;
      return;
    }

    document.title = `${project.name} — Douglasse Studio`;

    // Mise à jour dynamique des métadonnées SEO pour chaque produit
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', `${project.name} par Douglasse Studio : ${project.shortDesc}`);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', `${project.name} — Douglasse Studio`);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', project.shortDesc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://douglassestudio.com/produit.html?id=${encodeURIComponent(project.id)}`;

    const downloadsHtml = (project.downloads || [])
      .map((dl) => {
        if (!dl.url) {
          return `
            <span class="store-btn is-disabled" aria-disabled="true" title="Lien bientôt disponible">
              ${getStoreIcon(dl.store)}
              <span class="store-btn-text">
                <span class="store-sub">Bientôt disponible</span>
                <span class="store-name">${escapeHtml(dl.label)}</span>
              </span>
            </span>
          `;
        }
        return `
          <a href="${escapeHtml(dl.url)}" target="_blank" rel="noopener noreferrer" class="store-btn">
            ${getStoreIcon(dl.store)}
            <span class="store-btn-text">
              <span class="store-sub">${escapeHtml(dl.sublabel)}</span>
              <span class="store-name">${escapeHtml(dl.label)}</span>
            </span>
          </a>
        `;
      })
      .join('');

    const otherProjects = projects.filter((p) => p.id !== project.id);

    const year = new Date().getFullYear();

    root.innerHTML = `
      <!-- Écran 1 : En-tête produit + Présentation & Vidéo -->
      <section class="snap-section" id="produit-presentation" aria-label="Présentation du produit">
        <div class="container snap-content">
          <div class="product-hero">
            <div class="product-hero-main">
              <div class="app-squircle app-squircle-lg">
                ${window.renderAppIcon(project)}
              </div>
              <div>
                <h1 class="product-title">${escapeHtml(project.name)}</h1>
                <p class="product-subtitle">${escapeHtml(project.shortDesc)}</p>
                <div class="app-meta" style="margin-top: 0.5rem;">
                  <span class="status-dot" aria-hidden="true"></span>
                  <span>${escapeHtml(project.categoryLabel)} · ${escapeHtml(project.platforms.join(' · '))}</span>
                </div>
              </div>
            </div>

            <div class="store-buttons" aria-label="Téléchargement">
              ${downloadsHtml}
            </div>
          </div>

          <div class="product-split product-split-compact">
            <div class="product-split-text">
              <span class="showcase-block-title" style="margin-bottom: 0;">Présentation</span>
              <h2>À propos de ${escapeHtml(project.name)}</h2>
              <p>${escapeHtml(project.description)}</p>
            </div>

            <div>
              <h2 class="showcase-block-title">Vidéo de présentation</h2>
              <div class="video-stage">
                ${renderVideoSection(project)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Écran 2 : Carrousel simulateur à gauche + Fonctionnalités à droite -->
      <section class="snap-section section-divider" id="produit-apercus" aria-label="Aperçus et fonctionnalités">
        <div class="container">
          <div class="product-split product-split-compact">
            <div>
              <h2 class="showcase-block-title">${project.deviceType === 'phone' ? 'Aperçus sur mobile' : 'Aperçus sur ordinateur'}</h2>
              <div class="carousel-stage" id="carousel-stage">
                <div class="carousel-viewport">
                  <button type="button" class="carousel-arrow" id="carousel-prev" aria-label="Écran précédent">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </button>

                  ${
                    project.deviceType === 'phone'
                      ? `<div class="phone-frame"><div class="phone-notch" aria-hidden="true"></div><div class="phone-screen"><div class="carousel-track" id="carousel-track"></div></div></div>`
                      : `<div class="macbook-mockup">
                           <div class="macbook-lid">
                             <div class="macbook-camera" aria-hidden="true"></div>
                             <div class="macbook-browser-bar" aria-hidden="true"><span></span><span></span><span></span></div>
                             <div class="macbook-screen"><div class="carousel-track" id="carousel-track"></div></div>
                           </div>
                           <div class="macbook-base" aria-hidden="true"></div>
                         </div>`
                  }

                  <button type="button" class="carousel-arrow" id="carousel-next" aria-label="Écran suivant">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </button>
                </div>

                <div class="carousel-caption" id="carousel-caption"></div>
                <div class="carousel-dots" id="carousel-dots" role="tablist" aria-label="Choisir un écran"></div>
              </div>
            </div>

            <div class="product-split-text">
              <span class="showcase-block-title" style="margin-bottom: 0;">Fonctionnalités</span>
              <h2>${escapeHtml(project.featuresTitle || 'Fonctionnalités clés')}</h2>
              <ul class="product-features">
                ${project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- Écran 3 : Documents légaux + Autres produits + Footer intégré -->
      <div class="snap-section snap-section-last section-divider" id="produit-details">
        <div class="snap-last-main">
          <div class="container snap-content">
            <section class="product-legal-bar" aria-label="Documents légaux">
              <span class="showcase-block-title" style="margin-bottom: 0;">Documents légaux — ${escapeHtml(project.name)}</span>
              <div class="product-legal-links">
                <a href="legal.html?doc=mentions&product=${encodeURIComponent(project.id)}">Mentions légales ↗</a>
                ${project.id === 'critik' ? `<a href="legal.html?doc=cgu&product=${encodeURIComponent(project.id)}">CGU ↗</a>` : ''}
                ${project.id === 'hapax' ? `<a href="legal.html?doc=cgu&product=${encodeURIComponent(project.id)}">CGU / CGV ↗</a>` : ''}
                <a href="legal.html?doc=confidentialite&product=${encodeURIComponent(project.id)}">Politique de confidentialité ↗</a>
              </div>
            </section>

            <section class="other-products-compact" aria-label="Autres produits du studio">
              <h2 class="showcase-block-title">Autres produits du studio</h2>
              <div class="apps-grid">
                ${otherProjects
                  .map(
                    (other) => `
                      <a class="app-item" href="produit.html?id=${encodeURIComponent(other.id)}">
                        <div class="app-squircle">${window.renderAppIcon(other)}</div>
                        <div class="app-info">
                          <div class="app-name-row">
                            <h3>${escapeHtml(other.name)}</h3>
                            <svg class="app-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                              <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                          </div>
                          <p class="app-desc">${escapeHtml(other.shortDesc)}</p>
                          <div class="app-meta">
                            <span class="status-dot" aria-hidden="true"></span>
                            <span>${escapeHtml(other.platforms.join(' · '))}</span>
                          </div>
                        </div>
                      </a>
                    `
                  )
                  .join('')}
              </div>
            </section>
          </div>
        </div>

        <footer class="site-footer">
          <div class="container footer-simple">
            <span>© ${year} Douglasse Studio — Yannis Le Chevere</span>
            <div class="footer-simple-links">
              <a href="index.html#produits">Tous les produits</a>
              <a href="index.html#contact">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    `;

    initCarousel(project);
  }

  function initCarousel(project) {
    const shots = project.screenshots || [];
    if (!shots.length) return;

    let currentIndex = 0;
    let autoTimer = null;
    const stageEl = document.getElementById('carousel-stage');
    const trackEl = document.getElementById('carousel-track');
    const captionEl = document.getElementById('carousel-caption');
    const dotsEl = document.getElementById('carousel-dots');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');

    // Construire toutes les slides une seule fois pour un glissement fluide
    if (trackEl) {
      trackEl.innerHTML = shots
        .map((shot, i) => `<div class="carousel-slide">${renderScreenVisual(shot, project, i)}</div>`)
        .join('');
    }

    if (dotsEl) {
      dotsEl.innerHTML = shots
        .map(
          (s, i) =>
            `<button type="button" class="${i === 0 ? 'is-active' : ''}" aria-label="${escapeHtml(s.title)}" data-slide="${i}"></button>`
        )
        .join('');

      dotsEl.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          updateSlide(Number(btn.dataset.slide));
          restartAutoPlay();
        });
      });
    }

    function updateSlide(index) {
      currentIndex = (index + shots.length) % shots.length;
      const shot = shots[currentIndex];

      if (trackEl) {
        trackEl.style.transform = `translateX(-${currentIndex * 100}%)`;
      }
      if (captionEl) {
        captionEl.innerHTML = `<strong>${escapeHtml(shot.title)}</strong>`;
      }
      if (dotsEl) {
        dotsEl.querySelectorAll('button').forEach((btn, i) => {
          btn.classList.toggle('is-active', i === currentIndex);
        });
      }
    }

    function startAutoPlay() {
      if (shots.length <= 1) return;
      stopAutoPlay();
      autoTimer = setInterval(() => {
        updateSlide(currentIndex + 1);
      }, 3000);
    }

    function stopAutoPlay() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function restartAutoPlay() {
      stopAutoPlay();
      startAutoPlay();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        updateSlide(currentIndex - 1);
        restartAutoPlay();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        updateSlide(currentIndex + 1);
        restartAutoPlay();
      });
    }

    if (stageEl) {
      stageEl.addEventListener('mouseenter', stopAutoPlay);
      stageEl.addEventListener('mouseleave', startAutoPlay);

      // Swipe tactile sur mobile / tablette
      let touchStartX = 0;
      stageEl.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
          stopAutoPlay();
        },
        { passive: true }
      );
      stageEl.addEventListener(
        'touchend',
        (e) => {
          const deltaX = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(deltaX) > 40) {
            updateSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
          }
          startAutoPlay();
        },
        { passive: true }
      );
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        updateSlide(currentIndex - 1);
        restartAutoPlay();
      }
      if (e.key === 'ArrowRight') {
        updateSlide(currentIndex + 1);
        restartAutoPlay();
      }
    });

    updateSlide(0);
    startAutoPlay();
  }

  function initSideDots() {
    if (!sideDots.length) return;
    const sections = Array.from(sideDots)
      .map((dot) => document.getElementById(dot.dataset.section))
      .filter(Boolean);

    if (!sections.length) return;

    function updateDots() {
      const scrollY = window.scrollY;
      const docBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      let activeId = sections[0].id;

      if (docBottom >= docHeight - 60) {
        activeId = sections[sections.length - 1].id;
      } else {
        const pivot = scrollY + window.innerHeight * 0.35;
        for (const sec of sections) {
          if (sec.offsetTop <= pivot) activeId = sec.id;
        }
      }

      sideDots.forEach((dot) => {
        dot.classList.toggle('is-active', dot.dataset.section === activeId);
      });
    }

    window.addEventListener('scroll', updateDots, { passive: true });
    updateDots();
  }

  initTheme();
  renderPage();
  initSideDots();
})();
