---
title: "Express 5 with Security Fixes, Anti-Patterns in Node.js configuration, Profiling Node.js & local-first Logging System, and Deno new reference API docs"
author: "Liran Tal"
description: 
pubDate: 2024-09-16
slug: "best-practices-nodejs-node-js-configuration"
draft: false
image: ~/../public/images/newsletter/express-5-released.png
---

![Express 5 released after 10 years with security fixes](/images/newsletter/express-5-released.png)

[Express 5 released after 10 years with significant Security fixes](https://github.com/expressjs/express/releases/tag/v5.0.0) - The release includes security fixes for Express and its related utilities (the `body-parser` npm package and others), features the establishment of a Security WG, a Threat Model and welcomes discussions for [Express Forward](https://github.com/expressjs/discussions/issues/160).

## Headlines

![config.dev json example for nodejs](/images/newsletter/config-dev-json-example-nodejs.png)

​[​Environment variables and configuration anti patterns in Node.js applications​](https://lirantal.com/blog/environment-variables-configuration-anti-patterns-node-js-applications) — Do you use `.env.development` ? or maybe `_process.env[KEY]_` ? These are just a few of regular Node.js configuration anti-patterns I see in web applications this is a long post on them.

​[​Best Practices for Bootstrapping a Node.js Application Configuration​](https://lirantal.com/blog/best-practices-for-bootstrapping-a-node-js-application-configuration) — A direct continuation to the above article, these are my opinionated best practices for managing configuration in Node.js applications.

​​[​Profiling Node.js Applications​](https://betterstack.com/community/guides/scaling-nodejs/profiling-nodejs-applications/) — A well-rounded step-by-step blog posts on how to use the internal Node.js profiler, DevTools, the Node.js Inspector and the _perf_ tool. Serving a good introduction to the scope of finding performance bottlenecks.

[Deno 🦖 adds new Reference API docs​](https://docs.deno.com/api/deno/) - Clearly states Deno APIs, Web APIs, and Node.js APIs as reference documentation for Deno developers.

---

wow Coinbase just recently shelled $500,000 in their bug bounty program 😮💰

![coinbase paid 500,000 USD in their bug bounty program](/images/newsletter/coinbase-bug-bounty.png)

​​[​Analyzing Real-World Node.js Command Injection Examples​](https://www.nodejs-security.com/blog/securing-your-nodejs-apps-by-analyzing-real-world-command-injection-examples).

​[​errsole.js​](https://github.com/errsole/errsole.js) — An open-source and local-first logger dashboard for Node.js local development which is actually pretty genius because it's the convenient way to scour through logs instead of reading terminal output.

![errsole](/images/newsletter/errosole.png)

---

🧠 Quiz: Does anyone want to take a guess on the multiple security vulnerabilities in this 2024 Node.js API REST tutorial? 🥱

![vulnerabilities in NodeJS API REST Tutorial](/images/newsletter/vulnerabilities-nodejs-api-rest-tutorial.png)

## 📦 On npm

- ​[redbird](https://www.npmjs.com/package/redbird)​ — A reverse proxy for Node.js.
- ​[​fastify-kysely​](https://github.com/alenap93/fastify-kysely)​ — Plugin to share a common Kysely instance across Fastify.


## New Security Vulnerabilities

- express found vulnerable to [​Cross-site Scripting​](https://security.snyk.io/vuln/SNYK-JS-EXPRESS-7926867) 10 September 2024
- body-parser (Express related) found vulnerable to [Denial of Service](https://security.snyk.io/vuln/SNYK-JS-BODYPARSER-7926860) 10 September 2024
- express found vulnerable to [Open Redirect](https://security.snyk.io/vuln/SNYK-JS-EXPRESS-6474509) 26 March 2024
- dset found vulnerable to [Prototype Pollution](https://security.snyk.io/vuln/SNYK-JS-DSET-7116691) 10 September 2024

FAQ: [What is Prototype Pollution?](https://www.nodejs-security.com/blog/understanding-and-preventing-prototype-pollution-in-nodejs)

## 🔮 Node.js Tip of the Week

New Node.js feature is a fancy Deno-like process permissions model - Node.js has those built in with `--experimental-permission` flag

```sh
node --env-file=.env --experimental-permission server.js
```

Here's how it looks like in practice:

![NodeJS has a Deno-like process permission-model](/images/newsletter/nodejs-experimental-permission.png)

## 💼 Hiring

- **Riverside.fm** hiring for [Application Security Architect](https://careers.riverside.fm/careers/application-security-architect) in Israel 🇮🇱
- **Riverside.fm** hiring for [Senior Backend Engineer](https://careers.riverside.fm/careers/senior-backend-developer-platform-team) in Israel 🇮🇱
- **Snyk** hiring for [TypeScript & Go Senior Software Engineer](https://boards.greenhouse.io/snyk/jobs/7626316002) in Boston 🇺🇸
- **Snyk** hiring for [TypeScript & Go Software Engineer](https://boards.greenhouse.io/snyk/jobs/7626320002) in Boston 🇺🇸

---

> general pattern for writing memory leak tests for specific functions/code
> 
> 1. do a thing N times;  
> 2. run GC;  
> 3. record RSS;  
> 4. do a thing N times again, 100 or 1000 times;  
> 5. run GC;  
> 6. record RSS;  
> 7. If RSS at end - start > 5 MB or so, it leaks[​​  
​
— Jarred Sumner, ​[​July 6, 2024​](https://x.com/jarredsumner/status/1809443982046556419)​