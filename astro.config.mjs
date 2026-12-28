// @ts-check
import react from '@astrojs/react';
import icon from 'astro-icon';
import { defineConfig } from 'astro/config';

import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
    site: 'https://freitasdev.com.br',
    prefetch: {
        prefetchAll: true
    },
    redirects: {
        '/projects': '/#projetos',
        '/contact': '/#contato'
    },
    integrations: [icon(), react(), tailwind({
      applyBaseStyles: false,
    })],
});
