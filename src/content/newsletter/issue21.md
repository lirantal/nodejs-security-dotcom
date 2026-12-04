---
title: "Supply Chain Attacks, SSRF Vulnerabilities, and a Fastify Mini-Course"
author: "Liran Tal"
description: 
pubDate: 2025-03-17
slug: "supply-chain-attacks-ssrf-vulnerabilities-and-a-fastify-mini-course"
tags: ["supply chain security", "SSRF", "npm", "fastify"]
categories: ['supply chain security newsletter']
draft: false
image: ~/../public/images/newsletter/support-for-nodejs-config-file.png
---

## Headlines

(NPM Leaderboard](https://www.npmleaderboard.org/) - Seeks to be a developer's go-to leaderboard of npm packages most commonly used by the community, demonstrating trends and growth in the JavaScript ecosystem.

[Learn from Capital One Breach in 2019 with a Hands-on SSRF Guide](https://nodejs-security-dotcom-git-main-liran-tals-projects.vercel.app/blog/introduction-to-ssrf-bypasses-and-denylist-failures) - In 2019, a Capital One breach exposed 100 million customer records due to a Server-Side Request Forgery (SSRF) vulnerability. I've put together a helpful guide to teach you how some patterns like denylists aren't enough to protect against SSRF attacks.

Recent exploitation data from GreyNoise in 2025 shows a sharp increase in SSRF attacks across ~ 400 unique IPs that have been observed actively exploiting 10 SSRF-related CVEs:

![SSRF attacks in the wild](/images/newsletter/ssrf-attacks-in-the-wild.png)

[Taxonomy of Attacks on Open-Source Software Supply Chains](https://arxiv.org/pdf/2204.04008) - Research from 2022 attempts to identify what is a comprehensive list of general attack
vectors on OSS supply chains and which general safeguards exist, and which attack vectors do they address? Interesting read and highly recommended deep-dive

![open source supply chain safe guards](/images/newsletter/open-source-supply-chain-safe-guards.png)

---

[I disclosed a Command Injection Vulnerability in interactive-git-checkout](https://nodejs-security-dotcom-git-main-liran-tals-projects.vercel.app/blog/command-injection-vulnerability-in-interactive-git-checkout) - Haven't seen before a CVE report? here's a real-world example of reports citing insecure code that leads to a command injection vulnerability in a Git related npm package utility.

![command injection vulnerability in interactive-git-checkout](/images/newsletter/command-injection-vulnerability-in-interactive-git-checkout.png)

---

[Malicious Code Hidden in NPM Packages](https://cycode.com/blog/malicious-code-hidden-in-npm-packages/) - Cycode reported on March 4th a campaign of malicious npm packages.

[NPM Command Confusion](https://checkmarx.com/blog/npm-command-confusion/) - Checkmarx write-up and analysis of the NPM Command Confusion vulnerability involving package manager command-lines that can result in security issues.

[Typosquatted packages for Chalk and Chokidar harbor backdoor trojans](https://socket.dev/blog/kill-switch-hidden-in-npm-packages-typo-squatting-chalk-and-chokidar) - Socket discloses a kill switch hidden in npm packages, a backdoor trojan that was found in typo-squatted packages targeting highly popular npm packages.
---

In other news, my talented friend [Manuel Spigolon](https://x.com/ManuEomm) authored a new [Fastify mini-course](https://fastifyminicourse.com/) so you can easily get your hands-on with practical examples and learn how to build APIs with Fastify, a modern and low overhead web framework for Node.js.

![fastify](/images/newsletter/fastify-mini-course.png)

---

## 📦 On npm

How about some software testing tools to help you write better code? Mutation testing and property-based testing are two powerful techniques. Get started:

- [StrykerJS](https://www.npmjs.com/package/@stryker-mutator/core) - A mutation testing framework for JavaScript. It allows you to test your tests by introducing bugs in your code and checking if your tests catch them.
- [Fast-check](https://www.npmjs.com/package/fast-check) - A property-based testing framework for JavaScript and TypeScript. It allows you to write tests that generate random data and check if your code behaves correctly for all possible inputs.

## ❗ New Security Vulnerabilities

- **@jmondi/url-to-png** found vulnerable to CVE-2024-37169 [Path Traversal](https://security.snyk.io/vuln/SNYK-JS-JMONDIURLTOPNG-7244621), 11 Jun 2024

## 🔮 A Node.js Security Tip

Please do not make the same mistake as this blogger in 2024 who thought the Node.js `vm` module is a security sandbox. It is not. The `vm` module is not a security sandbox, and it should not be used as such. The `vm` module is a tool for running JavaScript code in a controlled environment, but it is not a security sandbox.
