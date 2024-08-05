---
title: "Native TypeScript support in Node.js core? 2024 Node.js security initiatives, vulnerability quiz and selected npm packages"
author: "Liran Tal"
description: 
pubDate: 2024-08-17
slug: "native-typescript-support-nodejs"
draft: true
image: ~/../public/images/newsletter/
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


## On npm

- ​[​@fastify/vite​](https://fastify-vite.dev/)​ — Cleanly and elegantly integrate Fastify and Vite to create a minimal, low overhead, blazing fast setup for full stack monoliths.
- ​[​fastify-html​](https://github.com/mcollina/fastify-html)​ - From Matteo Collina himself — generate html in the most natural Fastify way, using template tags, layouts and the plugin system.

## New Security Vulnerabilities

- vue-template-compiler found vulnerable to [​Cross-site Scripting​](https://security.snyk.io/vuln/SNYK-JS-VUETEMPLATECOMPILER-7554675), 24 July 2024

## Node.js Tip of the Week

🔮 Ditch `__dirname` and its alternatives.

Node.js v20.11.0 and Node.js v21.2.0 with built-in support for `import.meta.dirname` and `import.meta.filename`.

![Node.js support for __dirname using import.meta](/images/newsletter/nodejs-import-meta-dirname.png)

## Hiring

- Mindera hiring for [​Backend Software Engineer, Node.js​](https://apply.workable.com/minderacraft/j/1BA8B4C207/) in 🇵🇹
- Lattice hiring for [​Senior Software Engineer, Node.js​](https://lattice.com/job?gh_jid=7496951002) in 🇺🇸
- incode hiring for [​Senior Backend Engineer, Node.js​](https://incode.com/careers/open-positions/?gh_jid=5214535004) in 🇷🇸
- Tipalti hiring for [​Staff Full Stack Engineer (Node.js)](https://www.linkedin.com/jobs/view/full-stack-engineer-node-js-ai-at-tipalti-3949276903/?originalSubdomain=il)​​ in 🇮🇱
    
---

> Most developers ignore the fact that they have the skills to debug/fix/modify their dependencies. They are not maintained by unknown demigods but by fellow developers.

— Matteo Collina, [​July 3, 2024​](https://x.com/matteocollina/status/1808532152046231911)​
