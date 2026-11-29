import { defineConfig } from 'cf/config'

// Assets-only Worker serving the Astro build in ./dist.
// Deploy with `cf deploy ./dist` after `pnpm run docs`.
export default defineConfig({
  worker: {
    name: 'filecoin-docs',
    compatibilityDate: '2026-11-28',
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
    domains: ['filecoin.hugomrdias.dev'],
    workersDev: false,
    previewUrls: false,
    observability: { enabled: false },
  },
})
