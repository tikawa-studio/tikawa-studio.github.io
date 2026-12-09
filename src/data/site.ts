// Studio identity, shown on the legal notice and contact pages. A field set to TODO_LEGAL
// blocks the release check (tools/check-release.mjs).
export const TODO_LEGAL = 'À COMPLÉTER';

export const site = {
  name: 'Tikawa Studio',
  url: 'https://tikawa-studio.fr',
  contactEmail: 'contact@tikawa-studio.fr',
  publisher: {
    name: 'Corentin Clouet',
    /** Legal status and registration (SIRET once received), in each language. */
    status: { fr: 'Immatriculation en cours', en: 'Registration in progress' },
    address: 'Loire-Atlantique (44), France',
    director: 'Corentin Clouet',
  },
  host: {
    name: 'GitHub, Inc.',
    address: { fr: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis', en: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA' },
    url: 'https://pages.github.com/',
  },
};

export const hasEmail = site.contactEmail.includes('@');
