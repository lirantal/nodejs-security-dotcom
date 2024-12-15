---
title: "Okta's security incident and Solana's Supply Chain Attacks, Arcjet Security Headers tool, OpenSSF npm security best practices and impressions on AI Security with GitHub Copilot"
author: "Liran Tal"
description: 
pubDate: 2024-12-16
slug: "okta-security-incident-solana-supply-chain-attacks-arcjet-security-headers-tool"
draft: false
image: ~/../public/images/newsletter/solana-web3-js-malicious-supply-chain-attack.png
---

Happy Early Christmas 🎄🎅🎁! I hope you're enjoying the holiday season and the festive spirit. This week I have some interesting stories to share with you, from supply chain attacks to security headers and AI security. Let's dive in!

![solana web3.js library malicious supply chain security compromise ](/images/newsletter/solana-web3-js-malicious-supply-chain-attack.png)

[Supply Chain Attack Detected in Solana's web3.js Library @solana/web3.js](https://socket.dev/blog/supply-chain-attack-solana-web3-js-library) - Solana's Web3.js library, **downloaded more than 350,000 times a week**, was found to be compromised in a supply chain attack with two versions of the npm package 1.95.6 and 1.95.7 published to the npm registry and included malicious code to drain user's cryptocurrency wallets by stealing their private keys. 

[Usernames longer than 52 characters slide through login at Okta!](https://www.nodejs-security.com/blog/okta-bcrypt-security-incident-bun-nodejs) - If you think managing passwords is a solved problem then just look at Okta, the auth and identity management giant, with the story of broken access control. 

## Headlines

[Security headers, set and forget with Nosecone](https://blog.arcjet.com/nosecone-a-library-for-setting-security-headers-in-next-js-sveltekit-node-js-bun-and-deno/) - A new open source project from Arcjet is nosecone, a modern package replacement to `helmt` that works with Node.js, Bun, Deno and other metaframeworks and provides you with sane security defaults out of the box. Here's the Node.js usage example:

![security headers with nosecone from arcjet](/images/newsletter/nosecone-arcjet.png)

Oh by the way, I wrote a book about [Learning HTTP Security Headers](https://www.nodejs-security.com/books) if you want to dive deeper into web security and hands-on practical skills concerning CORS, CSP, HSTS, Cookie Security and more.

![Web Security: Learning HTTP Security Headers](/images/newsletter/learning-http-security-headers.png)

[OpenSSF npm security best practices guide](https://github.com/ossf/package-manager-best-practices/blob/main/published/npm.md#readme) - A helpful set of practices to follow and to which I contributed as part of OpenSSF's [Best Practices for Open Source Developers](https://github.com/ossf/wg-best-practices-os-developers) working group.

---
​
[Exploiting Number Parsers in JavaScript](https://logicalhunter.me/exploiting-number-parsers-in-javascript/) - Borna Nematzadeh shares his research on security tests and exploitation and prevention scenarios when working with numbers in JavaScript.

[Manuel Spigolon lessons on how to avoid events data loss due to Node.js services downtime](https://backend.cafe/resume-data-replication-in-postgres-and-nodejs) - Manuel focuses explicitly on data replication based on a PostgreSQL database and the special-purpose`pg_replication_slots` view.

---

On AI Security... My latest experience with GitHub Copilot - when your GenAI tool gaslights you into thinking this is secure coding convention 😅

![GitHub Copilot autosuggests insecure code](/images/newsletter/github-copilot-insecure-code.png)

---

## 📦 On npm

[deno](https://www.npmjs.com/package/deno) - Yes, that's the official Deno runtime package on npm, that you can now install as easy as `npm install -g deno` and start running Deno scripts and applications. This is possible after it took Ryan Dahl [5.5 years to get this package name](https://x.com/rough__sea/status/1867283395421908996) ;-)

## ❗ New Security Vulnerabilities

- **discord-json-scaller** found to be a [malicious package](https://security.snyk.io/vuln/SNYK-JS-DISCORDJSONSCALLER-8496746), 12 Dec 2024
- **angular-expressions** found vulnerable to CVE-2024-54152 [prototype pollution](https://security.snyk.io/vuln/SNYK-JS-ANGULAREXPRESSIONS-8496390), 10 Dec 2024
- **nanoid** found vulnerable to CVE-2024-55565 [improper input validation](https://security.snyk.io/vuln/SNYK-JS-NANOID-8492085), 9 Dec 2024

## 💼 Hiring

- **ClickUp** opening for [Senior Backend Engineer, Data Platform](https://boards.greenhouse.io/clickup/jobs/4959780004) in Poland 🇵🇱 
- **Infisical** is hiring for [FullStack Engineer, Node.js & TS](https://www.ycombinator.com/companies/infisical/jobs/vh2CVJc-full-stack-engineer-remote) in Remote 🌎
- **Entro Security** is hiring for [Backend Engineer – NodeJS](https://entro.security/career/backend-engineer-nodejs/) in Tel Aviv 🇮🇱
- **Snyk** is hiring for multiple seniority level roles in **Software Engineer** in Tel Aviv, London, Boston, and Remote 🌍 - reply to this email and ask me about the open positions 👋

## 🚀 Bun Security

Ready to expand your backend skills beyond Node.js?

My new course, [Bun Security Essentials](https://www.bunsecurity.dev), now launched in early pre-sale access! Learn how to secure your Bun backend applications with hands-on exercises and practical examples.

![bun security essentials - book and course holiday season sale](/images/newsletter/bun-security-essentials.png)