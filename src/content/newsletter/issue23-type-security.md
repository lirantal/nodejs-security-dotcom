---
title: "e"
author: "Liran Tal"
description: 
pubDate: 2025-03-17
slug: "e"
draft: true
image: ~/../public/images/newsletter/support-for-nodejs-config-file.png
---

## Headlines

[Enforcing SQL-in-JS query correctness](https://x.com/i/status/1812146169742561498) - Screencast shared by [Karl Horky](https://x.com/karlhorky) demonstrates SafeQL by [Eliya Cohen](https://x.com/CoEliya):

![safesql demo](/images/newsletter/safesql-demo.png)

---



---


---

## 📦 On npm

- [StrykerJS](https://www.npmjs.com/package/@stryker-mutator/core) - A mutation testing framework for JavaScript. It allows you to test your tests by introducing bugs in your code and checking if your tests catch them.
- [Fast-check](https://www.npmjs.com/package/fast-check) - A property-based testing framework for JavaScript and TypeScript. It allows you to write tests that generate random data and check if your code behaves correctly for all possible inputs.


## ❗ New Security Vulnerabilities

- **@jmondi/url-to-png** found vulnerable to CVE-2024-37169 [Path Traversal](https://security.snyk.io/vuln/SNYK-JS-JMONDIURLTOPNG-7244621), 11 Jun 2024

## 🔮 A Node.js Security Tip

Please do not make the same mistake as this blogger in 2024 who thought the Node.js `vm` module is a security sandbox. It is not. The `vm` module is not a security sandbox, and it should not be used as such. The `vm` module is a tool for running JavaScript code in a controlled environment, but it is not a security sandbox.

![nodejs vm module is not a security sandbox](image.png)
