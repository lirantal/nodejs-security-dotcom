---
title: "JavaScript Types Security"
author: "Liran Tal"
description: 
pubDate: 2025-05-19
slug: "javascript-types-security"
draft: false
image: ~/../public/images/newsletter/friend-or-foe-typescript-security-fallacies.png
---

## Headlines

[Enforcing SQL-in-JS query correctness](https://x.com/i/status/1812146169742561498) - Screencast shared by [Karl Horky](https://x.com/karlhorky) demonstrates SafeQL by [Eliya Cohen](https://x.com/CoEliya):

![safesql demo](/images/newsletter/safesql-demo.png)

[Is TypeScript All We Need for Application Security?](https://snyk.io/articles/is-typescript-all-we-need-for-application-security/)

---

[5 best practices for React with TypeScript security](https://snyk.io/blog/best-practices-react-typescript-security/) - Using TypeScript with React provides several advantages in application-building, including the option of simpler React components and better JavaScript XML (JSX) support. However, it also introduces some security challenges that developers need to be aware of...

[Friend or Foe? TypeScript Security Fallacies](https://www.youtube.com/watch?v=YbQhSgB5iMM&list=PLRsbF2sD7JVpD_q8SnK8MKWMcTEuPWt2D&index=18) - Check out the video recording of Liran Tal's talk on Voxxed Days Bucharest 2025.

[![Friend or Foe? TypeScript Security Fallacies - Liran Tal 2025 talk at Voxxed Days Bucharest](/images/newsletter/friend-or-foe-typescript-security-fallacies.png)](https://www.youtube.com/watch?v=YbQhSgB5iMM&list=PLRsbF2sD7JVpD_q8SnK8MKWMcTEuPWt2D&index=18)

---

## Spot the TypeScript Vulnerability

Haven't watched my talk above about TypeScript Security? See if you can spot the insecure coding conventions in the following code snippets:

![TypeScript powered Express route definition security vulnerability](/images/newsletter/typescript-powered-express-route-definition-security-vulnerability.png)

Ok, that was an easy one. How about this one:

![TypeScript for a secure React Server Component but there is a security vulnerability](/images/newsletter/typescript-for-a-secure-react-server-component-but-there-is-a-security-vulnerability.png)

How about this TypeScript + Zod implementation:

![TypeScript + Zod for User Notification Setting yet is safeParse really safe ???](/images/newsletter/typescript-zod-for-user-notification-setting-yet-is-safeparse-really-safe.png)

Full working example of a vulnerable Express + TypeScript application demo code on my GitHub: https://github.com/lirantal/vulnerable-demo-express-typescript-2025

---

## 📦 On npm

- [StrykerJS](https://www.npmjs.com/package/@stryker-mutator/core) - A mutation testing framework for JavaScript. It allows you to test your tests by introducing bugs in your code and checking if your tests catch them.
- [Fast-check](https://www.npmjs.com/package/fast-check) - A property-based testing framework for JavaScript and TypeScript. It allows you to write tests that generate random data and check if your code behaves correctly for all possible inputs.

## ❗ New Security Vulnerabilities

- **@trpc/server** found vulnerable to CVE-2025-43855 [Uncaught Exception](https://security.snyk.io/vuln/SNYK-JS-TRPCSERVER-10060256), 24 Apr 2025
- **passport-wsfed-saml2** found vulnerable to CVE-2025-46573 [User Impersonation](https://security.snyk.io/vuln/SNYK-JS-PASSPORTWSFEDSAML2-10074173), 7 May 2025
