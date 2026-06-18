# Portfolio Martin Pacey — Documentation Projet

## 🎯 Contexte & Objectif

**Qui** : Martin Pacey, étudiant MBS (diplôme sept. 2026), basé à Paris.
**Domaine** : Événementiel, Influence & Partenariats (univers automobile/lifestyle).
**But** : Un site portfolio bimodal à déployer sur **martinpacey.fr** pour postuler et montrer ses projets.

---

## 🏗️ Architecture

### Deux vues distinctes (un seul site, deux expériences)

**Vue Professionnelle** (thème clair #F7F5F2 / ink #14110F)
- Section hero : nom géant centré, photo nichée dans le « P »
- Section À propos : « Du relationnel, de la créativité et beaucoup de rigueur »
- Parcours : timeline des expériences (CUPRA, Volkswagen, Cardinal…)
- Réalisations : grille 5 événements CUPRA avec galeries (pop-up + lightbox)
- Compétences : outils, langues, formations

**Vue Créatif** (thème sombre #0E0C0B / cream #F3EDE5)
- Tapas Nocturne : présentation du collectif DJ
- Teaser « projets à venir » (DJ/Mix, BDS/Banderos, vidéo…)
- Contact & footer sombres

### Navigation & Bascule

Un **switch header sticky** (toujours visible) avec deux boutons :
- « Professionnel » (actif par défaut)
- « Projets perso » (Tapas Nocturne)

Curseur animé qui se repositionne (JS calcule offsetLeft/offsetWidth).
Ancres : `#professionnel` et `#creatif` pour bookmarks.

---

## 📸 Gestion des Photos

### Localisation

```
Portfolio/
├── assets/photos/           ← ORIGINAUX (Martin dépose ici)
│   ├── moi/
│   ├── cupra/
│   │   ├── 01-gp-explorer-3/
│   │   ├── 02-lancement-cupra-raval/
│   │   ├── 03-cupra-running-club/
│   │   ├── 04-road-trip-influence-allemagne/
│   │   ├── 08-evenements-reseau-b2b/
│   │   └── 05-padel-tournoi-remontada/ [vide]
│   └── tapas-nocturne/      [vide]
└── assets/web/              ← OPTIMISÉES (générées par script)
    ├── gp-explorer/gp-explorer-NN.jpg
    ├── cupra-raval/cupra-raval-NN.jpg
    ├── ...
    └── moi/portrait.jpg
```

### Convention d'ordre

**Préfixe numérique = position fixe** :
- `1.photo.jpg` → position 1 (couverture)
- `2.photo.jpg` → position 2
- `3.photo.JPG` → position 3
- `photo-sans-prefixe.jpg` → positions restantes (ordre alpha)

Exemple : Road Trip a `1.26e44...JPG`, `IMG_6051.HEIC` (pos 2), `3.IMG_6426.JPG` (pos 3 = la grosse).

### Traitement

Après chaque modif des dossiers par Martin :

```bash
cd /Users/martinpacey/Desktop/Portfolio
bash .claude/process-photos.sh
```

Cela :
1. Convertit HEIC → JPG (compatibilité navigateur)
2. Redimensionne max 2000px
3. Qualité JPEG 80%
4. Respecte l'ordre (préfixes numériques)
5. Génère dans `assets/web/`

**IMPORTANT** : Après ça, ajuster les `count:` dans le tableau EVENTS du `script.js` si des photos ont changé.

### Photos actuelles (juin 2026)

| Événement | Slug | Photos | État |
|-----------|------|--------|------|
| GP Explorer | `gp-explorer` | 11 | ✅ Live |
| CUPRA Raval | `cupra-raval` | 3 | ✅ Live (nouvelle couverture) |
| Running Club | `running-club` | 3 | ✅ Live |
| Road Trip Allemagne | `road-trip` | 10 | ✅ Live |
| Événements Réseau | `reseau-b2b` | 6 | ✅ Live |
| Padel Remontada | `padel-remontada` | 0 | ⏳ Pas encore (à venir) |
| Padel Bordeaux | `padel-bordeaux` | 0 | ⏳ Pas encore |
| Game Changers | `game-changers` | 0 | ⏳ Pas encore |
| Tapas Nocturne | `tapas` | 0 | ⏳ Photos à déposer |
| Portrait | `moi/portrait.jpg` | 1 | ✅ Live |

---

## 🎨 Design System

### Typo
- **Titres** : Space Grotesk (wght 400, 500, 600, 700)
- **Texte** : Inter (wght 300, 400, 500, 600, 700)

### Couleurs (Thème Pro)
```css
--paper:      #F7F5F2      /* fond clair */
--paper-soft: #EFEBE5      
--ink:        #14110F      /* texte principal */
--ink-soft:   #4A443E      
--line:       #E3DDD4      /* bordures */
--copper:     #B06A3B      /* accent */
```

### Couleurs (Thème Créatif)
```css
--night:      #0E0C0B      /* fond sombre */
--cream:      #F3EDE5      /* texte clair */
--copper:     #B06A3B      /* accent (même) */
```

### Composants clés
- **Buttons** : `.btn--solid` (noir fond), `.btn--ghost` (bordure), `.btn--copper` (cuivre)
- **Timeline** : `.timeline` + `.timeline__item` (avec logos entreprises)
- **Modale** : `.modal` (pop-up événement, dark backdrop, fermeture Échap)
- **Lightbox** : `.lightbox` (visionneuse plein écran, nav flèches)
- **Switch** : `.switch` (animé, curseur `.switch__thumb`)

---

## 🔧 Code Important

### Fichiers clés

| Fichier | Rôle |
|---------|------|
| `index.html` | Structure HTML (2 vues, hero, sections) |
| `styles.css` | Design system complet, theming pro/créatif |
| `script.js` | Tableau EVENTS, logique switch, modale, lightbox |
| `.claude/process-photos.sh` | Conversion + optim photos HEIC→JPG |
| `.claude/server.js` | Serveur local Node (port 4321) |
| `.claude/launch.json` | Config serveur pour aperçu |

### Tableau EVENTS (script.js)

```javascript
const EVENTS = [
  {
    slug: "gp-explorer",
    title: "GP Explorer 3 — The Last Race",
    tag: "Événement automobile",
    count: 11,                    // ← À JOUR après chaque modif
    wide: true,                   // true = pleine largeur
    short: "Description courte…",
    long: ["Description ligne 1…", "Description ligne 2…"]
  },
  // ... autres événements
];
```

**À faire après modif photos** : mettre à jour les `count:` ici.

### Commandes utiles

```bash
# Aperçu local
cd /Users/martinpacey/Desktop/Portfolio
npm install  # (si besoin)
node .claude/server.js
# → http://localhost:4321

# Traiter les photos
bash .claude/process-photos.sh

# Vérifier les photos
ls assets/web/*/  # affiche tous les fichiers générés
```

---

## 🛠️ Workflow Typique

1. **Martin ajoute/modifie photos** dans `assets/photos/<event>/`
   - Utilise les préfixes `1.`, `2.`, `3.`… pour l'ordre
   - Les originaux HEIC, JPG, PNG… tout est bon

2. **Claude re-traite** :
   ```bash
   bash .claude/process-photos.sh
   ```

3. **Claude met à jour** les `count:` dans `script.js` si nécessaire

4. **Rechargement** : le navigateur affiche les nouvelles photos (cache-busting auto)

5. **Déploiement** : push sur Netlify/Vercel (à définir)

---

## 📋 État du Projet

### ✅ Complété
- Architecture 2 vues + switch
- Design system (typo, couleurs, composants)
- Hero modernisé (nom centré avec portrait nichée)
- Pop-up événement + lightbox
- Timeline parcours
- Toutes les photos traitées (33 photos)
- Responsive (desktop + mobile)
- Header sticky + animations

### ⏳ À Faire

| Tâche | Priorité | Notes |
|-------|----------|-------|
| Ajouter photos Tapas Nocturne | Medium | Créer galerie Tapas (collectif DJ) |
| Ajouter Padel + Game Changers | Low | Attendre le jour de l'événement |
| Ajouter autres projets perso | Low | DJ/Mix, BDS/Banderos, vidéo… |
| Changer label du switch | Done | « Créatif » → « Projets perso » |
| Acheter domaine | High | `martinpacey.fr` |
| Déployer sur Netlify/Vercel | High | Après domaine acheté |
| Ajouter CV PDF | Medium | Bouton "Télécharger CV" |

---

## 🌐 Déploiement

### Domaine
- **URL cible** : `martinpacey.fr`
- **Statut** : À acheter par Martin (~10-15€/an)

### Plateforme
- **Recommandée** : Netlify ou Vercel (gratuit, auto-deploy)
- **Process** : 
  1. Martin achète domaine
  2. Connecte domaine + git repo
  3. Netlify/Vercel déploie auto

### Pas de build step
C'est du vanilla HTML/CSS/JS → pas de compilation, juste des fichiers statiques.

---

## 📞 Contacts & Liens

- **Email** : martinpacey.etude@gmail.com
- **LinkedIn** : https://www.linkedin.com/in/martin-pacey-aa8913209/
- **Basé à** : Paris, France
- **Disponibilité** : Sept. 2026 (fin d'études)

---

## 💡 Notes Importantes

1. **Les préfixes numériques sont magiques** : ajouter `1.` ou `2.` change tout l'ordre. C'est LA clé de la flexibilité.

2. **Le script `process-photos.sh` est idempotent** : relancer plusieurs fois ne casse rien, c'est safe.

3. **Le design s'adapte au thème automatiquement** : la classe `body.is-creatif` bascule tout (nav, contact, footer…).

4. **Les animations reveal sont gérées par IntersectionObserver** : les éléments `.reveal` s'animent au scroll, pas de chargement frontale.

5. **Pas de dépendances externes** (except Google Fonts) : just vanilla HTML/CSS/JS, ultra-portable.

---

**Dernière maj** : 6 juin 2026  
**Par** : Claude Code  
**Prêt à** : comprendre le contexte en une lecture, continuer le travail sans perte de contexte
