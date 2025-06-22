---
title: "Frontend Frameworks Vulnerabilities and Node.js Permission Model Update"
author: "Liran Tal"
description: 
pubDate: 2025-07-21
slug: "frontend-frameworks-vulnerabilities-and-nodejs-permission-model-update"
draft: false
image: ~/../public/images/newsletter/eclipse-on-nextjs-security.png
---

## Frontend frameworks vulnerabilities

Recent months have seen a surge in security vulnerabilities affecting popular frontend frameworks. Here are some notable examples:

[Eclipse on Next.js](https://zhero-web-sec.github.io/research-and-things/eclipse-on-nextjs-conditioned-exploitation-of-an-intended-race-condition) - Conditioned exploitation of an intended race-condition.

![eclipse on nextjs](/images/newsletter/eclipse-on-nextjs-security.png)

[Next.js Authorization Bypass](https://zhero-web-sec.github.io/research-and-things/nextjs-and-the-corrupt-middleware) - Next.js and the corrupt middleware: the authorizing artifact.

Even more Next.js security vulnerabilities disclosed include the following two reports: [1](https://zhero-web-sec.github.io/research-and-things/nextjs-cache-and-chains-the-stale-elixir), [2](https://zhero-web-sec.github.io/research-and-things/nextjs-and-cache-poisoning-a-quest-for-the-black-hole), all by Rachid.A (zhero), security researcher.

![nextjs authorization bypass](/images/newsletter/nextjs-authorization-bypass.png)

[Nuxt, not immune of vulnerabilities, either](https://zhero-web-sec.github.io/research-and-things/nuxt-show-me-your-payload) - Nuxt, show me your payload - a basic CP DoS.

[React-Router vulnerability](https://zhero-web-sec.github.io/research-and-things/pre-render-data-spoofing-and-cpdos-on-react-router) - Pre-render data spoofing + CPDoS. This one sheds light on CVEs without much written context yet, but it follows a former [React Router + Remix vulnerability disclosure](https://zhero-web-sec.github.io/research-and-things/react-router-and-the-remixed-path).

[Vite dev server found vulnerable](https://github.com/vitejs/vite/security/advisories/GHSA-vg6x-rcgg-rjx6) - Vite allowed any websites to send any requests to the development server and read the response due to default CORS settings and lack of validation on the Origin header for WebSocket connections. Patched versions are already available so upgrade.

---

## 🔮 Node.js Tip of the Week

**Node.js Tip of the Week:** Sweet [new permission model DX improvement](https://github.com/nodejs/node/pull/58579) providing an explicit `allow-fs-read` to app entrypoint. Thank you Rafael and Erick! ❤️

---

## ❗ New Security Vulnerabilities

- **vuetify** found vulnerable to CVE-2025-1461 [Cross-site Scripting](https://security.snyk.io/vuln/SNYK-JS-VUETIFY-10259821), 28 May 2025
- **next** found vulnerable to CVE-2025-48068 [Missing Origin Validation in WebSockets](https://security.snyk.io/vuln/SNYK-JS-NEXT-10259370), 29 May 2025
