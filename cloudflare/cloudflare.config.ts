import { bindings, defineConfig } from 'cf/config';

// Account name and ID verified by authenticated account listing on 2026-11-12.
export default defineConfig(({ isPreview }) => ({
  accountId: '72bac654168b15b354744bf1e8b6762f', // Account: lirantal-web
  worker: {
    name: 'nodejs-security-dotcom',
    entrypoint: './worker.mjs',
    compatibilityDate: '2026-10-01',
    compatibilityFlags: ['nodejs_compat'],
    workersDev: false,
    domains: isPreview ? [] : ['nodejs-security.com', 'www.nodejs-security.com'],
    previewUrls: true,
    env: { ASSETS: bindings.assets(), MEDIA: bindings.r2({ name: 'nodejs-security-dotcom-media' }) },
    assets: {
      htmlHandling: 'drop-trailing-slash', notFoundHandling: 'none',
      // Upgrade HTTP before either static assets or SSR; ASSETS fetches do not recurse.
      runWorkerFirst: true,
    },
    // Production hosts are explicit; branch previews stay on workers.dev.
  },
}));
