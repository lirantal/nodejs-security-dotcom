---
title: "NPM Supply Chain Security || Prisma ORM Security || Fun Node.js Security Challenges"
author: "Liran Tal"
description: 
pubDate: 2025-02-24
slug: "npm-supply-chain-security-prisma-orm-security-fun-nodejs-security-challenges"
draft: false
image: ~/../public/images/newsletter/ghtml-xss-vulnerability.png
---

## Headlines

[I found a vulnerability in ghtml](https://security.snyk.io/vuln/SNYK-JS-GHTML-7244619) - This finding is for an XSS attack vector for `ghtml` and `@gurgunday/html` which are npm packages proposing to be a fast JavaScript template engine. I recommend deep-diving into the vulnerability report if you want to learn about Cross-site Scripting in HTML templating engines 🕵️‍♀️

![ghtml XSS vulnerability](/images/newsletter/ghtml-xss-vulnerability.png)

[npm binary planting](https://www.alxndrsn.com/2024-08-01-npx-binary-confusion/) - A come back from a security issue reported to the npm team back at 2019, demonstrating how unsuspecting developers can be tricked to install malicious packages when trying to execute scripts with `npx <bin-script-name>` such as with popular cases citing Vue.js (`npx vue-cli-service`), pm2 (`npx pm2-runtime`) and others.

[Breaking down the Node.js sandbox bypass CVE-2023-30587](https://blog.pixee.ai/breaking-down-the-nodejs-sandbox-bypass-cve-2023-30587) - A write-up that demonstrates long-time security researcher [Matt Austin](https://x.com/mattaustin) bypassing of Node.js own permission policies. Matt cleverly thinks outside of the (sand)box and reaches out to the Debugger capabilities that Node.js ships it, in order to workaround the limitations set by the permission policy.

![breaking down nodejs sandbox bypass CVE-2023-30587](/images/newsletter/breaking-down-nodejs-sandbox-bypass-cve-2023-30587.png)
---
​
[NPM Ignore Scripts Best Practices](https://www.nodejs-security.com/blog/npm-ignore-scripts-best-practices-as-security-mitigation-for-malicious-packages) - Learn about the npm `ignore-scripts` flag and how to use it to prevent the execution of arbitrary commands from malicious npm packages.

[Time-based attacks in Prisma ORM](https://www.elttam.com/blog/plorming-your-primsa-orm/#content) - Services that are vulnerable to TOCTOU attacks mean that they can leak information that would then allow to disclose sensitive information. This deep-dive article from elttam provides a detailed exploration of time-based ORM leaks found in the popular open-source Prisma project.

[How to exploit an API using prototype pollution](https://danaepp.com/how-to-exploit-an-api-using-prototype-pollution) - From Dana Epp's security blog, here's a hands-on demonstration of the dangers prototype pollution vulnerabilities hold on Node.js API servers.

[How to Get a Perfect Deep Copy in JavaScript?](https://webdeveloper.beehiiv.com/p/get-perfect-deep-copy-javascript) - An experiment by Zachary Lee, who goes through the basics of shallow copies and proposes a method that cleverly uses `Reflect.ownKeys(obj)` to perform a deep clone without being susceptible to `prototype pollution` security vulnerabilities.

---

## 🔮 Node.js Tip of the Week

**Node.js Tip of the Week:** Node.js permission model Fancy some Deno-like process permissions? Node.js has those built in with `--experimental-permission` flag.

![nodejs tip of the week - permission model](/images/newsletter/nodejs-tip-of-the-week-permissions.png)

---

A sincere thank you to [Gal Weizman](https://x.com/WeizmanGal), IDF Elite Computer Intelligence Unit graduate and Web Security expert at MetaMask for the kind words and support of my [Node.js Secure Coding books](https://www.nodejs-security.com/).

![Gal Weizman web security expert at MetaMask recommends Node.js Secure Coding books](/images/newsletter/gal-weizman-metamask-recommends-nodejs-secure-coding-books.png)

---

## 📦 On npm

npm packages:
- [response-time](https://github.com/expressjs/response-time/releases/tag/2.3.3) - Response time header for Node.js web applications, often used with Express as middleware.
- [ts2esm](https://github.com/bennycode/ts2esm) - Benny's Neugebauer's project to help developers transform their CommonJS projects into ESM.

## ❗ New Security Vulnerabilities

- **@directus/api** found vulnerable to CVE-2025-27089 [Incorrect Authorization](https://security.snyk.io/vuln/SNYK-JS-DIRECTUSAPI-8738176), 19 Feb 2025
- **@octokit/endpoint** found vulnerable to CVE-2025-25285 [Regular Expression Denial of Service (ReDoS)](https://security.snyk.io/vuln/SNYK-JS-OCTOKITENDPOINT-8730856), 14 Feb 2025

## 🧠 Can you find the security vulnerability here? 

A friendly bug hunter I follow shared the following code snippet from their research - can you spot the vulnerability? can you suggest the exploit payload?

![can you find the security vulnerability here](/images/newsletter/can-you-find-the-vulnerability-2.png)
