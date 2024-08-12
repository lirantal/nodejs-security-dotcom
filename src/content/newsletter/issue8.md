---
title: "Anti-Patterns and Best Practices in Node.js configuration, Profiling Node.js, Node.js local-first Logging System, and Deno new reference API docs"
author: "Liran Tal"
description: 
pubDate: 2024-09-16
slug: "best-practices-nodejs-node-js-configuration"
draft: true
image: ~/../public/images/newsletter/
---

![config.dev json example for nodejs](/images/newsletter/config-dev-json-example-nodejs.png)

​[​Environment variables and configuration anti patterns in Node.js applications​](https://lirantal.com/blog/environment-variables-configuration-anti-patterns-node-js-applications) — Do you use `.env.development` ? or maybe `_process.env[KEY]_` ? These are just a few of regular Node.js configuration anti-patterns I see in web applications this is a long post on them.

## Headlines

​[​Best Practices for Bootstrapping a Node.js Application Configuration​](https://lirantal.com/blog/best-practices-for-bootstrapping-a-node-js-application-configuration) — A direct continuation to the above article, these are my opinionated best practices for managing configuration in Node.js applications.

​​[​Profiling Node.js Applications​](https://betterstack.com/community/guides/scaling-nodejs/profiling-nodejs-applications/) — A well-rounded step-by-step blog posts on how to use the internal Node.js profiler, DevTools, the Node.js Inspector and the _perf_ tool. Serving a good introduction to the scope of finding performance bottlenecks.

[🦖 Deno adds new Reference API docs​](https://docs.deno.com/api/deno/).

---

wow Coinbase just recently shelled $500,000 in their bug bounty program 😮💰

![coinbase paid 500,000 USD in their bug bounty program](/images/newsletter/coinbase-bug-bounty.png)

​​[​Analyzing Real-World Node.js Command Injection Examples​](https://www.nodejs-security.com/blog/securing-your-nodejs-apps-by-analyzing-real-world-command-injection-examples).

​[​errsole.js​](https://github.com/errsole/errsole.js) — An open-source and local-first logger dashboard for Node.js local development which is actually pretty genius because it's the convenient way to scour through logs instead of reading terminal output.

![errsole](/images/newsletter/errosole.png)

---

Does anyone want to take a guess on the multiple security vulnerabilities in this 2024 Node.js API REST tutorial? 🥱

![vulnerabilities in NodeJS API REST Tutorial](/images/newsletter/vulnerabilities-nodejs-api-rest-tutorial.png)

## On npm

- ​[​dotenvx​](https://dotenvx.com/)​ — A better dotenv from the creator of dotenv.
- ​[​fastify-kysely​](https://github.com/alenap93/fastify-kysely)​ — Plugin to share a common Kysely instance across Fastify.


## New Security Vulnerabilities

- vue-template-compiler found vulnerable to [​Cross-site Scripting​](https://security.snyk.io/vuln/SNYK-JS-VUETEMPLATECOMPILER-7554675), 24 July 2024

## Node.js Tip of the Week

🔮 New Node.js feature is a fancy Deno-like process permissions model - Node.js has those built in with `--experimental-permission` flag

```sh
node --env-file=.env --experimental-permission server.js
```

Here's how it looks like in practice:

![NodeJS has a Deno-like process permission-model](/images/newsletter/nodejs-experimental-permission.png)

## Hiring

- Mindera hiring for [​Backend Software Engineer, Node.js​](https://apply.workable.com/minderacraft/j/1BA8B4C207/) in 🇵🇹
- Lattice hiring for [​Senior Software Engineer, Node.js​](https://lattice.com/job?gh_jid=7496951002) in 🇺🇸
- incode hiring for [​Senior Backend Engineer, Node.js​](https://incode.com/careers/open-positions/?gh_jid=5214535004) in 🇷🇸
- Tipalti hiring for [​Staff Full Stack Engineer (Node.js)](https://www.linkedin.com/jobs/view/full-stack-engineer-node-js-ai-at-tipalti-3949276903/?originalSubdomain=il)​​ in 🇮🇱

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