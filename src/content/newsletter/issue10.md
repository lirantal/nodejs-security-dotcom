---
title: "Argument injection vulnerabilities, Node.js security compliance guide, and fuzz testing for JavaScript"
author: "Liran Tal"
description: 
pubDate: 2024-10-14
slug: "argument-injection-vulnerabilities-nodejs"
draft: true
image: ~/../public/images/newsletter/blamer-npm-package-on-snyk-advisor.png
---

<TBD Headline>

## Headlines

​[​Pointer compression in Node.js​](https://github.com/nodejs/TSC/issues/790) — Anna Henningsen calls for community feedback on a potential new source of performance and memory improvements for the Node.js runtime coming all the way from V8 engine.

​[​Fuzz-driven slow path detection​](https://engineering.pigment.com/2024/06/27/fuzz-driven-slow-path-detection/)​[​ ​](https://engineering.pigment.com/2024/06/27/fuzz-driven-slow-path-detection/) — Nicolas, the maintainer of fast-check, shows how fuzz-testing, a widely-used technique in kernel development and other domains, helps uncover performance issues.

​[​Proposal for The OpenJS Foundation Security Compliance Guide v1.0 ​](https://docs.google.com/document/d/1tvJYtptFXqvS4863dhPwoVmFT5Jwr_WZLralrnulCZs/edit#heading=h.2waouzm4ry8i) — Ulises Gascon is putting together an implementation of for the Security Program Standards and seeks feedback on [​source code​](https://github.com/UlisesGascon/openjs-security-program-standards) and [​example​](https://openjs-security-program-standards.netlify.app/).

---
​
See below a screenshot of one of the vulnerable packages I am writing about in the [​Node.js Code Injection](https://www.nodejs-security.com/book/code-injection) book, and it shows how  older major versions are more prominent than new major releases. The CSM and EJS struggle is real (but also really affects security fixes too):

![Version-based library popularity statistics of an npm package](/images/newsletter/npm-package-version-popularity.png)

---

​[​Performance-optimized Node.js Microservices?​](https://medium.com/@tamartwena/improve-node-js-api-performance-in-various-application-layers-5438ce4879ad) — In this article, regular JS conference speaker, Tamar Twena-Stern, reviews and shares benchmark of different libraries, namely Fastify and Pino are easily featured.

![performance optimization benchmark for nodejs microservices](/images/newsletter/nodejs-microservices-performance-optimization.png)

## On npm

- ​[​fast-check​](https://fast-check.dev/)​ - Property-based testing for JavaScript and TypeScript by Nicolas Dubien.
- ​[​eslint-plugin-security​](https://www.npmjs.com/package/eslint-plugin-security)​ - ESLint rules for Node Security. This project will help identify potential security hotspots, but could end up finding a lot of false positives which need triage by a human.

## New Security Vulnerabilities

- vue-template-compiler found vulnerable to [​Cross-site Scripting​](https://security.snyk.io/vuln/SNYK-JS-VUETEMPLATECOMPILER-7554675), 24 July 2024
  
## Node.js Tip of the Week

🔮 Ditch `minimatch` and other file globbing dependencies.

Node.js LTS (20.17.0) added experimental support for matching a path to a glob using `matchesGlob` method in the `path` module:

![NodeJS added matchesglob support for matching file paths](/images/newsletter/nodejs-matchesglob.png)

Screenshot courtesy of [@styfle​](https://x.com/styfle/status/1826310997818441893), thanks!

## Hiring

- Mindera hiring for [​Backend Software Engineer, Node.js​](https://apply.workable.com/minderacraft/j/1BA8B4C207/) in 🇵🇹
- Lattice hiring for [​Senior Software Engineer, Node.js​](https://lattice.com/job?gh_jid=7496951002) in 🇺🇸
- incode hiring for [​Senior Backend Engineer, Node.js​](https://incode.com/careers/open-positions/?gh_jid=5214535004) in 🇷🇸
- Tipalti hiring for [​Staff Full Stack Engineer (Node.js)](https://www.linkedin.com/jobs/view/full-stack-engineer-node-js-ai-at-tipalti-3949276903/?originalSubdomain=il)​​ in 🇮🇱
    
