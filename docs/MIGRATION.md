# nodejs-security.com: Vercel to Cloudflare

## Current state — 2026-11-12

- Repository: https://github.com/lirantal/nodejs-security-dotcom (private).
- Starting main: `dd3c864d8e9292c9b566e81eafc0ed44f9e9aaeb`; migration branch: `migration/cloudflare`.
- No earlier migration branch, PR, handoff, AGENTS.md, or Cloudflare configuration was found.
- Authorized target: account **named `lirantal-web`**. Verified account ID: `72bac654168b15b354744bf1e8b6762f`; verified zone ID: `0f51b3ad1a944775176101bc121c1762`. OAuth and an exact account listing verified the ID on 2026-11-12, when the account was named `default`. The CLI auth profile name `default` is independent of the account name.
- Migrate website apex and www, subject to fresh DNS/provider inventory. Retain every other hostname, mail record, TXT record, and external service. No production domains are configured in the Worker.
- Preview accepted by the user on 2026-11-12, with authorization to deploy after their merge. PR #30 merged as `f95d40876a2fb3ae30ecd7fb61df3de0155f9f37`. Apex/www now serve the verified main Worker; final source persistence is the cutover follow-up PR. Historical pre-acceptance observations below are retained as history, not current blockers.

## Runtime and architecture

Astro 6.1.0 has static output plus five on-demand pages: `/books`, `/book/code-injection`, `/book/command-injection`, `/book/path-traversal`, `/book/essential-nodejs-security`. These read `discount_code` at request time and render checkout links/prices. A static export would change behavior.

Use Astro's Cloudflare Workers adapter 13.1.2, prerender static content in Node, build images at compile time, preserve SSR for those five pages, and serve assets through ASSETS. Adapter 13.4.0 advertised Astro 6 compatibility but required an Astro export absent from 6.1.0; it was rejected after an actual build failure. Compatibility date 2026-10-01 is supported by the installed workerd binary. No database, authentication, session use, queue, cron, webhook, or production background consumer was found. An explicit unused memory session driver prevents the adapter from provisioning an unnecessary KV namespace; adding sessions later requires a durable session design.

Preserve existing PostHog analytics and checkout destinations. The separately hosted embedded game `vulnerable-or-not.vercel.app` is retained and excluded from this migration; its fresh origin response on 2026-11-12 18:57 UTC was also HTTP 402 DEPLOYMENT_DISABLED. Website migration alone cannot repair that external app. No replacement tracking beacon, vendor changes, or purchases are authorized. Deployed static assets also ignored byte ranges (200/full 11,738,882 bytes for bytes=1000-1999), and Chromium did not decode the QuickTime source. The app now uses private R2 bucket `nodejs-security-dotcom-media` exclusively for its two inventoried video objects, with a streaming range handler and a lossless fast-start MP4 alternative for the existing article. The original MOV and its public URL are retained. No other app bucket was reused. Playback and seeking must pass on the new deployed preview before acceptance.

The path-traversal page uses server-side syntax highlighting. Local runtime tests discovered that a string theme name was unavailable in the Worker. Explicitly importing the identical Shiki theme keeps the design while registering it in the SSR bundle. Retest actual bodies, not just statuses.

## Reproducible commands

Use Node >=24 and npm >=11.10; validated environment Node 24.22.1 and npm 11.21.1 (task tooling). Preserve the committed root and cloudflare lockfiles and `.npmrc`: lifecycle scripts disabled, Git dependencies disabled, 30-day minimum package age, strict engines.

```sh
npm ci --no-audit --no-fund
npm run cf:install
npm run build:cloudflare
npm run cf:build
(cd cloudflare && ./node_modules/.bin/cf dev)
npm run check:cloudflare
```

Workers Builds restores `node_modules/.astro` before invoking the build command. The build script moves the image and Open Graph caches aside while `npm ci` clears dependencies, then restores them. Keep automatic dependency installation disabled to avoid an extra clean install. During rollout, the dashboard falls back to the previous explicit install and build commands on revisions without the script. Check the next unchanged build for restored caches, one root install and one tooling install.

`build:cloudflare` includes Astro, MDX, social images, image optimization, sitemap, Starlight/Pagefind, and assets. `cf:build` bundles the resulting server and static files from an isolated tooling directory, avoiding cf framework autodetection changing the Astro project. The cf CLI is pinned to beta.16 because beta.30 is younger than the repository's minimum package age. Wrangler is pinned to 4.150.0 in that tooling directory. Root `npm run build` retains the Vercel adapter, configuration and copy plugin for rollback.

Cloudflare commands which contact remote endpoints may need `NODE_USE_ENV_PROXY=1` with inherited proxy/CA settings. Never disable TLS verification or bypass a denied destination.

## HTTP contract and checks

- Preserve configured COEP credentialless, COOP same-origin, CORP cross-origin on static and SSR responses.
- Preserve `/business` and `/enterprise` redirects to `/security-training`; verify query strings.
- Preserve no-trailing-slash URLs, canonical domain metadata, RSS, sitemaps, generated social cards, true 404, game hydration, newsletter and Starlight search.
- Discount-sensitive responses use private/no-store. Alternate ordinary and discounted requests and verify bodies, prices/links, HEAD and cache isolation.
- Workers preview endpoints must be noindex; production must remain indexable.
- HTTP regression command: `npm run check:cloudflare -- https://EXACT-PREVIEW`.
- Browser checks: responsive navigation/theme, book hint toggle, games, real Starlight search, image/checkout links, media metadata/play/seek. Never make purchases or submit third-party forms.
- `.github/workflows/cloudflare-checks.yml` builds and runs the local HTTP suite on PRs and main/migration pushes. This workflow alone does **not** deploy previews.

## Environment and access

Selected environment `ccarenv_b64_Y2NhcmVudl8wODVkN2YwMzdkYTg4MTkxYWE0OTBkNTI5ZjJiM2U3ZQ`, observed revision 1, current readiness running/connected, network policy enforced. Cloudflare, GitHub, apex/www, workers.dev, Vercel and api.fontsource.org are permitted. Fresh GitHub authentication and repository read succeeded. Cloudflare CLI initially reported unauthenticated; device OAuth requires user completion. No API tokens are requested in chat or committed.

At 2026-11-12 18:46 UTC, both apex and www returned origin HTTP 402 with `x-vercel-error: DEPLOYMENT_DISABLED`. Proxy CONNECT succeeded. This prevents production behavior comparison and makes Vercel DNS rollback unusable until provider availability is restored. The Vercel project ID/aliases still need provider-side verification.

## Asset evidence

First complete build produced 1,010 static assets and Pagefind indexed 274 HTML documents. Largest asset: `images/blog/mastra-cve-information-exposure1.mov`, 11,738,882 bytes. No file exceeded 25 MiB; count is below the free-plan 20,000 limit. Limits retrieved 2026-11-12 from https://developers.cloudflare.com/workers/platform/limits/ (the old static-assets/platform/limits URL returned 404). Actual account plan remains unverified.

## Scoped resources and Git/PR previews — pending

The user connected SCM and created parent Worker `nodejs-security-dotcom`, primary script tag `744de87cb43a4ee0bfd8241ef62cae66`. Repository connection `6275e9f5-e18a-416f-9f8a-3f791e2f06b8` matches GitHub repository ID `623701896`, owner ID `316371`, main production branch. Managed build token is app-named; credentials remain provider-managed. Both production and preview build settings have been updated to the complete pipeline and pinned Node/npm/account ID. Preview deployment command is `npm run cf:preview`, production is `npm run cf:deploy`. No domains are attached by migration configuration.

Cloudflare zone was pending at inspection; observed nameservers still Porkbun. Private DNS snapshot `/workspace/work/dns-before-preview.json` has six records: website apex A/www CNAME plus four TXT verification records; no records mutated.

Remaining checklist (earlier prerequisites now partly completed):

1. List accounts by the exact name `lirantal-web`; record the verified ID and explicitly pin it for every account command/deployment. Do not borrow the account ID from the personal-site case study.
2. Inventory this zone's current records and Vercel project, aliases and branches. Preserve mail and unrelated origins. The user is independently changing registrar nameservers; that does not authorize website DNS cutover.
3. Verify the generated Worker and cf build locally, create only this app's parent Worker, resolve its actual primary tag, and inspect existing GitHub installation/repository grants.
4. Configure native Cloudflare Workers Builds against this repository, main as production branch, previews enabled for migration and PR events, root `/`, build command `bash scripts/cloudflare-build.sh` and `SKIP_DEPENDENCY_INSTALL=true`, production deploy `npm run cf:deploy`, preview deploy `npm run cf:preview`. Confirm exact current command schemas and managed build-token mechanism before applying. Set Node 24 and npm 11.21.1, plus the verified account ID, in both environments.
5. Trigger a real branch/PR push, inspect build/check logs, match the source SHA, collect the immutable preview URL and verify fresh access. A manual upload or local CI pass does not prove Git integration.
6. Verify whether any bot/schedule refresh exists provider-side; none was found in repository workflows. Record native event behavior rather than assuming GitHub token recursion rules.

## Acceptance evidence

| Check | Result |
| --- | --- |
| Fresh source/main/PR inventory | Passed; main matched checkout, no prior migration PR |
| Full Astro Cloudflare build | Passed after explicit theme registration; static/SSR bundles and all generation stages completed |
| cf delegated build | Passed for final server and assets, no remote deployment |
| Static asset count/size audit | Passed |
| Local SSR HTTP suite | Passed after theme fix: all five SSR routes with default/unknown/known discount sequences and HEAD, redirects/query, headers, true 404, feeds, sitemap, learning pages and games |
| Local Chromium | Passed: homepage/title, book hint interaction, Starlight search returned five results, bingo hydrated; mobile homepage width 390/390, no page errors |
| Preview indexing header | Passed locally for both static HTML and SSR with a workers.dev Host; requires deployed recheck |
| Video range/playback | Passed on immutable preview: R2 full/HEAD/ranges/validators and actual decoded MP4 playback/seek |
| Native Git/PR preview deployment | Passed: exact app SHA, build/deployment and immutable URL recorded below |
| Deployed HTTP/browser/video checks | Passed for the enumerated checks below; external-provider limits remain explicit |
| User preview acceptance | Accepted; user merged PR #30 and authorized deployment |
| Production DNS/cutover | Applied for exact apex/www names; scoped audit passed with no unexpected changes |

Update this table with exact source SHA/build/version/immutable URL after verification. Do not present local checks as deployed evidence.

## Cutover and realistic rollback

Before any mutation, read the migration skill's cutover-and-rollback reference. Capture a fresh private full DNS/domain/route/rule snapshot, re-read exact website A/AAAA/CNAME records, record only approved name/type pairs, and apply bindings only after user preview acceptance and main deployment smoke tests. Preserve MX/TXT and all unrelated records, including records sharing the apex. No wildcard routes. Audit before/after snapshots with the skill's offline DNS auditor.

Recheck Vercel availability immediately before cutover. Retained source/project is not working rollback while DEPLOYMENT_DISABLED remains. Resolve provider restrictions or obtain informed authorization for a Cloudflare-only recovery path; keep a verified known-good Worker version once available. Save an exact scoped restoration record, never restore the whole zone or intentionally retired records.

After cutover, persist approved bindings in Git, verify a normal Git-triggered production build retains them, test apex/www HTTPS and redirects/query, indexing, headers, search, errors, SSR discounts, and media; compare all DNS records. Leave Vercel and known-good Worker versions during observation.

## Current user action

OAuth and SCM connection completed. No further setup action is currently needed while automatic preview deployment is verified. Once a real deployed preview passes, review that URL and explicitly accept it before production cutover. No migration DNS action has been taken by the agent.

## Authenticated preview setup follow-up

- Verified exact account and SCM connection on 2026-11-12; source commit `c5c4a4f3d2d572df2c3cfe6a80edbbc4697f0796` triggered native Cloudflare `push_event` build `646a7754-9239-4281-ab37-5e02f7abbfa4`.
- Branch Preview ID `c5e7491a59564ecba7a91855bdd7b051`, branch `migration/cloudflare`, auto_build and auto_delete enabled; primary Worker tag remains `744de87cb43a4ee0bfd8241ef62cae66`.
- That native build completed generation, cf bundling and preview upload (deployment `ca04d9ca-daac-4f0e-a74c-0bfaeb1de5be`) but returned empty URL arrays. This is successful automation/upload, not deployed acceptance.
- Parent Worker subdomain API showed both production workers.dev and preview URLs disabled. The installed cf admin catalog lacked this setting; used documented `GET`/`POST /accounts/{account_id}/workers/scripts/{script_name}/subdomain` with existing local OAuth credential, preserving `enabled: false` and setting only `previews_enabled: true`. Account subdomain is `liran-72b`. No custom domains or DNS mutations.
- Hosting intent is already persisted as `previewUrls: true` in Cloudflare config; preview-only deploys do not apply parent hosting settings. Fresh Git deployment must now emit an immutable URL and pass remote checks.
- Both GitHub validation runs for `c5c4a4f` passed. Vercel status remains provider-account-blocked, separate from application CI.

## Video fix and immutable media inventory

- New app-only private bucket: `nodejs-security-dotcom-media`, created 2026-11-12. No public R2 domain or website DNS record was created. Two immutable hash-named keys were uploaded; they are listed with sizes, types and SHA-256 in `cloudflare/media-manifest.json`. Existing objects are not overwritten by builds.
- `cloudflare/worker.mjs` routes only those exact two public paths to `MEDIA`; all other traffic uses the existing Astro handler. Static asset routing invokes the Worker first only for these paths. No broad wildcard route was added.
- Handler streams full or single byte ranges, supports HEAD, ETag/Last-Modified, conditional requests and If-Range, returns 416 for unsupported multipart/invalid/unsatisfiable ranges, and preserves security/noindex policies. `node --test tests/media.test.mjs` exercises body/range/validator behavior; CI runs it.
- Article now references a committed H.264 MP4 (42.566667 seconds, 1654×1026), generated without re-encoding: `ffmpeg -nostdin -v error -i public/images/blog/mastra-cve-information-exposure1.mov -map 0:v:0 -c copy -movflags +faststart public/images/blog/mastra-cve-information-exposure1.mp4`. Normal builds do not require ffmpeg. The compressed video packet SHA-256 was identical for both containers: `f9fd2bf127551deb1d2795b746c6035796e18024bb8b2ce3dc318afaab681028`.
- Original MOV object: 11,738,882 bytes; MP4: 11,735,890 bytes. R2 remains read-only during builds/deployments. Regenerating media requires new object keys and manifest hashes, with prior keys retained for rollback.

## Deployed acceptance evidence — 2026-11-12

- Verified app source: `f8b8eb2d94cd9c78123f582bf15a5b79bed65b1a`.
- Native Cloudflare build: `aea4137c-38f0-4fa9-8b14-d4594bd3bf94`, `push_event`, branch `migration/cloudflare`, successful. Both GitHub push/PR validation runs passed; provider Vercel check remains account-blocked.
- Preview deployment: `6ae45a2d-b9b2-4288-b186-94bd9f45a715`.
- Immutable reviewed/tested URL: https://6ae45a2d-nodejs-security-dotcom.liran-72b.workers.dev
- Mutable branch URL: https://migration-cloudflare-nodejs-security-dotcom.liran-72b.workers.dev
- Full deployed HTTP suite passed: all five book SSR routes with ordinary/unknown/known discount requests interleaved, expected checkout codes and canonical URLs, private/no-store, HEAD; homepage, configured security headers, redirects preserving queries, true 404, RSS, sitemap, learn, newsletter and game pages.
- Chromium passed: homepage/book rendering, path-traversal hint toggle, Pagefind search yielding five results, mobile menu, saved theme after reload, hydrated bingo tile selection/counter, 390px homepage with no horizontal overflow, no page errors during the standard page checks.
- Both original MOV and new MP4 passed actual R2 HEAD/type/length, initial/middle/suffix ranges (body bytes compared with repository files), 416 unsatisfiable range, ETag 304 and matching If-Range 206. Chromium decoded MP4 metadata (42.566667 seconds, width 1654), played frames and sought to a later point from the article parent page.
- Separate `vulnerable-or-not.vercel.app` iframe could not load from its parent; direct origin returns 402 DEPLOYMENT_DISABLED. It is a retained, separate app, not a failed migration route. Do not claim that embedded game passes. Third-party analytics/YouTube/provider behavior is not fully attested by these checks; preserve their source and existing privacy behavior, and include them in manual review as relevant.
- Cloudflare zone now reports **active**, assigned nameservers izabella/nolan. Fresh six-record comparison at `/workspace/work/dns-after-preview.json` matched the before-preview snapshot for IDs, names, types, content, TTL, proxy flags, priorities, settings, comments and tags. No website/mail/verification DNS changes. Scoped Worker custom-domain listing returned no domains.
- Fresh apex/www responses at 19:47 UTC remain Vercel 402 DEPLOYMENT_DISABLED (now through the existing Cloudflare DNS proxy). Vercel is **not** usable rollback. Main Cloudflare deployment, production domain bindings, known-good production Worker version, and scoped cutover snapshot remain future work after user acceptance.
- The user has not accepted the preview. Next manual action: review the immutable URL and explicitly accept it (or report issues). No further OAuth or SCM setup is needed. Documentation-only follow-up builds do not change the tested application/media; inspect their source/build result before main merge and smoke-test the exact main deployment before domains.

## Production cutover — 2026-11-12

- User accepted the tested preview and instructed deployment after merging PR #30. Main source `f95d40876a2fb3ae30ecd7fb61df3de0155f9f37` triggered native push build `b4a4512b-f56d-4975-83a9-e4eeff9fdf98`, which passed.
- Initial verified production Worker version: `923ad09f-2392-4b43-9a10-8b3a6b773fe2`; deployment `b46708ce-c697-4fcd-9a15-f6001ffd9fb8`. Keep this real production version as a recovery point. It uses the app's existing private R2 bucket and has no preview-only state.
- Main workers.dev smoke passed HTML, SSR discount, cache, learning page, legacy redirect/query, true 404 and video range before custom domains were attached. Vercel was freshly rechecked at 20:33 UTC and still returned 402 DEPLOYMENT_DISABLED. The user's deployment instruction followed disclosure that Vercel rollback is unavailable.
- Fresh private snapshots: `/workspace/work/cutover/` contains full DNS, domain bindings, routes, relevant zone settings, Page Rules, rulesets, production deployments, exact scoped website restoration JSON, and each attachment response. This directory is disposable operational evidence; retain it privately before ending the environment if long-term access is needed.
- Zone routes and Page Rules were empty; no non-managed zone rulesets were present. Existing SSL, cache, browser TTL, HTTPS rewrite, email obfuscation and security-header settings were read and preserved.
- The domain API reported 100117 for each existing website record. Immediately re-read and compared the exact reviewed record, removed only apex A `76.76.21.21` and www CNAME `cname.vercel-dns.com`, then attached each hostname to this Worker, production enabled and custom-domain previews disabled. Apex was verified healthy before replacing www.
- Binding IDs: apex `19cd15423bf79d32a43fa1454ca97e49045b1378`; www `c184def7da4ca96a45527ab0bf7fbbba3df92b51`. Cloudflare replaced the website records with managed proxied AAAA `100::` records. No mail or TXT records were removed or changed.
- The skill's offline DNS auditor passed, permitting only apex A/AAAA and www CNAME/AAAA pairs; no unexpected differences. All four TXT verification records remain unchanged. No wildcard routes/domains or registrar changes.
- Both website hosts serve the original app with canonical URLs pointing to **https://www.nodejs-security.com**, as configured in `SITE.origin`. Do not invert this canonical preference or invent a new hostname redirect during rollback. Existing `/business` and `/enterprise` redirects retain path/query behavior.
- Source follow-up declares exactly both production domains, keeps preview URLs enabled, and disables the temporary parent workers.dev endpoint after checks. It preserves Vercel's observed HSTS `max-age=63072000` only on these two website hosts, through static headers and the routing Worker; shared zone settings and unrelated subdomains stay untouched.
- Source follow-up must pass its normal CI/preview checks and merge without bypassing repository protections. Verify its ordinary Git-triggered main deployment retains both domains, disables the temporary endpoint, preserves preview access and passes the relevant production smoke/DNS audit before reporting the workflow complete.
- Full rollback instructions: `docs/CLOUDFLARE_ROLLBACK.md`. Retain Vercel project/source during observation, but do not route users to the disabled Vercel origin. The separately hosted embedded game remains a provider outage outside this migration.

- Production HTTP probe found Cloudflare serving plaintext 200 with the zone-wide HTTPS toggle off. Preserve provider HTTPS behavior through an exact-host Worker 308 upgrade for apex/www, keeping paths/queries/methods. Run the Worker before static assets and SSR; Astro excludes prerendered routes from runtime matching and delegates static files to ASSETS without recursion. Keep unrelated hostnames and shared HTTPS/security settings intact. Targeted HTTPS policy tests accompany the fix.

- Local Wrangler explicitly uses host localhost, so declaring production domains does not make local HTTP validation simulate the production hostname and redirect before tests run. The HTTPS policy is separately exercised for both real website hosts.

- Worker-first HTTPS routing preserves raw static requests through ASSETS (including clean URLs and HEAD) and falls back to Astro for dynamic routes/errors. Legacy redirects share `data/redirects.json` with Astro because ASSETS bindings do not execute `_redirects`. Local/deployed contract checks cover legacy redirects and clean-URL query preservation.
