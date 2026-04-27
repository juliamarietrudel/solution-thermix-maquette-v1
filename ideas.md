# Solutions Traitement-Thermique Inc. — Design Brainstorm

## Approche retenue : **Forge Industrielle Haut de Gamme**

### Design Movement
**Industrial Brutalism Refined** — s'inspire de l'esthétique des aciéries et des centrales énergétiques, mais avec une finition premium B2B. Pense aux catalogues d'équipements Caterpillar ou aux sites de Vallourec : robustesse visuelle, hiérarchie typographique forte, aucune décoration superflue.

### Core Principles
1. **Contraste thermique** : opposition franche entre le noir profond (acier froid) et l'orange incandescent (chaleur, feu, énergie)
2. **Typographie à autorité** : titres en Barlow Condensed Bold (condensé, industriel, impactant) + corps en IBM Plex Sans (lisible, technique, précis)
3. **Grilles asymétriques** : sections alternant texte lourd à gauche / visuel à droite, jamais centré par défaut
4. **Données en avant** : les chiffres clés (8h, 40h, 24/7) sont traités comme des éléments graphiques monumentaux

### Color Philosophy
- **Fond principal** : `#0B1520` (bleu nuit profond — acier trempé dans l'obscurité)
- **Fond secondaire** : `#111C2A` (légèrement plus clair pour les sections alternées)
- **Accent thermique** : `#E85D04` (orange brûlant — flamme, chaleur, urgence)
- **Accent secondaire** : `#F97316` (orange plus doux pour les hover states)
- **Texte principal** : `#F0F4F8` (blanc légèrement chaud, pas froid)
- **Texte secondaire** : `#8FA3B8` (gris acier)
- **Bordures** : `#1E3A5F` (bleu acier subtil)
- Émotion : confiance, puissance, précision, chaleur maîtrisée

### Layout Paradigm
- Hero : plein écran avec image de fond assombrie + overlay gradient diagonal
- Sections alternées : texte 60% / visuel 40% (desktop), empilé sur mobile
- Bandeau de chiffres : fond orange plein, chiffres monumentaux blancs
- Cartes services : fond `#111C2A`, bordure gauche orange 3px, hover avec élévation
- Navigation : fond transparent sur hero, fond `#0B1520` au scroll

### Signature Elements
1. **Ligne de chaleur** : fine ligne orange (1-2px) utilisée comme séparateur et accent de bordure gauche sur les cartes
2. **Chiffres monumentaux** : les stats (8h, 40h, 24/7) en Barlow Condensed 80-100px, orange, avec label en dessous
3. **Badges industriels** : étiquettes en majuscules avec fond semi-transparent et bordure orange (ex: "SERVICE MOBILE · QUÉBEC & ONTARIO · 24/7")

### Interaction Philosophy
- Hover sur cartes : élévation subtile (translateY -4px) + bordure gauche orange s'épaissit
- Boutons CTA : fond orange plein → hover fond orange plus sombre + légère ombre
- Navigation : liens avec underline orange qui s'étend de gauche à droite au hover
- Scroll : fade-in + slide-up pour chaque section (framer-motion)

### Animation
- `fadeInUp` : opacity 0→1 + translateY 20px→0, durée 0.6s, easing ease-out
- Compteurs animés sur les chiffres clés (count-up au scroll)
- Hero : légère animation de parallaxe sur l'image de fond
- Stagger sur les grilles de cartes (délai 0.1s entre chaque carte)

### Typography System
- **Display / H1** : Barlow Condensed, 700, uppercase, letter-spacing -0.02em
- **H2** : Barlow Condensed, 600, 36-48px
- **H3** : Barlow Condensed, 600, 24-30px
- **Pré-titres / badges** : IBM Plex Sans, 600, uppercase, letter-spacing 0.15em, orange
- **Corps** : IBM Plex Sans, 400, 16-18px, line-height 1.7
- **Données/chiffres** : Barlow Condensed, 800, orange
