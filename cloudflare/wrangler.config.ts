import { defineWranglerConfig } from 'wrangler/experimental-config';

export default defineWranglerConfig({
  assetsDirectory: '../dist/client',
  types: { generate: false },
  // Keep local HTTP requests local even when production domains are declared.
  dev: { port: 8787, host: 'localhost' },
});
