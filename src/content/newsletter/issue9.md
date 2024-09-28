---
title: "Command Injection intro, Node.js ESM dual support, Corepack core module outlook and StackBlitz new npm package release previewer"
author: "Liran Tal"
description: 
pubDate: 2024-09-30
slug: "command-injection-intro-nodejs"
draft: false
image: ~/../public/images/newsletter/brief-introduction-command-injection-nodejs.png
---

[​A Brief Introduction to Command Injection Basics in Node.js​](https://www.nodejs-security.com/blog/introduction-command-injection-vulnerabilities-nodejs-javascript) — If you're new to Command Injection, learn the basics of what this security vulnerability is about and the risks involved, referencing real-world incidents, and following best practices.

![brief introduction to command injection in NodeJS](/images/newsletter/brief-introduction-command-injection-nodejs.png)

## Headlines

​[​Setting the standards for ESM and CJS​](https://github.com/nodejs/package-maintenance/issues/542#issuecomment-2203064535) — A conversation on the core Node.js repository with a proposal to provide best practices for publishing npm packages with ESM and CJS compatibility.

​[​Is Corepack going away?​](https://github.com/nodejs/node/pull/51981) — If you missed a small trivia detail on Node.js - it bundles corepack, a capability to manage package managers. Yep, you read that right. Should we remove it now from Node.js core? Join in on the ongoing conversation.

​[​Learn Platformatic's AI Warp to create OpenAI powered applications​](https://blog.platformatic.dev/build-a-developer-roadmap-generator-with-openai-and-react) — This step-by-step guide goes through a React and Node.js application setup on-top of Platformatic new AI Warp scaffold project to build new GenAI powered applications with an OpenAI integration.

​[​Fastify published v5 with many updates 🎉](https://github.com/fastify/fastify/releases/tag/v5.0.0)

​[​Test your packages before publishing with pkr.pr.new ​](https://github.com/stackblitz-labs/pkg.pr.new) — StackBlitz published a new toolchain to allow for preview releases of npm packages without releasing them to the npmjs registry.

![pkg-pr-new from stackblitz](/images/newsletter/pkg-pr-new-stackblitz.png)

---

🧠 Pop quiz: is this code vulnerable to SQL injection?
A good ​discussion​ on SQL syntax, abstraction, and the impact on security:

![is this code vulnerable to SQL injection](/images/newsletter/sql-injection-code.png)

---

## On npm

- ​[​vuln-regex-detector​](https://www.npmjs.com/package/vuln-regex-detector)​ — This module lets you check a regex for vulnerability. In JavaScript, regular expressions (regexes) can be "vulnerable": susceptible to catastrophic backtracking. If your application is used on the client side, this can be a performance issue. On the server side, this can expose you to Regular Expression Denial of Service (ReDoS).
  
- ​[​git-secrets​](https://github.com/awslabs/git-secrets)​ — Prevents you from committing secrets and credentials into git repositories.

## New Security Vulnerabilities

- **rollup** CVE-2024-47068 found vulnerable to [Cross-site Scripting](https://security.snyk.io/vuln/SNYK-JS-ROLLUP-8073097), 24 September 2024
- **@directus/api** CVE-2024-46990 found vulnerable to [Server-Side Request Forgery](https://security.snyk.io/vuln/SNYK-JS-DIRECTUSAPI-8056289), 19 September 2024
- **find-my-way** CVE-2024-45813 (popular Node.js router package) found vulnerable to [Regular Expression Denial of Service](https://security.snyk.io/vuln/SNYK-JS-FINDMYWAY-8055229), 19 September 2024
- **next** CVE-2024-46982 found vulnerable to [Cache Poisoning](https://security.snyk.io/vuln/SNYK-JS-NEXT-8025427), 18 September 2024
- **@backstage/plugin-catalog-backend** CVE-2024-45815 found vulnerable to [Prototype Pollution](https://security.snyk.io/vuln/SNYK-JS-BACKSTAGEPLUGINCATALOGBACKEND-8023177), 18 September 2024

## Node.js Tip of the Week

🔮 New Node.js feature is experimental Node.js test runner capability

Now you can also include coverage reports using the Node.js native test runner with `--experimental-test-coverage`

```sh
node --experimental-test-coverage --test ./tests
```

![code coverage in nodejs](/images/newsletter/nodejs-experimental-test-coverage.png)

## Hiring

Companies hiring for Node.js / JavaScript / TypeScript roles:

- **Bun** hiring for [Developer Experience Engineer](https://apply.workable.com/oven/j/FAD66BC1D1/) in San Francisco, United States 🇺🇸
- **Snyk** hiring for [Developer Experience Engineer](https://boards.greenhouse.io/snyk/jobs/7057346002) in London, United Kingdom 🇬🇧
- **Vercel** hiring for [Developer Experience Engineer](https://vercel.com/careers/dx-engineer-next-js-us-5334854004) in Remote, United States 🇺🇸
- **NearForm** hiring for [Senior Developer](https://boards.greenhouse.io/nearform/jobs/5072287003) in Remote, Italy 🇮🇹
- **Contentful** hiring for [Senior Software Engineer - TypeScript and Node.js](https://www.contentful.com/careers/job/6277354/) in Denver, United  States 🇺🇸
- **Webflow** hiring for [Senior Software Engineer](https://echojobs.io/job/webflow-senior-software-engineer-structure-22xry) in Remote, United States 🇺🇸
- **Fireflies.ai** hiring for [Full stack Engineer](https://fireflies.freshteam.com/jobs/oDNw9BMEJec5/full-stack-engineer-integrations-team-remote) in India 🇮🇳, Turkey 🇹🇷, Singapore 🇸🇬
- **Calendly** hiring for [Staff Full stack Engineer](https://boards.greenhouse.io/calendly/jobs/7618641002) in Remote, United States 🇺🇸

---

> Node.js cannot vendor TypeScript because the latter does not offer the same LTS guarantees. You want to be in charge of updating your TypeScript version.
> Type stripping is ok, because there is a much higher chance of withstanding the test of time.

— Matteo Collina, [​July 4, 2024​](https://x.com/matteocollina/status/1808894541430202825)​
