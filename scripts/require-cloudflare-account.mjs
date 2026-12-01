// Fail closed if a CI/provider environment targets any other account.
const verifiedAccountId = '72bac654168b15b354744bf1e8b6762f'; // Account: lirantal-web
if (process.env.CLOUDFLARE_ACCOUNT_ID !== verifiedAccountId) {
  throw new Error('CLOUDFLARE_ACCOUNT_ID must match the verified Cloudflare account named lirantal-web.');
}
