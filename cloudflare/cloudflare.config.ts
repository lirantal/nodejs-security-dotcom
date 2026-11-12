import { bindings, defineConfig } from 'cf/config';

// Account name and ID verified by authenticated account listing on 2026-11-12.
export default defineConfig({
  accountId: '72bac654168b15b354744bf1e8b6762f', // default
  worker: {
    name: 'nodejs-security-dotcom',
    entrypoint: '../dist/server/entry.mjs',
    compatibilityDate: '2026-10-01',
    compatibilityFlags: ['nodejs_compat'],
    workersDev: true,
    previewUrls: true,
    env: { ASSETS: bindings.assets() },
    assets: { htmlHandling: 'drop-trailing-slash', notFoundHandling: 'none' },
    // Domains intentionally absent until deployed-preview acceptance.
  },
});
