import { defineConfig } from 'astro/config';

// Static site. `site` is a placeholder until a real domain is chosen;
// it's only used for canonical/OG URLs.
export default defineConfig({
  site: 'https://www.dailydosecoffee.co',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  image: { service: { entrypoint: 'astro/assets/services/noop' } },
});
