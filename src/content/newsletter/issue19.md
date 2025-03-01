---
title: "State of Node.js Performance 2024 || Web Almanac 2024 report || Command Injection Security deep-dive"
author: "Liran Tal"
description: 
pubDate: 2025-03-10
slug: "state-of-nodejs-performance-2024-web-almanac-2024-report-and-a-command-injection-security-deep-dive"
draft: false
image: ~/../public/images/newsletter/argument-injection-git-shallow-clone.png
---

## Headlines

[Web Almanac 2024 report available 🎉](https://almanac.httparchive.org/en/2024/security) - Snyk's very own Brian Clark had contributed to the Security Chapter which unfolds some interesting findings. Among them:

- ✅ TLS1.3 adoption is on the rise and makes up to 73% of all HTTPS connections.
- ✅ 27% relative increase in adoption for Content Security Policy header from prior years.
- 👎 Only 44% of first-party cookies are set with the `Secure` flag.
- 👎 Only 42% of first-party cookies are set with the `HttpOnly` flag.

[State of Node.js Performance 2024 🎉](https://nodesource.com/blog/State-of-Nodejs-Performance-2024) - Rafael Gonzaga and Lizz Parody share benchmarks for Node.js core modules (test_runner, fs, path, streams, url and others) in a head-to-head comparison of different Node.js runtime versions such as Node.js v16 performance improvements vs Node.js 18 and Node.js 20. They also uncover how the benchmark tool helps uncover performance regressions in the `zlib.deflate()` function and other insights.

![state of nodejs performance 2024](/images/newsletter/state-of-nodejs-performance-2024.png)

---

### Command Injection Security deep-dive

[Command Injection exploitation tool](https://github.com/commixproject/commix) - Commix is a tool aimed at automating command injection attacks. If you've heard about SQLMap before as automated SQL injection tool, this is the equivalent for OS command injection. Tip: [skill up on Node.js Secure Coding and Command Injection](https://www.nodejs-security.com/book/command-injection).

![commix automated command injection exploitation tool](/images/newsletter/commix-automated-command-injection-exploitation-tool.png)

[Why you shouldn't use ENV variables for secret data](https://blog.diogomonica.com//2017/03/27/why-you-shouldnt-use-env-variables-for-secret-data/) - I've already covered my own opinion about [why secrets in environment variables are bad](https://www.nodejs-security.com/blog/do-not-use-secrets-in-environment-variables-and-here-is-how-to-do-it-better) but you can get another perspective from a 2017 write-up on how the twelve-factor app methodology introduces security issues when dealing with Docker images and containers setup.

[How to Avoid Command Injection flaws in GitHub Actions](https://github.blog/security/supply-chain-security/four-tips-to-keep-your-github-actions-workflows-secure/) - The GitHub Security team had put forward a supply chain security article on security practices to follow when using GitHub Actions workflows, to mitigate command injection vulnerabilities due to misconfiguration and insecure job setup. Highly recommended read to ensure you don't fall into the same traps that other projects suffered from and resulted in CI pipelines being exploited and malicious packages being published.

The Altenergy Power Control Software, which you can imagine the critical nature of its operation, was found to be vulnerable to command injection attacks (CVE-2023-28343). In fact, up to 6 months ago a ZoomEye Internet scan revealed hundreds of open systems potentially vulnerable to active exploitation.

![command injection vulnerability in Altenergy Power Control Software](/images/newsletter/command-injection-vulnerability-altenergy-power-control-software.png)

[How to avoid Command Injection weak patterns in Node.js?](https://www.nodejs-security.com/blog/secure-javascript-coding-practices-against-command-injection-vulnerabilities) - Follow my concise write-up on secure JavaScript coding practices against Command Injection vulnerabilities.

---

On the topic of injection attacks and secure coding on Node.js, I'm excited to share this kind note from Jim Manico, the founder of Manicode Security, who had received his copy of the [Node.js Secure Coding book](https://www.nodejs-security.com/) and shared his excitement about it. Jim is a well-known security expert and author of the OWASP Secure Coding Practices Quick Reference Guide.

![Jim Manico from Manicode Security with his copy of Node.js Secure Coding](/images/newsletter/jim-manico-nodejs-secure-coding.png)

---

## 📦 On npm

npm packages:
- [ExpressoTS 3.0](https://nodeweekly.com/link/163222/0138a31752) – TypeScript framework for server-side apps.

## ❗ New Security Vulnerabilities

- **better-auth** found vulnerable to [Open Redirect](https://security.snyk.io/vuln/SNYK-JS-BETTERAUTH-8746201), 24 Feb 2025
- **@graphql-mesh/http** found vulnerable to CVE-2025-27098 [Directory Traversal](https://security.snyk.io/vuln/SNYK-JS-GRAPHQLMESHHTTP-8744682), 20 Feb 20225

## 🧠 Can you find the security vulnerability here? 

The following is a real example of insecure code from the `git-shallow-clone` npm package, which I [found vulnerable and submitted a CVE for](https://security.snyk.io/vuln/SNYK-JS-GITSHALLOWCLONE-3253853). Can you spot the security vulnerability here?

![argument injection in git-shallow-clone npm package](/images/newsletter/argument-injection-git-shallow-clone.png)


