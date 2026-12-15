// Studio identity, shown on the legal notice and contact pages. A field set to TODO_LEGAL
// blocks the release check (tools/check-release.mjs).
export const TODO_LEGAL = 'À COMPLÉTER';

export const site = {
  name: 'Tikawa Studio',
  url: 'https://tikawa-studio.fr',
  contactEmail: 'contact@tikawa-studio.fr',
  publisher: {
    name: 'Corentin Clouet, EI',
    /** Legal status and registration (SIRET), in each language. */
    status: { fr: 'Entrepreneur individuel (EI), SIRET 133 842 955 00014', en: 'Sole proprietor (EI), SIRET 133 842 955 00014' },
    address: '2B le Blordrais, 44260 Malville, France',
    director: 'Corentin Clouet',
  },
  host: {
    name: 'GitHub, Inc.',
    address: { fr: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis', en: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA' },
    url: 'https://pages.github.com/',
  },
};

/** The studio's accounts. null: not open yet, nothing is shown. */
const accounts: { name: string; url: string | null }[] = [
  { name: 'Facebook', url: 'https://www.facebook.com/tikawastudio' },
  { name: 'Instagram', url: 'https://www.instagram.com/tikawastudio/' },
  { name: 'YouTube', url: 'https://www.youtube.com/@tikawastudio' },
  { name: 'TikTok', url: null },
  { name: 'X', url: null },
];
export const socials = accounts.filter((a): a is { name: string; url: string } => a.url !== null);

export const hasEmail = site.contactEmail.includes('@');
