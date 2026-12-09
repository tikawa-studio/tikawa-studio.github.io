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
} as const;
export type PageKey = keyof typeof paths;

export const gamePath = (lang: Lang, slug: string) => `${paths.games[lang]}${slug}/`;

export const ui = {
  fr: {
    skip: 'Aller au contenu',
    navLabel: 'Navigation principale',
    nav: { games: 'Jeux', studio: 'Le studio', contact: 'Contact' },
    langSwitchLabel: 'Read this page in English',
    darkMode: 'Mode sombre',
    footerTagline: 'Des jeux mobiles à partager en famille, faits en France.',
    madeIn: 'Un café, une partie !',
    noTracker: 'Ce site ne pose ni cookie ni traceur.',
    footerNav: 'Liens utiles',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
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
    footerTagline: 'Mobile games to share with family, made in France.',
    madeIn: 'One coffee, one game!',
    noTracker: 'This site sets no cookies and no trackers.',
    footerNav: 'Useful links',
    legal: 'Legal notice',
    privacy: 'Privacy',
    homeLink: 'Tikawa Studio home',
    soon: 'Coming soon',
    soonOn: 'Coming soon to',
    getOn: 'Get it on',
    seeGame: 'See the game',
    players: 'Players',
    breadcrumb: 'Breadcrumb',
  },
} as const;
