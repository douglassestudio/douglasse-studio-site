# Guide des liens & médias à configurer — Douglasse Studio

Ce fichier répertorie tous les liens, fichiers médias et informations légales à renseigner ou modifier avant la mise en ligne, avec le **fichier exact** et le **numéro de ligne**.

---

## 1. Liens de téléchargement des produits (Stores & Web)

Fichier : **`js/projects-data.js`**

> Tant que `url: ''` reste vide, le bouton s’affiche proprement en **« Bientôt disponible »**. Dès que tu ajoutes une URL, il devient automatiquement un lien cliquable.

| Produit | Plateforme | Fichier | Ligne | Champ à modifier |
| :--- | :--- | :--- | :---: | :--- |
| **Critik** | App Store (iOS) | `js/projects-data.js` | **37** | `{ store: 'ios', ..., url: 'https://...' }` |
| **Critik** | Google Play (Android) | `js/projects-data.js` | **38** | `{ store: 'android', ..., url: 'https://...' }` |
| **Critik** | Version Web | `js/projects-data.js` | **39** | `{ store: 'web', ..., url: 'https://...' }` |
| **Hapax** | App Store (iOS) | `js/projects-data.js` | **100** | `{ store: 'ios', ..., url: 'https://...' }` |
| **Hapax** | Google Play (Android) | `js/projects-data.js` | **101** | `{ store: 'android', ..., url: 'https://...' }` |
| **Block AI** | Chrome Web Store | `js/projects-data.js` | **162** | `{ store: 'chrome', ..., url: 'https://...' }` |
| **Wisp** | Chrome Web Store | `js/projects-data.js` | **205** | `{ store: 'chrome', ..., url: 'https://...' }` |

---

## 2. Réseaux sociaux (Page d'accueil — Section Contact)

Fichier : **`index.html`**

| Réseau | Fichier | Ligne | Attribut à modifier |
| :--- | :--- | :---: | :--- |
| **LinkedIn** | `index.html` | **226** | `href="https://www.linkedin.com/..."` |
| **Facebook** | `index.html` | **238** | `href="https://www.facebook.com/..."` |
| **X (Twitter)** | `index.html` | **250** | `href="https://x.com/..."` |
| **Instagram** | `index.html` | **262** | `href="https://www.instagram.com/..."` |
| **TikTok** | `index.html` | **284** | `href="https://www.tiktok.com/..."` |

---

## 3. Adresse e-mail de contact

À remplacer par ton adresse e-mail définitive aux emplacements suivants :

| Emplacement | Fichier | Ligne(s) |
| :--- | :--- | :---: |
| Lien `mailto:` et texte affiché (section Contact) | `index.html` | **218 – 219** |
| Destinataire du formulaire de contact | `js/main.js` | **388** |
| E-mail dans Confidentialité et Mentions légales | `js/legal-page.js` | **75, 95, 110** |

---

## 4. Icônes, Vidéos & Captures d'écran des produits

### Icônes squircle (`assets/icon_produit/`)
Dépose simplement tes fichiers dans le dossier **`assets/icon_produit/`** (formats supportés automatiquement : `.png`, `.webp`, `.svg`, `.jpg`) :
- `assets/icon_produit/icon_critik.png` *(configuré dans `js/projects-data.js`, ligne **26**)*
- `assets/icon_produit/icon_hapax.png` *(ligne **89**)*
- `assets/icon_produit/icon_block_ai.png` *(ligne **151**)*
- `assets/icon_produit/icon_wisp.png` *(ligne **194**)*

### Vidéos de présentation (`js/projects-data.js`)
Accepte un fichier local (ex. `'assets/videos/...'`) ou un lien embed YouTube/Vimeo :
- **Critik** : `'assets/videos/critik_video.mp4'` → ligne **27** *(déjà branché)*
- **Hapax** : `'assets/videos/hapax_video.mp4'` → ligne **90** *(déjà branché)*
- **Block AI** : `videoUrl` → ligne **152**
- **Wisp** : `videoUrl` → ligne **195**

### Captures d'écran du carrousel (`assets/screens/`)
Dépose simplement tes captures dans le dossier **`assets/screens/`** (formats supportés automatiquement : `.png`, `.webp`, `.jpg`, `.jpeg`) avec ces noms exacts :
- **Critik** : `critik_1.png` à `critik_5.png` *(lignes **45, 51, 57, 63, 69** dans `js/projects-data.js` — déjà en place)*
- **Hapax** : `hapax_1.png` à `hapax_5.png` *(lignes **107, 113, 119, 125, 131** — déjà en place)*
- **Block AI** : `block_ai_1.png`, `block_ai_2.png` *(lignes **168, 174**)*
- **Wisp** : `wisp_1.png`, `wisp_2.png` *(lignes **211, 217**)*

---

## 5. Informations légales & PDFs téléchargeables

Fichier : **`js/legal-page.js`**

| Élément | Ligne(s) | Notes |
| :--- | :---: | :--- |
| **Adresse professionnelle** & **SIRET** | **110** | Compléter ton adresse pro et ton numéro SIRET avant mise en ligne |
| **Hébergeur** du site | **114** | Indiquer le nom, l’adresse et le contact de ton hébergeur |
| **Date** de mise à jour | **149** | `const updatedDate = '4 décembre 2026';` |
| Fichiers **PDF** directs (optionnel) | **152 – 155** | Renseigner `mentions` et `confidentialite` (ex. `'assets/legal/mentions.pdf'`). Si laissé vide, le bouton ouvre l’export PDF natif (`window.print()`). |
