// Cloudflare Web Analytics (no cookie): the public token of the site, or null to load nothing.
// Read by astro.config.mjs (content security policy), the layout and the privacy page.
// When setting a token, also change the "updated" date of the privacy page (src/views/Privacy.astro).
/** @type {string | null} */
export const analyticsToken = null;
