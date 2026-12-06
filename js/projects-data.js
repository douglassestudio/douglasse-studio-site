/**
 * Catalogue des produits Douglasse Studio.
 *
 * Personnalisation rapide :
 * - iconImage : chemin vers une icône PNG/SVG (ex: 'assets/icons/critik.png'). Si vide, une icône squircle SVG est affichée.
 * - videoUrl  : chemin vers une vidéo MP4 (ex: 'assets/videos/critik.mp4') ou lien YouTube/Vimeo embed.
 * - screenshots : tableau d'écrans (chacun peut avoir `image: 'assets/screens/...'` pour afficher vos vraies captures).
 * - downloads : boutons de téléchargement (iOS, Android, Chrome, Web).
 */
window.DOUGLASSE_PROJECTS = [
  {
    id: 'critik',
    name: 'Critik',
    shortDesc: 'Notez vos jeux vidéo, rédigez vos avis et suivez votre ludothèque.',
    description:
      'Critik est une application conçue pour les joueurs qui veulent noter leurs jeux vidéo et garder une trace claire de leurs parties. Pas de fil d’actualité bruyant : une fiche nette par jeu, votre note, votre critique et votre historique.',
    category: 'application',
    categoryLabel: 'Application',
    deviceType: 'phone',
    platforms: ['iOS', 'Android', 'Web'],
    platformKeys: ['mobile', 'web'],
    status: 'Disponible',
    year: 2026,
    version: '1.0',
    dateOrder: 4,
    iconImage: 'assets/icon_produit/icon_critik.png',
    videoUrl: 'assets/videos/critik_video.mp4',
    tags: ['Jeux vidéo', 'Notation', 'Critique', 'Ludothèque'],
    featuresTitle: 'Pensé pour les joueurs',
    features: [
      'Notation précise et rédaction de critiques personnelles',
      'Suivi de ludothèque : en cours, terminé, à faire',
      'Statistiques et historique de vos jeux terminés',
      'Synchronisation entre iOS, Android et Web'
    ],
    downloads: [
      {
        store: 'ios',
        label: 'App Store',
        sublabel: 'Télécharger sur',
        url: 'https://apps.apple.com/app/critik/id6841630943'
      },
      { store: 'android', label: 'Google Play', sublabel: 'Disponible sur', url: '' },
      { store: 'web', label: 'Version Web', sublabel: 'Ouvrir dans le navigateur', url: '' }
    ],
    screenshots: [
      {
        title: 'Accueil & Tendances',
        caption: 'Nouveautés, Top 10 du moment et chefs-d’œuvre.',
        image: 'assets/screens/critik_1.png',
        screenType: 'critik-1'
      },
      {
        title: 'Ma Collection',
        caption: 'Classez vos jeux joués, possédés, à jouer et favoris.',
        image: 'assets/screens/critik_2.png',
        screenType: 'critik-2'
      },
      {
        title: 'Recherche & Catalogue',
        caption: 'Filtrez par genre, console ou recherchez un membre.',
        image: 'assets/screens/critik_3.png',
        screenType: 'critik-3'
      },
      {
        title: 'Planning & Sorties',
        caption: 'Recommandations personnalisées et calendrier des sorties.',
        image: 'assets/screens/critik_4.png',
        screenType: 'critik-4'
      },
      {
        title: 'Profil & Statistiques',
        caption: 'Vos compteurs, critiques et sélection de jeux préférés.',
        image: 'assets/screens/critik_5.png',
        screenType: 'critik-5'
      }
    ]
  },
  {
    id: 'hapax',
    name: 'Hapax',
    shortDesc: 'Enrichissez votre vocabulaire français avec des mots justes et précis.',
    description:
      'En linguistique, un hapax est un mot qui n’apparaît qu’une seule fois dans un corpus. Hapax vous fait découvrir chaque jour des mots français rares ou oubliés, avec leur définition, leur origine et des exemples concrets.',
    category: 'application',
    categoryLabel: 'Application',
    deviceType: 'phone',
    platforms: ['iOS', 'Android'],
    platformKeys: ['mobile'],
    status: 'Disponible',
    year: 2026,
    version: '1.0.2',
    dateOrder: 3,
    iconImage: 'assets/icon_produit/icon_hapax.png',
    videoUrl: 'assets/videos/hapax_video.mp4',
    tags: ['Français', 'Vocabulaire', 'Culture', 'Langue'],
    featuresTitle: 'Un mot juste chaque jour',
    features: [
      'Un mot français choisi chaque jour avec sa définition exacte',
      'Étymologie, registre de langue et exemples en contexte',
      'Carnet personnel pour sauvegarder et réviser vos mots favoris',
      'Lecture calme sans publicité ni notifications intrusives'
    ],
    downloads: [
      {
        store: 'ios',
        label: 'App Store',
        sublabel: 'Télécharger sur',
        url: 'https://apps.apple.com/app/hapax/id6835464688'
      },
      { store: 'android', label: 'Google Play', sublabel: 'Disponible sur', url: '' }
    ],
    screenshots: [
      {
        title: 'Parcours d’apprentissage',
        caption: 'Progressez étape par étape à travers chaque courant.',
        image: 'assets/screens/hapax_1.png',
        screenType: 'hapax-1'
      },
      {
        title: 'Classement Top 100',
        caption: 'Mesurez votre régularité et gagnez des points XP.',
        image: 'assets/screens/hapax_2.png',
        screenType: 'hapax-2'
      },
      {
        title: 'Mon Carnet de mots',
        caption: 'Retrouvez vos définitions et entraînez-vous à votre rythme.',
        image: 'assets/screens/hapax_3.png',
        screenType: 'hapax-3'
      },
      {
        title: 'Boutique & Premium',
        caption: 'Débloquez le carnet en illimité et sécurisez votre série.',
        image: 'assets/screens/hapax_4.png',
        screenType: 'hapax-4'
      },
      {
        title: 'Paramètres & Rappels',
        caption: 'Personnalisez vos notifications, sons et retours haptiques.',
        image: 'assets/screens/hapax_5.png',
        screenType: 'hapax-5'
      }
    ]
  },
  {
    id: 'block-ai',
    name: 'Block AI',
    shortDesc: 'Supprime les aperçus IA, le mode IA, filtre les sites d’IA et bloque l’IA intrusive sur le web et Google Workspace.',
    description:
      'Block AI vous redonne le contrôle de votre navigation en masquant les éléments d’intelligence artificielle intrusive dans les moteurs de recherche, sur le web et dans Google Workspace. Chaque filtre se règle indépendamment en un clic, avec un fonctionnement 100 % local et sans aucune collecte de données.',
    category: 'extension',
    categoryLabel: 'Extension Chrome',
    deviceType: 'browser',
    platforms: ['Chrome', 'Chromium'],
    platformKeys: ['chrome'],
    status: 'Disponible',
    year: 2026,
    version: '1.4.1',
    dateOrder: 2,
    iconImage: 'assets/icon_produit/icon_block_ai.png',
    videoUrl: '',
    tags: ['Chrome', 'Google Workspace', 'AI Overview', 'Vie privée'],
    featuresTitle: 'Reprenez le contrôle de votre navigation',
    features: [
      'Supprime les aperçus IA (Google AI Overview, Bing Copilot) et le mode IA',
      'Masque ou bloque les sites d’IA (ChatGPT, Claude, Perplexity…) et vos sites personnalisés',
      'Cache les boutons « Aide-moi à écrire » et le panneau Gemini dans Google Docs, Sheets et Gmail',
      'Masque les boutons IA sur le web avec réglage fin interrupteur par interrupteur',
      'Respect absolu de la vie privée : exécution 100 % locale sans collecte de données personnelles'
    ],
    downloads: [
      {
        store: 'chrome',
        label: 'Chrome Web Store',
        sublabel: 'Ajouter à Chrome',
        url: 'https://chromewebstore.google.com/detail/block-ai/egfhafggkoknnhabijinmnkifpmaihmc?hl=fr'
      }
    ],
    screenshots: [
      {
        title: 'Filtrage automatique',
        caption: 'Les encarts IA disparaissent dès le chargement de la page.',
        image: 'assets/screens/block_ai_1.png',
        screenType: 'blockai-1'
      },
      {
        title: 'Contrôle en un clic',
        caption: 'Activez ou suspendez le filtre site par site.',
        image: 'assets/screens/block_ai_2.png',
        screenType: 'blockai-2'
      }
    ]
  },
  {
    id: 'wisp',
    name: 'Wisp',
    shortDesc: 'Capturez n’importe quelle zone d’une page web en une carte flottante qui vous suit d’onglet en onglet.',
    description:
      'Wisp est un pense-bête visuel ultra-léger (25 Ko) qui découpe n’importe quelle zone d’une page web en une carte de référence flottante qui vous suit à travers vos onglets et fenêtres. Fini les allers-retours incessants entre onglets ou les fenêtres partagées : comparez des produits, croisez du code avec une documentation ou gardez des repères visuels devant vous.',
    category: 'extension',
    categoryLabel: 'Extension Chrome',
    deviceType: 'browser',
    platforms: ['Chrome', 'Chromium'],
    platformKeys: ['chrome'],
    status: 'Disponible',
    year: 2026,
    version: '1.0.0',
    dateOrder: 1,
    iconImage: 'assets/icon_produit/icon_wisp.png',
    videoUrl: '',
    tags: ['Capture', 'Carte flottante', 'Productivité', 'Chrome'],
    featuresTitle: 'Capturer, épingler, masquer en un geste',
    features: [
      'Capture instantanée de n’importe quelle zone d’une page web (ou raccourci clavier)',
      'Carte de référence flottante qui vous suit à travers tous vos onglets et fenêtres',
      'Historique des captures avec affichage ou masquage en un clic',
      'Idéal pour comparer des tableaux, vérifier un design ou croiser code et documentation',
      'Ultra-léger (25 Ko) et respectueux de la vie privée : aucune donnée collectée'
    ],
    downloads: [
      {
        store: 'chrome',
        label: 'Chrome Web Store',
        sublabel: 'Ajouter à Chrome',
        url: 'https://chromewebstore.google.com/detail/wisp/kiecfkgemomkgnffnkodgdahnfejahem?hl=fr'
      }
    ],
    screenshots: [
      {
        title: 'Sélection de zone',
        caption: 'Cadrez la partie de l’onglet que vous voulez garder visible.',
        image: 'assets/screens/wisp_1.png',
        screenType: 'wisp-1'
      },
      {
        title: 'Fenêtre détachée',
        caption: 'Placez votre capture sur un autre écran ou à côté de votre travail.',
        image: 'assets/screens/wisp_2.png',
        screenType: 'wisp-2'
      }
    ]
  }
];

/**
 * Retourne le HTML de l'icône squircle d'un produit.
 * Si `project.iconImage` est renseigné, affiche l'image ; sinon affiche une icône SVG sur mesure.
 */
window.getFallbackAppIconSVG = function getFallbackAppIconSVG(projectId) {
  switch (projectId) {
    case 'critik':
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="120" height="120" fill="#171716"/>
          <path d="M84 42.5C78.5 34.5 69.5 29.5 59 29.5C41.8 29.5 28 43.2 28 60C28 76.8 41.8 90.5 59 90.5C69.5 90.5 78.5 85.5 84 77.5" stroke="#F5F4F0" stroke-width="14" stroke-linecap="round"/>
          <path d="M52 60H70M61 51V69" stroke="#F5F4F0" stroke-width="5.5" stroke-linecap="round"/>
        </svg>
      `;

    case 'hapax':
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="120" height="120" fill="#F2EFE7"/>
          <path d="M35 30V90M85 30V90M35 60H85" stroke="#171716" stroke-width="11" stroke-linecap="round"/>
          <path d="M27 30H43M77 30H93M27 90H43M77 90H93" stroke="#171716" stroke-width="5" stroke-linecap="round"/>
          <circle cx="60" cy="44" r="4.5" fill="#171716"/>
        </svg>
      `;

    case 'block-ai':
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="120" height="120" fill="#1F1F1D"/>
          <circle cx="60" cy="60" r="34" stroke="#F5F4F0" stroke-width="6"/>
          <text x="60" y="67" text-anchor="middle" fill="#F5F4F0" font-family="Inter, sans-serif" font-size="22" font-weight="600" letter-spacing="-0.03em">AI</text>
          <line x1="36" y1="84" x2="84" y2="36" stroke="#F5F4F0" stroke-width="6" stroke-linecap="round"/>
        </svg>
      `;

    case 'wisp':
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="120" height="120" fill="#ECEAE4"/>
          <rect x="22" y="24" width="54" height="44" rx="8" stroke="#171716" stroke-width="5" stroke-dasharray="6 5"/>
          <rect x="46" y="50" width="52" height="46" rx="10" fill="#171716"/>
          <circle cx="58" cy="62" r="3" fill="#F5F4F0"/>
          <circle cx="68" cy="62" r="3" fill="#F5F4F0" opacity="0.5"/>
          <rect x="56" y="72" width="32" height="14" rx="4" fill="#F5F4F0" opacity="0.9"/>
        </svg>
      `;

    default:
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="120" height="120" fill="#171716"/>
          <circle cx="60" cy="60" r="22" stroke="#F5F4F0" stroke-width="6"/>
        </svg>
      `;
  }
};

window.handleAppIconError = function handleAppIconError(imgEl, projectId) {
  var base = imgEl.dataset.base || '';
  var exts = ['png', 'webp', 'svg', 'jpg', 'jpeg'];
  var step = Number(imgEl.dataset.extStep || '0') + 1;

  if (base && step < exts.length) {
    imgEl.dataset.extStep = String(step);
    imgEl.src = base + '.' + exts[step];
    return;
  }

  var parent = imgEl.parentElement;
  if (parent) {
    parent.innerHTML = window.getFallbackAppIconSVG(projectId);
  }
};

window.renderAppIcon = function renderAppIcon(project) {
  if (project.iconImage) {
    var base = project.iconImage.replace(/\.(png|webp|svg|jpe?g)$/i, '');
    return `<img src="${project.iconImage}" data-base="${base}" data-ext-step="0" alt="Icône ${project.name}" loading="lazy" onerror="window.handleAppIconError(this, '${project.id}')" />`;
  }
  return window.getFallbackAppIconSVG(project.id);
};
