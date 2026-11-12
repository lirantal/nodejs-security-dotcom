// Intentionally no CLI-default fallback. Set this only after verifying the account
// named "default" with a fresh authenticated account listing.
if (!/^[a-f0-9]{32}$/.test(process.env.CLOUDFLARE_ACCOUNT_ID || '')) {
  throw new Error('Set CLOUDFLARE_ACCOUNT_ID to the verified ID of the Cloudflare account named default before deploying.');
}
