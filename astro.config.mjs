import { defineConfig } from 'astro/config';

export default defineConfig({
  // Change this to the custom domain once one is connected.
  site: 'https://comaradotcom.github.io',
  trailingSlash: 'ignore',
  // The dev toolbar sat on top of the page while previewing.
  devToolbar: { enabled: false },
  redirects: {
    // Addresses from the old Docusaurus site.
    '/blog': '/writing',
    '/blog/welcome': '/writing/welcome',
    '/blog/re-evaluating-my-relationship-with-fear': '/writing/re-evaluating-my-relationship-with-fear',
  },
});
