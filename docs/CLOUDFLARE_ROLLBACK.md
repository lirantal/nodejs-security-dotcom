# Cloudflare recovery for nodejs-security.com

Account **lirantal-web**: `72bac654168b15b354744bf1e8b6762f`. Zone `0f51b3ad1a944775176101bc121c1762`. Worker `nodejs-security-dotcom`. Only `nodejs-security.com` and `www.nodejs-security.com` belong to this cutover.

## Preferred: keep domains and restore a known-good Worker version

Initial verified production version `923ad09f-2392-4b43-9a10-8b3a6b773fe2` serves the accepted app with its existing R2 media. Retain it and later known-good production versions. Discover current command/schema with `cf cli search "deploy existing Worker version"`; deploy that version at 100% to the same Worker through the supported deployment API/CLI, preserving domains and the read-only app media binding. Smoke-test apex/www HTML, SSR discount/no-store, canonical www metadata, 404, search and an MP4 range. Never substitute a preview deployment as a production recovery version without checking its bindings/settings.

Use the verified account explicitly in every command. Credentials belong in local OAuth storage or approved CI secrets, never in this file. Coordinate source/automatic builds so they do not redeploy a broken release over recovery.

## DNS rollback is currently unavailable as a service recovery

Vercel last returned 402 DEPLOYMENT_DISABLED before cutover. Restoring its DNS targets alone would restore the outage. Resolve the Vercel provider restriction and verify its actual app/HTTPS first. Do not delete the retained Vercel project merely because Cloudflare is live.

If Vercel is healthy and an explicit rollback decision is made:

1. Coordinate the Cloudflare domain declarations and automatic deployment settings so source and account changes do not fight the rollback.
2. Re-read live DNS/domain bindings. Remove only this Worker's bindings for apex/www; inspect whether Cloudflare removes its managed AAAA records. Preserve every MX/TXT and every unrelated record or later intentional change.
3. Restore only these historical website records, with fresh confirmation against the private cutover snapshot: apex A `76.76.21.21`, www CNAME `cname.vercel-dns.com`, TTL 1 (automatic), proxied true. Those targets are historical, not evidence of current Vercel health. Exact pre-cutover records and fields are in `/workspace/work/cutover/restore-*.json` while this environment exists; retain them privately if needed.
4. Audit before/after records using exact allowed apex A/AAAA and www CNAME/AAAA pairs, then verify HTTPS and actual origin/application behavior on both hosts. Do not restore an entire old zone snapshot.

R2 bucket `nodejs-security-dotcom-media` contains only this app's immutable hash-addressed media. Do not overwrite or delete objects during rollback; older and newer Worker versions may reference them.
