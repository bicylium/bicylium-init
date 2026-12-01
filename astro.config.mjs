import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bicylium.com',
  vite: {
    envPrefix: ['PUBLIC_', 'VITE_'],
  },
});
