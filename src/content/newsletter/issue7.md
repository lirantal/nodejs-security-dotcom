---
title: "Native TypeScript support in Node.js core? 2024 Node.js security initiatives, vulnerability quiz and selected npm packages"
author: "Liran Tal"
description: 
pubDate: 2024-09-02
slug: "native-typescript-support-nodejs"
draft: false
image: ~/../public/images/newsletter/express-poor-cookie-setup.png
---


​[​Poor Express Authentication Patterns in Node.js and How to Avoid Them​](https://lirantal.com/blog/poor-express-authentication-patterns-nodejs) — Reviewing several insecure defaults that are common mistakes in Express and Node.js web application framework setup and route controllers.

![express poor cookie setup](/images/newsletter/express-poor-cookie-setup.png)

## Headlines

​[​Node.js Security disclosure guide​](https://github.com/nodejs/node/blob/main/SECURITY.md) — What is considered a vulnerability in the Node.js runtime? an update to disclosing vulnerability information features The Node.js threat model.

​​[​Node.js Security initiatives selected for 2024​](https://github.com/nodejs/security-wg/issues/1255#issuecomment-2127263544) — Rafael Gonzaga shares the highlights of the security working group. This is a great opportunity to join if you are looking to contribute to open-source.

[​TC39 Type Annotations coming to Node.js?​](https://github.com/nodejs/node/pull/53725) — Marco Ippolito adds initial support for _–experimental-strip-types,_ allowing for native TypeScript code in Node.js core (also known as Type Annotations, [​originally proposed​](https://github.com/tc39/proposal-type-annotations) by Gil Tayar).

---

🧠 Quiz: can you find the vulnerability waiting-to-happen?

It is a [​Node.js data validating tutorial​](https://blog.appsignal.com/2024/06/19/how-to-perform-data-validation-in-nodejs.html), of all things, and does well to focus on performing input validation in the route controller (good job, author!), but I was missing the main keyword "NoSQL injection" through-out the entire article.

![Performing Data Validation in Node.js... can you see what's wrong without validation?](/images/newsletter/data-validation-in-nodejs.png)

---

🤔 A Node.js tutorial in 2024: importing the slow bcryptjs, mixing middleware callbacks with promises and Promise thenables (not in the screenshot)... makes me think, should we establish modern Node.js development guidelines as a semi-official proposal?

![vulnerable snippet of code from Node.js REST API tutorial](/images/newsletter/nodejs-rest-api-tutorial.png)

​[​patch-package​](https://www.npmjs.com/package/patch-package) — A tool in experienced Node.js engineers arsenal is _package-package_, an npm package that allows to easily maintain patches for upstream packages by applying git patch diffs straight in your _node_modules_ directory.


## 📦 On npm

- ​[​@fastify/vite​](https://fastify-vite.dev/)​ — Cleanly and elegantly integrate Fastify and Vite to create a minimal, low overhead, blazing fast setup for full stack monoliths.
- ​[​fastify-html​](https://github.com/mcollina/fastify-html)​ - From Matteo Collina himself — generate html in the most natural Fastify way, using template tags, layouts and the plugin system.

## ❗New Security Vulnerabilities

- **ghost** found vulnerable to [CVE-2024-43409: Improper Access Control](https://security.snyk.io/vuln/SNYK-JS-GHOST-7723929), 21 Aug 2024
- **@gurgunday/html** template engine found vulnerable to [CVE-2024-37166: Cross-site Scripting](https://security.snyk.io/vuln/SNYK-JS-GURGUNDAYHTML-7707851), 19 Aug 2024
- **directus** API and headless CMS found vulnerable to [CVE-2024-6534: Authorization Bypass](https://security.snyk.io/vuln/SNYK-JS-DIRECTUS-7689039), 16 Aug 2024
- **react-rps-boilerplate** is actually a [malicious package](https://security.snyk.io/package/npm/react-rps-boilerplate), I hope you didn't install it 😅

## 🔮 Node.js Tip of the Week

Ditch `__dirname` and its alternatives.

Node.js v20.11.0 and Node.js v21.2.0 with built-in support for `import.meta.dirname` and `import.meta.filename`.

![Node.js support for __dirname using import.meta](/images/newsletter/nodejs-import-meta-dirname.png)

## 💼 Hiring

- **Monday** hiring for [Cloud Infrastructure Security Team Lead](https://monday.com/careers/ED.741) in Tel Aviv 🇮🇱
- **Snyk** hiring for [Software Engineer - Security Intelligence](https://boards.greenhouse.io/snyk/jobs/7583170002) in Tel Aviv 🇮🇱
- **Snyk** hiring for [Full Stack Software Engineer](https://boards.greenhouse.io/snyk/jobs/6885173002) in Bucharest 🇷🇴
- **ebay** hiring for [Senior Fullstack Engineer](https://jobs.ebayinc.com/us/en/job/R0062960/Senior-Fullstack-Engineer-d-f-m) in Kleinmachnow 🇩🇪
    
---

> Most developers ignore the fact that they have the skills to debug/fix/modify their dependencies. They are not maintained by unknown demigods but by fellow developers.

— Matteo Collina, [​July 3, 2024​](https://x.com/matteocollina/status/1808532152046231911)​

---

Don’t Miss Out — Register for [NodeConf EU 2024](https://ti.to/nearform/nodeconf-eu-24) at Waterford Castle! ☀️

NodeConf EU speakers are among the best in the Node.js community, chosen for their exceptional contributions and groundbreaking work.

Here’s what you can expect:

- Cutting-Edge Talks: Explore the latest trends and best practices in Node.js.
- Hands-On Workshops: Enhance your skills with practical, interactive sessions.
- Networking Opportunities: Connect with fellow enthusiasts, industry leaders, and professionals.
- Unforgettable Fun: Enjoy a perfect balance of learning and entertainment.

![matteo collina speaker card for NodeConf EU](/images/newsletter/nodeconf-eu-2024-matteo-collina.png)