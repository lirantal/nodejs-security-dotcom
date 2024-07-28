---
title: Is Zero Dependency JavaScript the Future? A Security Researcher Awarded $10,000 for a Dependency Confusion Bug and Astro and Vue found vulnerable to Cross-Site Scripting (XSS)
author: "Liran Tal"
description: 
pubDate: 2024-07-29
slug: "zero-dependency-javascript-is-the-future"
image: ~/../public/images/newsletter/zero-dependency-javascript-is-the-future.png
---

[Zero Dependency JavaScript is the Future?](https://lirantal.com/blog/zero-dependency-javascript-is-the-future) — The controversy around the `axobject-query` package gave birth to a new trend in the JavaScript ecosystem: low dependency tree, focused on speed gains. This blog post explores the trend and its implications and goes all the way back to Node.js v0.4 and its role in the support matrix of some of the most popular packages in the ecosystem.

![zero dependency javascript is the future](/images/newsletter/zero-dependency-javascript-is-the-future.png)

## Node.js Security News

Given that a Security Researcher was awarded $10,000 for a Dependency Confusion security bug, it's probably a good time to review your security controls. I wrote a blog post on how to [detect and prevent dependency confusion attacks on npm](https://snyk.io/blog/detect-prevent-dependency-confusion-attacks-npm-supply-chain-security/) to help you get started.

![dependency-confusion-award-10000](/images/newsletter/dependency-confusion-award-10000.png)

[JavaScript Security Issues in Node.js Applications](https://www.nodejs-security.com/blog/javascript-security-issues-nodejs-applications) — Explores security red flags in server-side rendering and features a JSHereos 2017 edition talk by Liran Tal on the topic security headers and other security best practices.

[Rafael Gonzaga shares the nodejs-cve-checker repository](https://github.com/nodejs/nodejs-cve-checker/issues) — Tooling to help keep track of validated and confirmed CVEs that were published to NVD after a Node.js Security release.

<hr/>

## Node.js News

[Matteo Collina's Reading and Writing Node.js Streams](https://blog.platformatic.dev/a-guide-to-reading-and-writing-nodejs-streams) is a guide on the fundamentals of working with Node.js data streams from the words of the Node.js Streams working group lead himself.

Sam Saccone on X [shared](https://x.com/samccone/status/1814671357998997555) the top 25 most transitively depended on runtime packages in the npm ecosystem, which you can access via [Ecosyste.ms open data](https://packages.ecosyste.ms/open-data) and use [this query](https://gist.github.com/samccone/88c74400966e88a5219f114a1bdc87e2).

![top-25-packages-most-transitively-depended-on](/images/newsletter/top-25-packages-most-transitively-depended-on.png)

Keeping up with a low dependency footprint — an awesome advancement in Node.js runtime features means that you can swap out many surplus third-party packages for native Node.js support and reduce your reliance on direct and indirect third-party dependencies by a large sum.

A git diff, courtesy of one of my side projects:

![nodejs runtime features dependencies swap](/images/newsletter/nodejs-runtime-features-dependencies-swap.png)

## On npm

- ​[​**Arcjet**​](https://arcjet.com)​ — Arcjet adds a security layer in your server code to help developers with rate limiting, email validation and other security concerns. Arcjet supports Node.js as well as server-side rendered JavaScript via Next.js and other JavaScript runtimes (a la Bun and Hono).
- [**pkg.pkr.new**](https://github.com/stackblitz-labs/pkg.pr.new) — From StackBlitz, a new way to release packages for npm by supporting continuous preview of releases without the need to publish to npm registry directly.

## New Security Vulnerabilities

- **vue-template-compiler** found vulnerable to [​Cross-site Scripting​](https://security.snyk.io/vuln/SNYK-JS-VUETEMPLATECOMPILER-7554675), 24 July 2024
- **astro** found vulnerable to [Cross-site Scripting](https://security.snyk.io/vuln/SNYK-JS-ASTRO-7547139), 21 July 2024
    
## Hiring

- **Mindera** hiring for [​Backend Software Engineer, Node.js​](https://apply.workable.com/minderacraft/j/1BA8B4C207/) in 🇵🇹
- **Lattice** hiring for [​Senior Software Engineer, Node.js​](https://lattice.com/job?gh_jid=7496951002) in 🇺🇸
- **incode** hiring for [​Senior Backend Engineer, Node.js​](https://incode.com/careers/open-positions/?gh_jid=5214535004) in 🇷🇸
- **Tipalti** hiring for [​Staff Full Stack Engineer (Node.js)](https://www.linkedin.com/jobs/view/full-stack-engineer-node-js-ai-at-tipalti-3949276903/?originalSubdomain=il)​​ in 🇮🇱
    
