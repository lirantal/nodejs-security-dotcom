---
title: "Testing, Performance Benchmarks and Security Compliance in Node.js"
author: "Liran Tal"
description: 
pubDate: 2024-10-21
slug: "argument-injection-vulnerabilities-nodejs"
draft: false
image: ~/../public/images/newsletter/platformatic-9-pillars-for-nodejs.png
---

[The Nine Node Pillars](https://www.platformatichq.com/node-principles#radix-:RmjaH1:) - Platformatic's long-time and high tier Node.js collaborators and developers put together a _9 Principles for Doing Node.js Right in Enterprise Environments_.

![platformatic-9-pillars-for-nodejs](/images/newsletter/platformatic-9-pillars-for-nodejs.png)

## Headlines

​[​Fuzz-driven testing for slow path detection​](https://engineering.pigment.com/2024/06/27/fuzz-driven-slow-path-detection/) — Nicolas, the maintainer of `fast-check`, shows how fuzz testing, a widely-used technique in Linux kernel development and other domains, helps uncover performance issues.

​[​Proposal for The OpenJS Foundation Security Compliance Guide v1.0 ​](https://docs.google.com/document/d/1tvJYtptFXqvS4863dhPwoVmFT5Jwr_WZLralrnulCZs/edit#heading=h.2waouzm4ry8i) — Ulises Gascon is putting together an document for the Security Program Standards and seeks feedback on [​source code​](https://github.com/UlisesGascon/openjs-security-program-standards) and [​examples​](https://openjs-security-program-standards.netlify.app/).

---
​
See below a screenshot of one of the vulnerable packages I am writing about in the [​Node.js Code Injection](https://www.nodejs-security.com/book/code-injection) book, and it shows how  older major versions are more prominent than new major releases. The CSM and EJS struggle is real, and this also extends to gaps in security fixes too:

![Version-based library popularity statistics of an npm package](/images/newsletter/npm-package-version-popularity.png)

---

[How to use npm audit](https://www.nodejs-security.com/blog/how-to-use-npm-audit) - If you're totally new to security vulnerability findings from npm, this is a practical guide on how to use `npm audit` and learn about its downsides and recommended alternative.

​[​Performance-optimized Node.js Microservices?​](https://medium.com/@tamartwena/improve-node-js-api-performance-in-various-application-layers-5438ce4879ad) — In this article, seasoned JavaScript conference speaker, Tamar Twena-Stern, reviews and shares benchmark of different libraries, namely Fastify and Pino of some popular names featured.

![performance optimization benchmark for nodejs microservices](/images/newsletter/nodejs-microservices-performance-optimization.png)

## 📦 On npm

- ​[​fast-check​](https://fast-check.dev/)​ - Property-based testing for JavaScript and TypeScript by Nicolas Dubien.
- ​[​eslint-plugin-security​](https://www.npmjs.com/package/eslint-plugin-security)​ - ESLint rules for Node Security. This project will help identify potential security hotspots, but could end up finding a lot of false positives which need triage by a human.

## ❗ New Security Vulnerabilities

- **jquery-ui** found vulnerable to [​Cross-site Scripting​](https://security.snyk.io/vuln/SNYK-JS-JQUERYUI-8230415), 18 Oct 2024
- **http-proxy-middleware** found vulnerable to [Denial of Service](https://security.snyk.io/vuln/SNYK-JS-HTTPPROXYMIDDLEWARE-8229906), 18 Oct 2024
- **hono** found vulnerable to [Cross-site Request Forgery](https://security.snyk.io/vuln/SNYK-JS-HONO-8220272), 15 Oct 2024
- **astro** found vulnerable to [Cross-site Scripting](https://security.snyk.io/vuln/SNYK-JS-ASTRO-8186178), 14 Oct 2024
- **markdown-to-jsx** found vulnerable to [Cross-site Scripting](https://security.snyk.io/vuln/SNYK-JS-MARKDOWNTOJSX-6258886), 14 Oct 2024
- **jungle-db** was a [malicious package](https://security.snyk.io/vuln/SNYK-JS-JUNGLEDB-8229900) published on npm, I hope you didn't install it 😅
  
## 🔮 Node.js Tip of the Week

🔮 Ditch `minimatch` and other file globbing dependencies.

Node.js LTS (20.17.0) added experimental support for matching a path to a glob using `matchesGlob` method in the `path` module:

![NodeJS added matchesglob support for matching file paths](/images/newsletter/nodejs-matchesglob.png)

Screenshot courtesy of [@styfle​](https://x.com/styfle/status/1826310997818441893), thanks!

## 💼 Hiring

- **Bun** hiring for [Developer Experience Engineer](https://apply.workable.com/oven/j/FAD66BC1D1/) in San Francisco, United States 🇺🇸
- **Snyk** hiring for [Developer Experience Engineer](https://boards.greenhouse.io/snyk/jobs/7057346002) in London, United Kingdom 🇬🇧
- **Vercel** hiring for [Developer Experience Engineer](https://vercel.com/careers/dx-engineer-next-js-us-5334854004) in Remote, United States 🇺🇸
- **NearForm** hiring for [Senior Developer](https://boards.greenhouse.io/nearform/jobs/5072287003) in Remote, Italy 🇮🇹
- **Contentful** hiring for [Senior Software Engineer - TypeScript and Node.js](https://www.contentful.com/careers/job/6277354/) in Denver, United  States 🇺🇸
- **Webflow** hiring for [Senior Software Engineer](https://echojobs.io/job/webflow-senior-software-engineer-structure-22xry) in Remote, United States 🇺🇸
- **Fireflies.ai** hiring for [Full stack Engineer](https://fireflies.freshteam.com/jobs/oDNw9BMEJec5/full-stack-engineer-integrations-team-remote) in India 🇮🇳, Turkey 🇹🇷, Singapore 🇸🇬
- **Calendly** hiring for [Staff Full stack Engineer](https://boards.greenhouse.io/calendly/jobs/7618641002) in Remote, United States 🇺🇸
