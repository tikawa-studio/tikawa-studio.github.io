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
```

En local, Astro 7 lance `astro dev` en arrière-plan quand il n'a pas de terminal : `npx astro dev stop` l'arrête.

## Où sont les choses

- `src/data/games.ts` : les jeux (textes FR/EN, fiche, captures). Pour publier un jeu, remplir `storeUrls` : les boutons « Bientôt » deviennent des liens.
- `src/data/site.ts` : identité de l'éditeur et e-mail de contact des mentions légales. Le statut indique l'EI et le SIRET, en français et en anglais.
- `src/assets/games/<jeu>/` : icône, bannière (`feature.png`) et captures. Astro les convertit en AVIF/WebP.
- `src/styles/tokens.css` : jetons du design system Nuit Torréfiée, en sombre et en clair ; `src/styles/global.css` : composants, qui n'utilisent que ces jetons.
- `src/assets/brand/mascot-gamer.svg` : la mascotte gamer, marque de Tikawa Games. Les autres expressions sont dans `brand/mascotte/`.
- `src/assets/brand/mascot.svg` : la mascotte (tasse à moustache), insérée en ligne pour suivre les couleurs du thème (`--m-*`). `mascot-volume.svg` : la même en volume, pour les icônes d'application et les réseaux sociaux.
- `brand/logos/` et `brand/social/` : logos SVG (nom vectorisé) et kit réseaux sociaux. `npm run brand` génère les logos et les photos de profil 1080 px (`photo-de-profil.png`, la mascotte en volume, et celle de Tikawa Games) ; `npm run social` (Chrome requis) génère, avec les styles du site, les bannières Facebook, YouTube, X/Bluesky et LinkedIn et le visuel « Bientôt : Takitik ». `brand/` n'est pas publié.
- Captures : celles de Takitik sont les écrans du jeu seuls, 900 × 1958 : dans le dépôt takitik, enregistrer `screen_view` au lieu de l’affiche dans `tools/store/screenshots.gd`, le temps de la capture (l’écran y est penché, il ne se découpe plus) ; ses bannières sont celles de Google Play. Celles de Wild Wings sont découpées dans ses visuels Google Play (cadre blanc retiré). La carte et la boutique de Wild Wings sont des captures brutes (`tools/store_screens.tscn -- --size=920x1480 --shots=map,shop`, rognées à 909 × 1469). Celles de Kategorik sont aussi les écrans du jeu seuls, 1017 × 2213 : dans le dépôt solitaire, enregistrer `screen_view` (écran de 720 × 1567) au lieu de l’affiche dans `tools/store/screenshots.gd`, le temps de la capture ; la « Grande taille » (`Settings.large = true`) et les règles sont ajoutées de la même façon, la bannière de chaque langue est celle de Google Play. Celles de Yams Tikawa sont les écrans du jeu seuls, 1017 × 2213, tirés de la même façon du dépôt yams (écran de 720 × 1567, `main.current.offset_top = 70`), règles du yams en français et du Yatzy en anglais ; ses bannières sont celles de Google Play. Pour que l’encoche du téléphone dessiné ne cache pas le haut de l’écran, garder une marge : `TOP_BAND` à 0,045 pour Takitik et Kategorik (le temps de la capture).

## Le design system : Nuit Torréfiée

Lueurs caramel et violettes, verre dépoli, titres larges (Unbounded) et texte en Inter. Sombre par défaut ; le mode clair garde les mêmes dégradés sur un fond crème.

Le site suit le réglage de l'appareil ; le bouton lune/soleil de l'en-tête change de mode, et ce choix n'est gardé que s'il diffère du réglage de l'appareil (`localStorage`, clé `theme`). Le mode est posé sur `<html>` (`data-theme`) avant l'affichage, par `themeBoot` dans `src/scripts/inline.ts`. Un lien avec `?theme=light` ou `?theme=dark` ouvre le site dans ce mode.

- Les jetons (couleurs, rayons, polices, ombres) sont dans `src/styles/tokens.css` : le sombre sous `[data-theme='dark']` (et sans `data-theme`), le clair sous `[data-theme='light']`, qui ne change que les couleurs. Les composants de `src/styles/global.css` n'utilisent que ces jetons.
- La page `/design-system/` (non indexée) montre le logo, la palette et les règles dans les deux modes. Ses valeurs sont dans `src/data/proposals.ts` ; les recopier si un jeton change.
- `npm run brand` et `npm run social` exportent les logos, l'image de partage et les bannières dans ce thème.

## Réseaux, presse, liens courts et mesure

- `src/data/site.ts` : les comptes du studio (`null` tant qu'un compte n'est pas ouvert), affichés en pied de page, sur Contact, sur Presse et dans les données structurées.
- `src/data/howto.ts` : les pages « Comment jouer », écrites d'après l'écran des règles de chaque jeu.
- `/presse/` et `/en/press/` : fiche du studio, jeux, logos de `brand/logos/` et captures.
- `/go/flyer/`, `/go/instagram/`, etc. : liens courts qui renvoient à la fiche de Takitik. Ne pas les retirer : des QR codes imprimés pointeront dessus.
- `src/data/analytics.mjs` : jeton public Cloudflare Web Analytics (sans cookie). `null` par défaut : rien n'est chargé. Avec un jeton, la politique de sécurité, le pied de page et la page Confidentialité suivent tout seuls.

## Mise en ligne

1. Créer le dépôt GitHub et pousser `main`.
2. Settings > Pages > Source : GitHub Actions. Le workflow `deploy.yml` construit et publie à chaque push.
3. Chez le registraire du domaine : enregistrements A vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (et AAAA `2606:50c0:8000::153` à `8003::153`), CNAME `www` vers `<compte>.github.io`.
4. Settings > Pages : domaine `tikawa-studio.fr`, puis « Enforce HTTPS ».

Le site ne pose aucun cookie et ne charge rien d'un autre domaine tant que le jeton de mesure est `null` (polices auto-hébergées, CSP en balise meta).
