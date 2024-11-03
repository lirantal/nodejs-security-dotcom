---
title: "Supply Chain Security Campaigns on npm & Node.js security audits"
author: "Liran Tal"
description: 
pubDate: 2024-11-04
slug: "supply-chain-security-campaigns-npm"
draft: false
image: ~/../public/images/newsletter/platformatic-9-pillars-for-nodejs.png
---

Major stories this week include some active supply chain security campaigns on npm:

[Lottie Player npm package compromised for crypto wallet theft](https://snyk.io/blog/lottie-player-npm-package-compromised-crypto-wallet-theft/) - Downgrade to 2.0.4 or upgrade to 2.0.8 versions of @lottiefiles/lottie-player to remediate the vulnerability. Make sure to test if you are affected

[Halloween eve sees typosquatting campaign](https://blog.phylum.io/supply-chain-security-typosquat-campaign-targeting-puppeteer-users/) - Malicious packages targeting Puppeteer, Bignum.js, and some 137 other cryptocurrency libraries.

![Halloween eve sees typosquatting campaign on npm](/images/newsletter/haloween-typosquatting-campaign.png)

[npm supply chain security leveraged to breach Fortune 500 company](https://www.landh.tech/blog/20241028-hidden-supply-chain-links/) - A security team ran a campaign to demonstrate their tool following the finding of bad practices of dependencies usage and ended up with a ping from an internal server originating from a Fortune 500 company. Super interesting deep-dive and shows the real-world impact on development teams.

![dependency confusion campaign](/images/newsletter/dependency-confusion-campaign.png)

[Sonatype disclosed counterfeit npm packages](https://www.sonatype.com/blog/counterfeit-lodash-attack-leverages-anydesk-to-target-windows-users) - On Oct 4th 2024 disclosed `lodasher`, `them4on`, `laodasher` counterfeit npm packages aimed to backdoor Windows users with a modified AnyDesk binary.

## Headlines

[Fancy an Argument Injection lab?](https://best.openssf.org/labs/argument-injection.html) - I contributed a new lab to the official OpenSSF secure coding educational resource for developers. Go check it out and learn about command injection in Node.js apps. (Of course, if you want the deep-dive check out my [Node.js Secure Coding books](https://www.nodejs-security.com/) series).

[Attacking the Node.js runtime with Path Traversal](https://www.nodejs-security.com/blog/nodejs-path-traversal-vulnerability-scanner) - How about a more offensive side of security? Check out a Node.js path traversal vulnerability scanner that is open-source and spawns fuzz testing URLs to expose mishandled file paths in Node.js based web servers.

[node-version-audit](https://github.com/lightswitch05/node-version-audit) - Node Version Audit is a convenience tool to easily check a given Node.js version against a regularly updated list of CVE exploits, new releases, and end of life dates.

![node version audit package](/images/newsletter/node-version-audit-package.png)

---
​
[Node.js receives a Security Audit](https://openjsf.org/blog/objectives-of-the-audit) - The OpenJS Foundation has secured funds to sponsor a fuzz-test security audit on the Node.js code-base, resulting in updates and fixes to the OSS-Fuzz project in support for Node.js related code. [Here is the juicy report details](https://ostif.org/wp-content/uploads/2024/09/node.jsauditreport.pdf).

[The Human Dependency Graph](https://opensauced.pizza/blog/human-dependency-graph) - This write-up offers a different perspective to think about third-party npm dependencies (and in other language ecosystems). Specifically, I like the points made about vetting maintainers of packages (considering them as humans in your dependency chain, rather than strangers). Bekah Weigel and Jordan Harband draw some insights which even if you don't fully agree with, this is worth a read.

---

## 📦 On npm

npm packages:
- [plop](https://plopjs.com/) - The modern yeoman generator, plop aims to be a modern alternative for helpful project scaffolding.
- [response-time](https://github.com/expressjs/response-time/releases/tag/2.3.3) - Response time header for Node.js web applications, often used with Express as middleware.

## ❗ New Security Vulnerabilities

- **dompurify** found vulnerable to CVE-2024-48910 [Prototype Pollution](https://security.snyk.io/vuln/SNYK-JS-DOMPURIFY-8318045), 31 Oct 2024
- **lilconfig** found vulnerable to CVE-2024-21537 [Arbitrary Code Execution](https://security.snyk.io/vuln/SNYK-JS-LILCONFIG-6263789), 30 Oct 2024
- **langchain** found vulnerable to CVE-2024-7042 [SQL Injection](https://security.snyk.io/vuln/SNYK-JS-LANGCHAIN-8310492), 29 Oct 2024

## 🧠 Can you find the security vulnerability here? 

![can you find the security vulnerability here](/images/newsletter/can-you-find-the-vulnerability-1.png)

## 💼 Hiring

- **Bun** hiring for [Developer Experience Engineer](https://apply.workable.com/oven/j/FAD66BC1D1/) in San Francisco, United States 🇺🇸
- **Vercel** hiring for [Developer Experience Engineer](https://vercel.com/careers/dx-engineer-next-js-us-5334854004) in Remote, United States 🇺🇸
- **NearForm** hiring for [Senior Developer](https://boards.greenhouse.io/nearform/jobs/5072287003) in Remote, Italy 🇮🇹
- **Contentful** hiring for [Senior Software Engineer - TypeScript and Node.js](https://www.contentful.com/careers/job/6277354/) in Denver, United  States 🇺🇸
- **Fireflies.ai** hiring for [Full stack Engineer](https://fireflies.freshteam.com/jobs/oDNw9BMEJec5/full-stack-engineer-integrations-team-remote) in India 🇮🇳, Turkey 🇹🇷, Singapore 🇸🇬
