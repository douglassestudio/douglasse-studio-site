(() => {
  'use strict';

  const projects = Array.isArray(window.DOUGLASSE_PROJECTS) ? window.DOUGLASSE_PROJECTS : [];
  const root = document.getElementById('legal-page-root');
  const backLink = document.getElementById('legal-back-link');
  const backLabel = document.getElementById('legal-back-label');
  const themeToggle = document.getElementById('theme-toggle');
  const currentYear = document.getElementById('current-year');

  let currentLang = 'fr';

  // --------------------------------------------------------------------------
  // Thème synchronisé avec le navigateur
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

    applyTheme(saved || (themeMedia && themeMedia.matches ? 'dark' : 'light'));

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
  // Documents légaux spécifiques par produit (textes officiels des apps)
  // --------------------------------------------------------------------------
  const PRODUCT_LEGAL_DOCS = {
    critik: {
      version: '1.2.0',
      bilingual: true,
      tabs: [
        { key: 'mentions', labelFr: 'Mentions légales', labelEn: 'Legal Notice' },
        { key: 'cgu', labelFr: 'CGU', labelEn: 'Terms of Service' },
        { key: 'confidentialite', labelFr: 'Politique de confidentialité', labelEn: 'Privacy Policy' }
      ],
      docs: {
        cgu: {
          dateFr: '2 décembre 2026',
          dateEn: 'December 2, 2026',
          fr: {
            title: 'Conditions Générales d’Utilisation (CGU)',
            sections: [
              {
                h: '1. Objet et champ d’application',
                p: 'L’application Critik est une plateforme sociale et communautaire dédiée au jeu vidéo, permettant à chaque utilisateur de cataloguer sa ludothèque, d’attribuer des notes de 0.5 à 5 étoiles, de publier des critiques détaillées et de suivre l’actualité des autres membres.'
              },
              {
                h: '2. Inscription et compte utilisateur',
                p: 'Tout utilisateur doit renseigner des informations exactes lors de sa création de compte. Le pseudo choisi est unique et peut être modifié une seule fois tous les 365 jours pour garantir la stabilité et la transparence communautaire.'
              },
              {
                h: '3. Charte de publication et modération',
                p: 'Tout contenu haineux, diffamatoire, violent, non sollicité (spam) ou divulguant des spoilers d’intrigue sans avertissement est strictement prohibé. Critik met à disposition un outil de signalement sous chaque critique.'
              },
              {
                h: '4. Suppression de compte et anonymisation',
                p: 'Conformément au RGPD et aux règles de transparence :',
                bullets: [
                  'En cas de demande de suppression, un délai de 30 jours de rétractation est accordé. Une simple reconnexion annule la suppression.',
                  'Passé 30 jours, le compte est anonymisé à vie : toutes les données personnelles (nom, email, mot de passe, avatar, bio) sont définitivement supprimées. Les critiques et notes restent enregistrées sous forme anonymisée afin de ne pas fausser les scores communautaires globaux.'
                ]
              }
            ]
          },
          en: {
            title: 'Terms of Service (ToS)',
            sections: [
              {
                h: '1. Purpose and Scope',
                p: 'Critik is a social and community platform dedicated to video games, allowing each user to catalog their game library, assign ratings from 0.5 to 5 stars, publish detailed reviews, and follow the activity of other members.'
              },
              {
                h: '2. Registration and User Account',
                p: 'Every user must provide accurate information when creating an account. The chosen username is unique and can only be changed once every 365 days to ensure community stability and transparency.'
              },
              {
                h: '3. Publishing Guidelines and Moderation',
                p: 'Any hateful, defamatory, violent, unsolicited (spam) content or unmarked plot spoilers are strictly prohibited. Critik provides a reporting tool under every review.'
              },
              {
                h: '4. Account Deletion and Anonymization',
                p: 'In accordance with GDPR and transparency rules:',
                bullets: [
                  'When deletion is requested, a 30-day grace period is granted. Simply signing back in cancels the deletion.',
                  'After 30 days, the account is permanently anonymized: all personal data (name, email, password, avatar, bio) is permanently deleted. Reviews and ratings remain stored anonymously so global community scores are not distorted.'
                ]
              }
            ]
          }
        },
        mentions: {
          dateFr: '2 décembre 2026',
          dateEn: 'December 2, 2026',
          fr: {
            title: 'Attestation & Mentions Légales',
            sections: [
              {
                h: '1. Éditeur du service',
                p: 'Application Critik — Éditée par Douglasse Studio. Contact : douglasse.studio@gmail.com'
              },
              {
                h: '2. Hébergement',
                p: 'Plateforme cloud Supabase Inc., serveurs conformes aux normes ISO 27001 et RGPD européen.'
              },
              {
                h: '3. Propriété intellectuelle',
                p: 'Les jaquettes de jeux, logos de consoles et marques citées sont la propriété exclusive de leurs éditeurs et constructeurs respectifs, utilisés à des fins d’information et de critique vidéoludique légitime.'
              }
            ]
          },
          en: {
            title: 'Certifications & Legal Notice',
            sections: [
              {
                h: '1. Service Publisher',
                p: 'Critik App — Published by Douglasse Studio. Contact: douglasse.studio@gmail.com'
              },
              {
                h: '2. Hosting',
                p: 'Supabase Inc. cloud platform, servers compliant with ISO 27001 and European GDPR standards.'
              },
              {
                h: '3. Intellectual Property',
                p: 'Game covers, console logos, and mentioned trademarks are the exclusive property of their respective publishers and manufacturers, used for legitimate video game information and criticism purposes.'
              }
            ]
          }
        },
        confidentialite: {
          dateFr: '2 décembre 2026',
          dateEn: 'December 2, 2026',
          fr: {
            title: 'Politique de Confidentialité (RGPD)',
            sections: [
              {
                h: '1. Responsable du traitement des données',
                p: 'Les données sont collectées et hébergées de manière chiffrée via l’infrastructure Supabase (PostgreSQL, chiffrement TLS 1.3 et stockage sécurisé).'
              },
              {
                h: '2. Données collectées',
                bullets: [
                  'Données d’identification : Nom, prénom, pseudonyme, date de naissance, adresse e-mail.',
                  'Données d’usage : Jeux journalisés, notes, avis, listes personnelles, abonnements et likes.'
                ]
              },
              {
                h: '3. Finalité des données',
                p: 'Aucune donnée personnelle n’est vendue, cédée ou louée à des tiers. Les données sont uniquement utilisées pour fournir le service communautaire Critik.'
              },
              {
                h: '4. Droit à l’oubli et exportation',
                p: 'Chaque utilisateur dispose d’un droit permanent d’accès, de rectification et de suppression de ses données personnelles depuis les paramètres de l’application.'
              }
            ]
          },
          en: {
            title: 'Privacy Policy (GDPR)',
            sections: [
              {
                h: '1. Data Controller',
                p: 'Data is collected and hosted in encrypted form via the Supabase infrastructure (PostgreSQL, TLS 1.3 encryption, and secure storage).'
              },
              {
                h: '2. Data Collected',
                bullets: [
                  'Identification data: First name, last name, username, date of birth, email address.',
                  'Usage data: Logged games, ratings, reviews, personal lists, follows, and likes.'
                ]
              },
              {
                h: '3. Purpose of Data',
                p: 'No personal data is ever sold, transferred, or rented to third parties. Data is used solely to provide the Critik community service.'
              },
              {
                h: '4. Right to Erasure and Export',
                p: 'Every user has a permanent right to access, rectify, and delete their personal data directly from the app settings.'
              }
            ]
          }
        }
      }
    },

    hapax: {
      version: '1.0.0',
      bilingual: false,
      tabs: [
        { key: 'mentions', labelFr: 'Mentions légales', labelEn: 'Mentions légales' },
        { key: 'cgu', labelFr: 'CGU / CGV', labelEn: 'CGU / CGV' },
        { key: 'confidentialite', labelFr: 'Politique de confidentialité', labelEn: 'Politique de confidentialité' }
      ],
      docs: {
        cgu: {
          dateFr: '17 novembre 2026',
          dateEn: '17 novembre 2026',
          fr: {
            title: 'Conditions Générales d’Utilisation et de Vente (CGU / CGV) — HAPAX',
            sections: [
              {
                h: '1. Préambule & objet',
                paragraphs: [
                  'Les présentes Conditions Générales d’Utilisation et de Vente (ci-après « CGU / CGV ») régissent l’accès et l’utilisation de l’application mobile Hapax.',
                  'L’Application est éditée par Yannis Le Chevere EI, entrepreneur individuel exerçant sous le nom commercial DOUGLASSE STUDIO (SIREN 132 848 318, SIRET 132 848 318 00011, domiciliée au 10 Rue Jean Macé, 22970 Ploumagoar, France). Email de contact : douglasse.studio@gmail.com.',
                  'Toute inscription, création de compte ou utilisation de l’Application implique l’acceptation pleine, expresse et sans réserve des présentes CGU / CGV par l’Utilisateur.'
                ]
              },
              {
                h: '2. Services fournis & description d’Hapax',
                p: 'Hapax est une application mobile d’enrichissement et de perfectionnement du vocabulaire français soutenu et littéraire. Elle propose :',
                bullets: [
                  '5 parcours d’apprentissage progressifs (500 mots soigneusement contextualisés).',
                  '6 types d’exercices interactifs (choix en contexte, intrus, étymologie, associations, synonymes, antonymes).',
                  'Un carnet de vocabulaire pour réviser ses mots favoris.',
                  'Un système de progression ludique (flamme quotidienne, XP, classement hebdomadaire, diamants virtuels).'
                ]
              },
              {
                h: '3. Accès, création de compte & sécurité',
                paragraphs: [
                  'L’accès aux exercices et au classement nécessite la création d’un compte personnel avec adresse email, date de naissance et pseudonyme unique.',
                  'L’Utilisateur valide expressément les présentes conditions lors de son inscription. Il s’engage à fournir des informations exactes et à préserver la stricte confidentialité de ses identifiants. L’Éditeur ne saurait être tenu responsable d’un accès non autorisé résultant d’une négligence de l’Utilisateur.'
                ]
              },
              {
                h: '4. Achats in-app, monnaie virtuelle & abonnements',
                paragraphs: [
                  'a) Monnaie virtuelle (Diamants) : Les diamants sont une monnaie d’agrément purement virtuelle utilisable exclusivement dans l’Application pour débloquer des essais ou protéger sa série quotidienne. Ils ne possèdent aucune valeur monétaire réelle, ne sont ni échangeables contre des devises réelles, ni remboursables.',
                  'b) Abonnement Hapax Premium : L’abonnement Premium confère un accès illimité au carnet de vocabulaire ainsi que des avantages exclusifs dans l’Application.'
                ],
                bullets: [
                  'Formule Mensuelle : 2,99 € / mois, sans engagement.',
                  'Formule Annuelle : 24,99 € / an (soit environ 2,08 € / mois).',
                  'Modalités de paiement & renouvellement tacite : tous les paiements sont traités directement et de manière sécurisée par l’Apple App Store (iOS) ou le Google Play Store (Android). L’Éditeur n’a jamais accès aux coordonnées bancaires de l’Utilisateur. Les abonnements se renouvellent automatiquement pour la même durée, sauf résiliation au moins 24 heures avant la fin de la période en cours depuis les réglages du compte Apple ou Google.'
                ]
              },
              {
                h: '5. Droit de rétractation',
                paragraphs: [
                  'Conformément aux dispositions de l’article L.221-28 13° du Code de la consommation français, le droit de rétractation ne peut être exercé pour les contrats de fourniture d’un contenu numérique sans support matériel dont l’exécution a commencé avec l’accord préalable exprès de l’Utilisateur et renoncement exprès à son droit de rétractation.',
                  'Pour toute demande de remboursement exceptionnel, la gestion relève exclusivement des règles de facturation d’Apple (via reportaproblem.apple.com) ou de Google.'
                ]
              },
              {
                h: '6. Conservation sur support durable',
                p: 'Conformément aux articles L. 221-5 et L. 221-13 du Code de la consommation, les présentes conditions peuvent être téléchargées et conservées au format PDF à tout moment via le bouton de téléchargement prévu dans l’Application.'
              },
              {
                h: '7. Modification des conditions & notification',
                p: 'L’Éditeur se réserve le droit de modifier les présentes conditions pour répondre aux évolutions réglementaires ou fonctionnelles. En cas de mise à jour substantielle, les utilisateurs sont invités à accepter la nouvelle version lors de l’ouverture de l’Application pour continuer à utiliser les services.'
              },
              {
                h: '8. Médiation de la consommation & droit applicable',
                p: 'Conformément aux dispositions du Code de la consommation concernant le processus de médiation des litiges de la consommation, après nous avoir sollicités par email à douglasse.studio@gmail.com et à défaut de réponse vous satisfaisant, vous avez la possibilité de recourir gratuitement à une procédure de médiation auprès de notre médiateur agréé :',
                bullets: [
                  'Organisme : CM2C (Centre de la Médiation de la Consommation de Conciliateurs de Justice)',
                  'Adresse : 49 Rue de Ponthieu, 75008 PARIS',
                  'Téléphone : 01 89 47 00 14',
                  'En ligne : https://www.cm2c.net/declarer-un-litige.php',
                  'Email : litiges@cm2c.net',
                  'Règlement en ligne des litiges de l’UE : https://ec.europa.eu/consumers/odr/',
                  'Droit applicable : les présentes CGU / CGV sont soumises au droit français. Tout litige relève de la compétence exclusive des juridictions françaises.'
                ]
              }
            ]
          }
        },
        mentions: {
          dateFr: '17 novembre 2026',
          dateEn: '17 novembre 2026',
          fr: {
            title: 'Mentions Légales — HAPAX',
            sections: [
              {
                h: '1. Éditeur de l’application',
                p: 'L’application mobile Hapax est éditée par :',
                bullets: [
                  'Éditeur : Yannis Le Chevere EI',
                  'Nom commercial : DOUGLASSE STUDIO',
                  'Statut juridique : Entrepreneur Individuel (Micro-entreprise enregistrée au Répertoire SIRENE / RNE)',
                  'SIREN : 132 848 318',
                  'SIRET du siège : 132 848 318 00011',
                  'Code APE : 62.01Z — Programmation informatique',
                  'Adresse professionnelle : 10 Rue Jean Macé, 22970 Ploumagoar, France',
                  'Contact email : douglasse.studio@gmail.com',
                  'Directeur de la publication : Yannis Le Chevere',
                  'Régime TVA : Franchise en base de TVA — TVA non applicable, art. 293 B du Code Général des Impôts (CGI)'
                ]
              },
              {
                h: '2. Hébergement de la base de données',
                p: 'Les serveurs et bases de données de l’Application sont hébergés par Supabase Inc., 970 Toa Payoh North #07-04, Singapore 318992 — Infrastructures Cloud : Amazon Web Services (AWS), Région Europe (Francfort, Allemagne). Site web : https://supabase.com.'
              },
              {
                h: '3. Plateformes de distribution & paiements',
                p: 'L’Application est distribuée par :',
                bullets: [
                  'Sur iOS : Apple Distribution International Ltd., Hollyhill Industrial Estate, Cork, Irlande.',
                  'Sur Android : Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlande.'
                ]
              },
              {
                h: '4. Propriété intellectuelle & crédits',
                paragraphs: [
                  'Le concept, les textes explicatifs, les parcours pédagogiques et le code de l’application Hapax sont la propriété exclusive de Yannis Le Chevere EI (DOUGLASSE STUDIO).',
                  'Les citations littéraires reproduites à des fins d’illustration pédagogique appartiennent à leurs auteurs respectifs ou au domaine public.'
                ]
              }
            ]
          }
        },
        confidentialite: {
          dateFr: '17 novembre 2026',
          dateEn: '17 novembre 2026',
          fr: {
            title: 'Politique de Confidentialité et Protection des Données (RGPD) — HAPAX',
            sections: [
              {
                h: '1. Responsable du traitement',
                paragraphs: [
                  'La présente Politique de Confidentialité a pour objectif d’informer les utilisateurs de l’application Hapax sur la manière dont leurs données à caractère personnel sont collectées, traitées et protégées.',
                  'Responsable du traitement : Yannis Le Chevere EI (nom commercial DOUGLASSE STUDIO) — SIREN : 132 848 318 | SIRET : 132 848 318 00011 — Adresse : 10 Rue Jean Macé, 22970 Ploumagoar, France — Email DPO & contact : douglasse.studio@gmail.com.'
                ]
              },
              {
                h: '2. Données personnelles collectées',
                p: 'Dans le cadre de l’utilisation de l’Application, les données suivantes peuvent être collectées :',
                bullets: [
                  'Données de compte : adresse email, pseudonyme choisi, date de naissance / tranche d’âge, mot de passe chiffré.',
                  'Photo de profil : image uploadée volontairement par l’utilisateur (optionnelle).',
                  'Données de progression : mots appris, niveau de parcours actuel, score d’XP total et hebdomadaire, série de jours (flamme), diamants acquis.',
                  'Données de consentement : version et date d’acceptation des CGU/CGV.',
                  'Données techniques : identifiant unique d’utilisateur (UUID Supabase), jetons de notification push système (si autorisés).'
                ]
              },
              {
                h: '3. Finalités du traitement',
                p: 'Les données recueillies sont strictement nécessaires pour :',
                bullets: [
                  'Permettre la création et la gestion sécurisée du compte utilisateur.',
                  'Synchroniser la progression littéraire et le carnet sur tous les appareils de l’utilisateur.',
                  'Établir le classement hebdomadaire public (affichant uniquement le pseudonyme, l’avatar et l’XP).',
                  'Envoyer des notifications de rappel pour maintenir sa flamme d’apprentissage (désactivables à tout moment).',
                  'Assurer la sécurité et prévenir les abus ou tentatives de fraude.'
                ]
              },
              {
                h: '4. Hébergement & sous-traitants',
                p: 'Vos données sont hébergées dans des infrastructures hautement sécurisées :',
                bullets: [
                  'Base de données & Authentification : Supabase Inc. (infrastructures européennes certifiées SOC2 Type II, conformes au RGPD — AWS Francfort).',
                  'Paiements & Abonnements : Apple Inc. (Apple App Store) et Google Ireland Ltd. (Google Play Store).',
                  'Publicités récompensées : Google AdMob (Google Ireland Ltd.). Aucune donnée nominative n’est transmise à des fins publicitaires.'
                ]
              },
              {
                h: '5. Durée de conservation & droit à l’oubli',
                p: 'Les données sont conservées pendant toute la durée d’activité du compte de l’Utilisateur. Conformément aux exigences du RGPD et d’Apple :',
                bullets: [
                  'L’Utilisateur peut demander à tout moment la suppression de son compte directement depuis l’Application (section Paramètres).',
                  'Un délai de grâce de 10 jours est accordé au cas où l’Utilisateur souhaiterait annuler sa demande en se reconnectant.',
                  'Passé ce délai de 10 jours, le compte et toutes les données personnelles identifiables sont définitivement anonymisés et purgés de façon irréversible.'
                ]
              },
              {
                h: '6. Vos droits (RGPD)',
                p: 'Conformément à la réglementation européenne sur la protection des données (RGPD), vous disposez des droits suivants sur vos données personnelles :',
                bullets: [
                  'Droit d’accès et de rectification.',
                  'Droit à l’effacement (« droit à l’oubli »).',
                  'Droit à la limitation du traitement et d’opposition.',
                  'Droit à la portabilité de vos données.',
                  'Pour exercer l’un de ces droits, contactez directement l’Éditeur par email à : douglasse.studio@gmail.com.'
                ]
              }
            ]
          }
        }
      }
    },

    'block-ai': {
      version: '1.4.1',
      bilingual: false,
      tabs: [
        { key: 'mentions', labelFr: 'Mentions légales', labelEn: 'Mentions légales' },
        { key: 'confidentialite', labelFr: 'Politique de confidentialité', labelEn: 'Politique de confidentialité' }
      ],
      docs: {
        mentions: {
          dateFr: '5 décembre 2026',
          dateEn: '5 décembre 2026',
          fr: {
            title: 'Mentions Légales — Block AI',
            sections: [
              {
                h: '1. Éditeur de l’extension',
                p: 'L’extension Chrome Block AI est éditée par :',
                bullets: [
                  'Éditeur : Yannis Le Chevere EI',
                  'Nom commercial : DOUGLASSE STUDIO',
                  'Statut juridique : Entrepreneur Individuel (Auto-entreprise)',
                  'SIREN : 132 848 318 | SIRET : 132 848 318 00011',
                  'Contact : contact@douglassestudio.com'
                ]
              },
              {
                h: '2. Distribution',
                p: 'L’extension Block AI est distribuée officiellement via le Chrome Web Store (Google LLC / Google Ireland Limited).'
              },
              {
                h: '3. Propriété intellectuelle',
                p: 'Le code source, l’interface et l’identité visuelle de l’extension Block AI sont la propriété exclusive de Douglasse Studio. Les noms de services tiers cités (Google, Bing, ChatGPT, Claude, Perplexity, etc.) appartiennent à leurs propriétaires respectifs.'
              }
            ]
          }
        },
        confidentialite: {
          dateFr: '5 décembre 2026',
          dateEn: '5 décembre 2026',
          fr: {
            title: 'Politique de Confidentialité — Extension Block AI',
            sections: [
              {
                h: '1. Engagement et responsable du traitement',
                paragraphs: [
                  'La présente Politique de Confidentialité explique la manière dont l’extension navigateur Block AI (éditée par Yannis Le Chevere EI — Douglasse Studio, SIRET 132 848 318 00011) protège votre vie privée.',
                  'Block AI a été conçue dès l’origine selon le principe du respect absolu de la vie privée (« Privacy by Design ») : aucune donnée personnelle n’est collectée, enregistrée ou transmise.'
                ]
              },
              {
                h: '2. Absence de collecte de données',
                p: 'Block AI ne collecte aucune donnée personnelle ni aucune donnée de navigation :',
                bullets: [
                  'Aucun historique de navigation, aucune URL visitée et aucune requête de recherche n’est collectée ou envoyée à un serveur externe.',
                  'Aucune donnée d’identification (nom, adresse e-mail, adresse IP ou identifiant publicitaire) n’est recueillie.',
                  'L’extension ne contient aucun traceur, aucun outil d’analyse (analytics) et aucune publicité.'
                ]
              },
              {
                h: '3. Traitement 100 % local et préférences',
                paragraphs: [
                  'L’ensemble des traitements effectués par Block AI — masquage CSS des aperçus IA (Google AI Overview, Bing Copilot), masquage des boutons et panneaux IA dans Google Workspace, filtrage ou redirection d’URL de sites d’IA — s’exécute exclusivement en local sur votre appareil.',
                  'Vos réglages personnels (activation des interrupteurs et liste personnalisée de sites à masquer) sont uniquement conservés localement dans le stockage de votre navigateur (API chrome.storage) afin de persister entre vos sessions. La désinstallation de l’extension supprime immédiatement ces préférences.'
                ]
              },
              {
                h: '4. Permissions du navigateur',
                p: 'Les permissions demandées lors de l’installation servent uniquement à injecter localement les règles de masquage et de filtrage sur les pages web que vous consultez. Elles ne sont jamais utilisées pour lire, enregistrer ou transmettre vos contenus privés.'
              },
              {
                h: '5. Partage avec des tiers & conformité Chrome Web Store',
                p: 'Aucune donnée n’est vendue, louée, transférée ou partagée avec des tiers. L’utilisation des informations par l’extension respecte strictement les règles de données utilisateur du Chrome Web Store, y compris les exigences d’utilisation limitée (Limited Use).'
              },
              {
                h: '6. Contact et vos droits (RGPD)',
                p: 'Conformément au RGPD, vous pouvez nous contacter pour toute question relative à la confidentialité à l’adresse contact@douglassestudio.com. Vous disposez également du droit d’introduire une réclamation auprès de la CNIL (www.cnil.fr).'
              }
            ]
          }
        }
      }
    },

    wisp: {
      version: '1.0.0',
      bilingual: true,
      tabs: [
        { key: 'mentions', labelFr: 'Mentions légales', labelEn: 'Legal Notice' },
        { key: 'confidentialite', labelFr: 'Politique de confidentialité', labelEn: 'Privacy Policy' }
      ],
      docs: {
        mentions: {
          dateFr: '5 décembre 2026',
          dateEn: 'December 5, 2026',
          fr: {
            title: 'Mentions Légales — Wisp',
            sections: [
              {
                h: '1. Éditeur de l’extension',
                p: 'L’extension Chrome Wisp est éditée par :',
                bullets: [
                  'Éditeur : Yannis Le Chevere EI',
                  'Nom commercial : DOUGLASSE STUDIO',
                  'Statut juridique : Entrepreneur Individuel (Auto-entreprise)',
                  'SIREN : 132 848 318 | SIRET : 132 848 318 00011',
                  'Contact : contact@douglassestudio.com'
                ]
              },
              {
                h: '2. Distribution',
                p: 'L’extension Wisp est distribuée officiellement via le Chrome Web Store (Google LLC / Google Ireland Limited).'
              },
              {
                h: '3. Propriété intellectuelle',
                p: 'Le code source, l’interface et l’identité visuelle de Wisp sont la propriété exclusive de Douglasse Studio.'
              }
            ]
          },
          en: {
            title: 'Legal Notice — Wisp',
            sections: [
              {
                h: '1. Publisher',
                p: 'The Wisp Chrome extension is published by:',
                bullets: [
                  'Publisher: Yannis Le Chevere EI',
                  'Trade name: DOUGLASSE STUDIO',
                  'Legal status: Sole Proprietorship (Auto-entreprise, France)',
                  'SIREN: 132 848 318 | SIRET: 132 848 318 00011',
                  'Contact: contact@douglassestudio.com'
                ]
              },
              {
                h: '2. Distribution',
                p: 'Wisp is officially distributed through the Chrome Web Store (Google LLC / Google Ireland Limited).'
              },
              {
                h: '3. Intellectual Property',
                p: 'The source code, interface, and visual identity of Wisp are the exclusive property of Douglasse Studio.'
              }
            ]
          }
        },
        confidentialite: {
          dateFr: '5 décembre 2026',
          dateEn: 'December 5, 2026',
          fr: {
            title: 'Politique de Confidentialité — Extension Wisp',
            sections: [
              {
                h: '1. Engagement et responsable du traitement',
                paragraphs: [
                  'La présente Politique de Confidentialité détaille les garanties de confidentialité de l’extension Chrome Wisp, éditée par Yannis Le Chevere EI (Douglasse Studio, SIRET 132 848 318 00011).',
                  'Wisp fonctionne 100 % hors ligne et ne communique jamais avec aucun serveur externe.'
                ]
              },
              {
                h: '2. Absence de collecte de données',
                p: 'Wisp ne collecte, ne stocke sur aucun serveur externe, ne transmet, ne vend et ne partage aucune donnée personnelle, aucun historique de navigation et aucune information utilisateur :',
                bullets: [
                  'Aucune capture d’écran n’est envoyée sur Internet ni sur un cloud tiers.',
                  'Aucune donnée d’identification, adresse IP ou comportement de navigation n’est enregistré.',
                  'Aucun traceur, aucun outil d’analyse (analytics) et aucune publicité ne sont intégrés à l’extension.'
                ]
              },
              {
                h: '3. Stockage 100 % local (chrome.storage.local)',
                p: 'Toutes les images capturées et vos réglages restent strictement sur votre appareil via l’API de stockage locale native de Chrome (chrome.storage.local). Vous pouvez effacer votre historique de captures à tout moment en un clic dans l’extension ou en la désinstallant.'
              },
              {
                h: '4. Permissions du navigateur',
                p: 'Les permissions demandées servent uniquement à capturer, à votre demande explicite, la zone sélectionnée sur l’onglet actif et à afficher la carte flottante sur vos autres onglets. Aucun contenu n’est lu en arrière-plan ni transmis à l’extérieur.'
              },
              {
                h: '5. Conformité Chrome Web Store',
                p: 'Wisp respecte intégralement les règles relatives aux données utilisateur du Chrome Web Store, y compris les exigences d’utilisation limitée (Limited Use).'
              },
              {
                h: '6. Contact et droits (RGPD)',
                p: 'Pour toute question relative à la confidentialité ou à vos droits au titre du RGPD, écrivez à contact@douglassestudio.com. Vous disposez également du droit d’introduire une réclamation auprès de la CNIL (www.cnil.fr).'
              }
            ]
          },
          en: {
            title: 'Privacy Policy — Wisp Extension',
            sections: [
              {
                h: '1. Commitment & Data Controller',
                paragraphs: [
                  'This Privacy Policy explains how the Wisp Chrome extension, published by Yannis Le Chevere EI (Douglasse Studio, SIRET 132 848 318 00011), protects your privacy.',
                  'Wisp operates 100% offline and never communicates with any external server.'
                ]
              },
              {
                h: '2. Zero Data Collection',
                p: 'Wisp does not collect, store on external servers, transmit, sell, or share any personal data, browsing history, or user information:',
                bullets: [
                  'Captured screenshots never leave your device and are never uploaded to any cloud or third-party server.',
                  'No personal identifiers, IP addresses, or browsing activity are tracked or logged.',
                  'Wisp contains no trackers, no analytics, and no advertisements.'
                ]
              },
              {
                h: '3. Strictly Local Storage (chrome.storage.local)',
                p: 'All captured images and settings remain strictly on your local device via Chrome’s native local storage API (chrome.storage.local). You can delete your capture history at any time in one click inside the extension or by uninstalling Wisp.'
              },
              {
                h: '4. Browser Permissions',
                p: 'Requested permissions are used solely to capture the area you explicitly select on the active tab and display the floating reference card across your tabs. No page content is ever read in the background or sent externally.'
              },
              {
                h: '5. Chrome Web Store Compliance',
                p: 'Wisp fully complies with the Chrome Web Store User Data Policy, including the Limited Use requirements.'
              },
              {
                h: '6. Contact & GDPR Rights',
                p: 'For any privacy questions or GDPR inquiries, please contact contact@douglassestudio.com. You also have the right to lodge a complaint with your local data protection authority (CNIL in France: www.cnil.fr).'
              }
            ]
          }
        }
      }
    }
  };

  // --------------------------------------------------------------------------
  // Documents légaux par défaut (Site vitrine Douglasse Studio & autres produits)
  // --------------------------------------------------------------------------
  function getDefaultDocContent(docKey, productName) {
    const scope = productName
      ? `l’application / extension ${productName}`
      : 'le site vitrine et les produits Douglasse Studio';

    if (docKey === 'confidentialite') {
      return {
        title: 'Politique de confidentialité',
        date: '4 décembre 2026',
        version: '',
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
      date: '4 décembre 2026',
      version: '',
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

  function renderSectionHtml(section) {
    const pHtml = section.p ? `<p>${escapeHtml(section.p)}</p>` : '';
    const paragraphsHtml =
      Array.isArray(section.paragraphs) && section.paragraphs.length
        ? section.paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join('')
        : '';
    const bulletsHtml =
      Array.isArray(section.bullets) && section.bullets.length
        ? `<ul>${section.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
        : '';
    return `<section><h2>${escapeHtml(section.h)}</h2>${pHtml}${paragraphsHtml}${bulletsHtml}</section>`;
  }

  function render() {
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const rawDoc = params.get('doc') || 'mentions';
    const productId = params.get('product') || '';
    const product = projects.find((p) => p.id === productId);
    const customConfig = product ? PRODUCT_LEGAL_DOCS[product.id] : null;

    if (product && backLink && backLabel) {
      backLink.href = `produit.html?id=${encodeURIComponent(product.id)}`;
      backLabel.textContent = product.name;
    }

    const productParam = product ? `&product=${encodeURIComponent(product.id)}` : '';
    const isEn = Boolean(customConfig && customConfig.bilingual && currentLang === 'en');

    let tabs;
    let docKey;
    let title;
    let sections;
    let updatedDate;
    let versionLabel = '';

    if (customConfig) {
      tabs = customConfig.tabs.map((t) => ({
        key: t.key,
        label: isEn ? t.labelEn : t.labelFr
      }));
      docKey = customConfig.docs[rawDoc] ? rawDoc : 'mentions';
      const docEntry = customConfig.docs[docKey];
      const localized = isEn ? docEntry.en : docEntry.fr;
      title = localized.title;
      sections = localized.sections;
      updatedDate = isEn ? docEntry.dateEn : docEntry.dateFr;
      versionLabel = customConfig.version ? `v${customConfig.version}` : '';
    } else {
      tabs = [
        { key: 'mentions', label: 'Mentions légales' },
        { key: 'confidentialite', label: 'Politique de confidentialité' }
      ];
      docKey = rawDoc === 'confidentialite' ? 'confidentialite' : 'mentions';
      const fallback = getDefaultDocContent(docKey, product ? product.name : '');
      title = fallback.title;
      sections = fallback.sections;
      updatedDate = fallback.date;
    }

    // Optionnel : renseignez ici vos fichiers PDF si vous les placez dans assets/legal/
    const pdfLinks = {
      mentions: '',
      cgu: '',
      confidentialite: ''
    };
    const pdfHref = !customConfig ? pdfLinks[docKey] || '' : '';

    document.title = `${title}${product ? ' — ' + product.name : ''} — Douglasse Studio`;

    // Balise canonical propre pour éviter tout avertissement de doublon dans Google Search Console
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://douglassestudio.com/legal.html?doc=${encodeURIComponent(docKey)}${productParam}`;

    const downloadLabel = isEn ? 'Download PDF' : 'Télécharger en PDF';
    const datePrefix = isEn ? 'Updated on' : 'Mis à jour le';

    const langSwitchHtml =
      customConfig && customConfig.bilingual
        ? `<div class="lang-switch no-print" role="group" aria-label="Langue du document">
             <button type="button" data-lang="fr" class="${!isEn ? 'is-active' : ''}">FR</button>
             <button type="button" data-lang="en" class="${isEn ? 'is-active' : ''}">EN</button>
           </div>`
        : '';

    const downloadControl = pdfHref
      ? `<a href="${escapeHtml(pdfHref)}" download class="btn btn-secondary btn-sm no-print">
           <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
             <path d="M8 2.5V10.5M8 10.5L4.75 7.25M8 10.5L11.25 7.25M2.5 13.5H13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
           </svg>
           ${downloadLabel}
         </a>`
      : `<button type="button" class="btn btn-secondary btn-sm no-print" id="download-pdf-btn">
           <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
             <path d="M8 2.5V10.5M8 10.5L4.75 7.25M8 10.5L11.25 7.25M2.5 13.5H13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
           </svg>
           ${downloadLabel}
         </button>`;

    root.innerHTML = `
      <nav class="legal-tabs" aria-label="Documents légaux">
        ${tabs
          .map(
            (t) =>
              `<a href="legal.html?doc=${t.key}${productParam}" class="${t.key === docKey ? 'is-active' : ''}">${escapeHtml(t.label)}</a>`
          )
          .join('')}
      </nav>

      <article class="legal-article">
        <span class="legal-meta">${product ? escapeHtml(product.name.toUpperCase()) + ' · ' : ''}DOUGLASSE STUDIO${versionLabel ? ' · ' + escapeHtml(versionLabel) : ''}</span>
        <h1>${escapeHtml(title)}</h1>

        <div class="legal-doc-bar">
          <span class="legal-date">${datePrefix} ${escapeHtml(updatedDate)}</span>
          <div class="legal-doc-actions">
            ${langSwitchHtml}
            ${downloadControl}
          </div>
        </div>

        ${sections.map(renderSectionHtml).join('')}
      </article>
    `;

    root.querySelectorAll('.lang-switch button').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentLang = btn.dataset.lang || 'fr';
        render();
      });
    });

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
