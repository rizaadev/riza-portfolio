import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { cloudflare } from '@cloudflare/vite-plugin';

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare()],
  environments: {
    client: {
      build: {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (!id.includes('node_modules')) return undefined;
              if (id.includes('gsap') || id.includes('lenis')) return 'vendor-gsap';
              if (id.includes('motion')) return 'vendor-motion';
              if (id.includes('@phosphor-icons')) return 'vendor-icons';
              if (id.includes('cmdk') || id.includes('sonner')) return 'vendor-ui';
              return 'vendor-core';
            },
          },
        },
      },
    },
  },
});
