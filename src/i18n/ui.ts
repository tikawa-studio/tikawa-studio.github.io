export type Lang = 'fr' | 'en';
export const langs: Lang[] = ['fr', 'en'];

/** Page paths in each language. Every page has its twin in the other language. */
export const paths = {
  home: { fr: '/', en: '/en/' },
  games: { fr: '/jeux/', en: '/en/games/' },
  studio: { fr: '/studio/', en: '/en/studio/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  legal: { fr: '/mentions-legales/', en: '/en/legal-notice/' },
  privacy: { fr: '/confidentialite/', en: '/en/privacy/' },
  press: { fr: '/presse/', en: '/en/press/' },
} as const;
export type PageKey = keyof typeof paths;

export const gamePath = (lang: Lang, slug: string) => `${paths.games[lang]}${slug}/`;
export const howToPath = (lang: Lang, slug: string) => `${gamePath(lang, slug)}${lang === 'fr' ? 'comment-jouer' : 'how-to-play'}/`;

export const ui = {
  fr: {
    skip: 'Aller au contenu',
    navLabel: 'Navigation principale',
    nav: { games: 'Jeux', studio: 'Le studio', contact: 'Contact' },
    langSwitchLabel: 'Read this page in English',
    darkMode: 'Mode sombre',
    footerTagline: 'Des petits jeux mobiles pour souffler un peu, faits en France.',
    madeIn: 'Un café, une partie !',
    noTracker: 'Ce site ne pose ni cookie ni traceur.',
    footerNav: 'Liens utiles',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    press: 'Presse',
    follow: 'Suivez-moi',
    noCookie: 'Ce site ne pose aucun cookie. Les visites sont comptées sans cookie.',
    howTo: 'Comment jouer à',
    homeLink: 'Accueil de Tikawa Studio',
    soon: 'Bientôt',
    soonOn: 'Bientôt sur',
    getOn: 'Disponible sur',
    seeGame: 'Voir la fiche',
    players: 'Joueurs',
    breadcrumb: "Fil d'Ariane",
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    nav: { games: 'Games', studio: 'Studio', contact: 'Contact' },
    langSwitchLabel: 'Lire cette page en français',
    darkMode: 'Dark mode',
    footerTagline: 'Small mobile games for a little breather, made in France.',
    madeIn: 'One coffee, one game!',
    noTracker: 'This site sets no cookies and no trackers.',
    footerNav: 'Useful links',
    legal: 'Legal notice',
    privacy: 'Privacy',
    press: 'Press',
    follow: 'Follow me',
    noCookie: 'This site sets no cookies. Visits are counted without cookies.',
    howTo: 'How to play',
    homeLink: 'Tikawa Studio home',
    soon: 'Coming soon',
    soonOn: 'Coming soon to',
    getOn: 'Get it on',
    seeGame: 'See the game',
    players: 'Players',
    breadcrumb: 'Breadcrumb',
  },
} as const;
