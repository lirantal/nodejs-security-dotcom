import { bindings, defineConfig } from 'cf/config';

// Supply only the freshly verified ID of the Cloudflare account named "default".
export default defineConfig({
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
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
