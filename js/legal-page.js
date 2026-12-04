(() => {
  'use strict';

  const projects = Array.isArray(window.DOUGLASSE_PROJECTS) ? window.DOUGLASSE_PROJECTS : [];
  const root = document.getElementById('legal-page-root');
  const backLink = document.getElementById('legal-back-link');
  const backLabel = document.getElementById('legal-back-label');
  const themeToggle = document.getElementById('theme-toggle');
  const currentYear = document.getElementById('current-year');

  // Thème synchronisé avec le navigateur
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
    } catch (_) { }

    applyTheme(saved || (themeMedia && themeMedia.matches ? 'dark' : 'light'));

    if (themeMedia && typeof themeMedia.addEventListener === 'function') {
      themeMedia.addEventListener('change', (e) => {
        let hasManual = false;
        try {
          hasManual = Boolean(localStorage.getItem('douglasse-theme'));
        } catch (_) { }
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
        } catch (_) { }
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

  function getDocContent(docKey, productName) {
    const scope = productName
      ? `l’application / extension ${productName}`
      : 'le site vitrine et les produits Douglasse Studio';

    if (docKey === 'confidentialite') {
      return {
        title: 'Politique de confidentialité',
        sections: [
          {
            h: '1. Responsable du traitement',
            p: 'Le responsable du traitement des données personnelles est Yannis Le Chevere, Entrepreneur Individuel exerçant sous le nom commercial Douglasse Studio, joignable à l’adresse contact@douglassestudio.com.'
          },
          {
            h: '2. Données collectées et finalités',
            p: `Douglasse Studio applique un principe strict de minimisation des données pour ${scope}. Sur le site vitrine, aucune donnée personnelle n’est enregistrée en base de données : le formulaire de contact prépare simplement un e-mail depuis votre messagerie afin de répondre à votre demande. Dans nos applications et extensions, seules les données strictement nécessaires au fonctionnement demandé sont traitées.`
          },
          {
            h: '3. Base légale',
            p: 'Les traitements effectués reposent sur votre consentement (lorsque vous nous contactez volontairement ou activez une fonctionnalité) et sur l’intérêt légitime d’assurer le bon fonctionnement technique et la sécurité des services (article 6 du RGPD).'
          },
          {
            h: '4. Durée de conservation et destinataires',
            p: 'Les échanges reçus par e-mail sont conservés uniquement le temps nécessaire au traitement de votre demande (et au maximum 3 ans après le dernier contact). Aucune donnée personnelle n’est vendue, louée ou cédée à des tiers à des fins publicitaires.'
          },
          {
            h: '5. Cookies et stockage local',
            p: 'Ce site n’utilise aucun cookie publicitaire ni traceur d’analyse tiers. Seul un paramètre technique local (localStorage) est utilisé dans votre navigateur pour mémoriser votre préférence d’affichage (thème clair ou sombre).'
          },
          {
            h: '6. Vos droits (RGPD)',
            p: 'Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données. Pour exercer ces droits, écrivez à contact@douglassestudio.com. Vous disposez également du droit d’introduire une réclamation auprès de la CNIL (www.cnil.fr).'
          }
        ]
      };
    }

    return {
      title: 'Mentions légales',
      sections: [
        {
          h: '1. Éditeur du site',
          p: 'Le présent site est édité par Yannis Le Chevere, Entrepreneur Individuel (auto-entreprise) exerçant sous le nom commercial Douglasse Studio. Directeur de la publication : Yannis Le Chevere.'
        },
        {
          h: '2. Coordonnées et immatriculation',
          p: 'Numéro SIRET : 132 848 318 00011. E-mail de contact : contact@douglassestudio.com.'
        },
        {
          h: '3. Hébergement',
          p: 'Hébergeur : GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis (https://pages.github.com).'
        },
        {
          h: '4. Propriété intellectuelle',
          p: 'L’ensemble des éléments présents sur ce site (textes, visuels, logos, interfaces) ainsi que les applications et extensions éditées par le studio (Critik, Hapax, Block AI, Wisp) sont la propriété exclusive de Douglasse Studio. Toute reproduction ou représentation sans autorisation préalable est interdite.'
        },
        {
          h: '5. Responsabilité',
          p: 'Douglasse Studio s’efforce de fournir des informations exactes et à jour sur ce site. Toutefois, la responsabilité de l’éditeur ne saurait être engagée en cas d’indisponibilité temporaire ou d’erreur matérielle.'
        }
      ]
    };
  }

  function render() {
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const rawDoc = params.get('doc') || 'mentions';
    const docKey = rawDoc === 'confidentialite' ? 'confidentialite' : 'mentions';
    const productId = params.get('product') || '';
    const product = projects.find((p) => p.id === productId);

    if (product && backLink && backLabel) {
      backLink.href = `produit.html?id=${encodeURIComponent(product.id)}`;
      backLabel.textContent = product.name;
    }

    const tabs = [
      { key: 'mentions', label: 'Mentions légales' },
      { key: 'confidentialite', label: 'Politique de confidentialité' }
    ];

    const productParam = product ? `&product=${encodeURIComponent(product.id)}` : '';
    const content = getDocContent(docKey, product ? product.name : '');
    const updatedDate = '4 décembre 2026';

    // Optionnel : renseignez ici vos fichiers PDF si vous les placez dans assets/legal/
    const pdfLinks = {
      mentions: '',
      confidentialite: ''
    };
    const pdfHref = pdfLinks[docKey] || '';

    document.title = `${content.title}${product ? ' — ' + product.name : ''} — Douglasse Studio`;

    const downloadControl = pdfHref
      ? `<a href="${escapeHtml(pdfHref)}" download class="btn btn-secondary btn-sm no-print">
           <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
             <path d="M8 2.5V10.5M8 10.5L4.75 7.25M8 10.5L11.25 7.25M2.5 13.5H13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
           </svg>
           Télécharger en PDF
         </a>`
      : `<button type="button" class="btn btn-secondary btn-sm no-print" id="download-pdf-btn">
           <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
             <path d="M8 2.5V10.5M8 10.5L4.75 7.25M8 10.5L11.25 7.25M2.5 13.5H13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
           </svg>
           Télécharger en PDF
         </button>`;

    root.innerHTML = `
      <nav class="legal-tabs" aria-label="Documents légaux">
        ${tabs
        .map(
          (t) =>
            `<a href="legal.html?doc=${t.key}${productParam}" class="${t.key === docKey ? 'is-active' : ''}">${t.label}</a>`
        )
        .join('')}
      </nav>

      <article class="legal-article">
        <span class="legal-meta">${product ? escapeHtml(product.name.toUpperCase()) + ' · ' : ''}DOUGLASSE STUDIO</span>
        <h1>${escapeHtml(content.title)}</h1>

        <div class="legal-doc-bar">
          <span class="legal-date">Mis à jour le ${updatedDate}</span>
          ${downloadControl}
        </div>

        ${content.sections
        .map((s) => `<section><h2>${escapeHtml(s.h)}</h2><p>${escapeHtml(s.p)}</p></section>`)
        .join('')}
      </article>
    `;

    const pdfBtn = document.getElementById('download-pdf-btn');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', () => {
        window.print();
      });
    }
  }

  if (currentYear) currentYear.textContent = String(new Date().getFullYear());
  initTheme();
  render();
})();
