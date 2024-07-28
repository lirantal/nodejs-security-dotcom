---
title: Revisiting Prototype Pollution vulnerabilities in JavaScript, Disruptive Node.js 22.5.0 version get fixed, Nuxt security, and Nuxt v4.0​
author: "Liran Tal"
description: 
pubDate: 2024-07-22
slug: "revisiting-prototype-pollution-vulnerabilities-in-javascript-disruptive-node-js-22-5-0-version-get-fixed-nuxt-security-and-nuxt-v4-0"
image: ~/../public/images/newsletter/prototype-pollution.png
---

[​​Understanding and Preventing Prototype Pollution in Node.js](https://www.nodejs-security.com/blog/understanding-and-preventing-prototype-pollution-in-nodejs)​ — A short but practical walkthrough of Prototype Pollution in Node.js: what it is, how it works, and how to prevent it. Includes a real-world example <sub>nodejs-security.com</sub>

![prototype pollution](/images/newsletter/prototype-pollution.png)

## Headlines

​[​**🚧 Node.js 22.5.0 included a bug that broke many builds**​](https://nodejs.org/en/blog/release/v22.5.1) — A bug in Node.js 22.5.0 caused many CI setups to fail their npm and yarn build workflows. **Upgrade to Node.js 22.5.1 for a fix** <sub>nodejs</sub>

​[​**$ node --experimental-permission --allow-fs-write=***​](https://github.com/nodejs/node/pull/53609) — On-going discussion on the Node.js repository about verbose runtime warning when wildcards are used in filesystem trust policy <sub>github</sub>

​[​**import sqlite from 'node:sqlite'**​](https://github.com/nodejs/node/pull/53752) — SQLite is coming to a Node.js runtime version near you with initial support being merged in Node.js core <sub>github</sub>

​[​**Carlos Sousa**​](https://github.com/ada-url/ada/pull/674)​[​ **improves Node.js URL.canParse performance by 50%**​](https://github.com/ada-url/ada/pull/674) <sub>github</sub>

​[​**Yagiz Nizipli**​](https://github.com/nodejs/node/pull/53667)​[​ **with more performance magic: fs.dir 100% faster**​](https://0reg.dev/blog/electron-math) <sub>github</sub>

​
🚨 Lodash prototype pollution vulnerabilities, upgrade to >= 4.17.17 affected versions are vulnerable through the zipObjectDeep function due to improper user input sanitization in the baseZipObject function:

![lodash prototype pollution vulnerabilities](/images/newsletter/lodash-prototype-pollution.png)

​[​**Nuxt Security module celebrates 1,000,000 downloads**​](https://github.com/Baroshem/nuxt-security) — Congratulations to Jakub Andrzejewski for achieving this milestone and helping us ship secure Vue.js server-side applications <sub>github</sub>
​
![Nuxt security module](/images/newsletter/nuxt-security-module.png)


​[​**Nuxt v4.0 about to ship 🚀**​](https://github.com/nuxt/nuxt/pull/27716) — continuing with Nuxt updates, the next major version of Nuxt is getting prepared for a release <sub>github</sub>
​
​[​**Firebase + Fastify = best friends?** ​](https://lirantal.com/blog/http-webhooks-firebase-functions-fastify-practical-case-study-lemon-squeezy) — A step-by-step guide to enable HTTP webhooks on Google's Firebase platform running the Fastify framework as a Firebase function <sub>lirantal.com</sub>

## On npm

- ​[​**oxlint**​](https://github.com/oxc-project/oxc)​ - More Rust tooling for the JavaScript ecosystem, the Oxidation Compiler brings fast linters, recording 50 times faster than ESLint benchmark
- ​[​**fastify-helmet**​](https://github.com/fastify/fastify-helmet)​ - fastify-helmet helps you secure your Fastify apps by setting important security headers
- ​[​**kysely**​](https://github.com/kysely-org/kysely/releases/tag/0.27.4) 0.27.4 release 🎉 - kysely, the strongly-typed ORM with a new version and many bug fixes

## New Security Vulnerabilities

- **bootstrap** found vulnerable to [​Cross-site Scripting​](https://security.snyk.io/package/npm/bootstrap), 12 July 2024
- **hfs** found vulnerable to [​OS Command Injection​](https://security.snyk.io/package/npm/hfs), 8 July 2024    
- **llllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllll** is really the name of a [​Malicious package​](https://security.snyk.io/package/npm/llllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllll) on npm, 19 July 2024
    
## Hiring

- **Mindera** hiring for [​Backend Software Engineer, Node.js​](https://apply.workable.com/minderacraft/j/1BA8B4C207/) in 🇵🇹
- **Lattice** hiring for [​Senior Software Engineer, Node.js​](https://lattice.com/job?gh_jid=7496951002) in 🇺🇸
- **incode** hiring for [​Senior Backend Engineer, Node.js​](https://incode.com/careers/open-positions/?gh_jid=5214535004) in 🇷🇸    
- **Tipalti** hiring for [​Staff Full Stack Engineer (Node.js)](https://www.linkedin.com/jobs/view/full-stack-engineer-node-js-ai-at-tipalti-3949276903/?originalSubdomain=il)​​ in 🇮🇱
    

