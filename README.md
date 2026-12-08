# tikawa-studio.fr

Site de Tikawa Studio : Astro 7, statique, en français et en anglais, publié sur GitHub Pages.

## Travailler dessus

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # site dans dist/
npm run check      # types
npm run check:release   # refuse la mise en ligne s'il reste « À COMPLÉTER »
npm run brand      # exporte le logo : favicon, icônes, images de partage, photo de profil
npm run social     # bannières et post des réseaux sociaux (Chrome requis)
npm run pixel      # redessine la mascotte pixel (Tikawa Games) depuis sa grille
```

En local, Astro 7 lance `astro dev` en arrière-plan quand il n'a pas de terminal : `npx astro dev stop` l'arrête.

## Où sont les choses

- `src/data/games.ts` : les jeux (textes FR/EN, fiche, captures). Pour publier un jeu, remplir `storeUrls` : les boutons « Bientôt » deviennent des liens.
- `src/data/site.ts` : identité de l'éditeur et e-mail de contact des mentions légales. Le statut indique « Immatriculation en cours » : le remplacer par le SIRET une fois reçu, en français et en anglais.
- `src/assets/games/<jeu>/` : icône, bannière (`feature.png`) et captures. Astro les convertit en AVIF/WebP.
- `src/styles/tokens.css` : jetons des deux propositions de design system, chacune en clair et en sombre ; `src/styles/global.css` : composants, qui n'utilisent que ces jetons.
- `src/assets/brand/mascot.svg` : la mascotte (tasse à moustache), insérée en ligne pour suivre les couleurs de la proposition (`--m-*`). `mascot-volume.svg` : la même en volume, pour les icônes d'application et les réseaux sociaux. `mascot-pixel.svg` : la version pixel de Tikawa Games, dessinée par `tools/pixel-mascot.mjs`.
- `brand/logos/` et `brand/social/` : logos SVG (nom vectorisé) et kit réseaux sociaux. `npm run brand` génère les logos et les photos de profil 1080 px (`photo-de-profil.png`, la mascotte en volume, et celle de Tikawa Games) ; `npm run social` (Chrome requis) génère, avec les styles du site, les bannières Facebook, YouTube, X/Bluesky et LinkedIn et le visuel « Bientôt : Takitik ». `brand/` n'est pas publié.
- Captures : celles de Takitik sont découpées dans les visuels App Store que le jeu dessine lui-même (`tools/store/screenshots.tscn -- --store=ios` dans le dépôt takitik), celles de Wild Wings dans ses visuels Google Play (cadre blanc retiré).

## Les deux propositions de design system

| | Nuit Torréfiée | Matin Doux |
|---|---|---|
| Ambiance | lueurs, verre dépoli, titres larges | aéré, pastels, grandes rondeurs |
| Mode d'origine | sombre (clair : fond crème, mêmes dégradés) | clair (sombre : pastels chocolat, cuivre, sauge) |
| Titres / texte | Unbounded / Inter | Fredoka / Figtree |

Chaque proposition existe en clair et en sombre. Le site suit le réglage de l'appareil ; le bouton lune/soleil de l'en-tête change de mode, et ce choix n'est gardé que s'il diffère du réglage de l'appareil (`localStorage`, clé `theme`). Le mode est posé sur `<html>` (`data-theme`) avant l'affichage, par `themeBoot` dans `src/scripts/inline.ts`.

Pour comparer : la page `/design-system/` (non indexée) montre le logo et les quatre rendus côte à côte, et le sélecteur en bas de chaque page applique une proposition à tout le site. Un lien avec `?ds=nuit` ou `?ds=doux`, et `&theme=light` ou `&theme=dark`, ouvre le site dans ce rendu (pratique pour faire voter).

### Choisir la proposition

1. Dans `src/styles/tokens.css`, garder les deux blocs (clair et sombre) de la proposition retenue, sous `:root` et `:root[data-theme='…']`, et supprimer ceux de l'autre ; dans `src/styles/global.css`, retirer les règles `[data-ds='…']` de l'autre et le préfixe de celle gardée.
2. Supprimer `src/components/DsSwitcher.astro`, `src/data/proposals.ts`, `src/pages/design-system/`, les scripts `dsSwitch`/`dsBoot` de `src/scripts/inline.ts` et leurs appels dans `src/layouts/Base.astro`, et `showProposals` dans `src/data/site.ts`. Garder `themeBoot`, `themeSwitch` et `ThemeToggle.astro` : le mode clair/sombre reste.
3. Dans `Base.astro`, ne garder que les polices de la proposition ; désinstaller les autres paquets `@fontsource`.
4. `npm run brand -- <proposition>` puis `npm run social -- <proposition>` pour exporter les logos, l'image de partage et les bannières avec la bonne police et les bonnes couleurs.
5. Dans la page Confidentialité, retirer la phrase sur la proposition de design (seul le mode clair/sombre est encore gardé dans le navigateur).

## Mise en ligne

1. Créer le dépôt GitHub et pousser `main`.
2. Settings > Pages > Source : GitHub Actions. Le workflow `deploy.yml` construit et publie à chaque push.
3. Chez le registraire du domaine : enregistrements A vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (et AAAA `2606:50c0:8000::153` à `8003::153`), CNAME `www` vers `<compte>.github.io`.
4. Settings > Pages : domaine `tikawa-studio.fr`, puis « Enforce HTTPS ».

Le site ne pose ni cookie ni traceur et ne charge rien d'un autre domaine (polices auto-hébergées, CSP en balise meta).
