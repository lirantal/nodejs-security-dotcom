---
title: "Black Friday Node.js & Bun Security Deals, LLMs for Security & HTTP Security Headers Guide"
author: "Liran Tal"
description: 
pubDate: 2024-12-02
slug: "black-friday-nodejs-bun-security-deals-llms-for-security-http-security-headers-guide"
draft: false
image: ~/../public/images/newsletter/wizer-ctf.png
---

Happy new Monday everyone!

In the spirit of end of year and Black Friday deals, I wanted to break the news on a new project of mine :-)

Excited to announce & celebrate with you all the release of [**Bun Security Essentials**](https://www.bunsecurity.dev) Course & Book - a unique and new look into Bun server-side JavaScript runtime that I've been working on for the past few months.

[![Bun Security Essentials Deal for Black Friday](/images/newsletter/bun-security-essentials-black-friday.png)](https://www.bunsecurity.dev)

In the spirit of festivities, I've also made a special deal for the Node.js Secure Coding books series at a 65% off discount for Black Friday! 🎉

[![Node.js Secure Coding Deal for Black Friday](/images/newsletter/nodejs-secure-coding-black-friday.png)](https://www.nodejs-security.com)

---

[David Lorenz](https://x.com/activenode), author of the Supabase book, reminds us of potential security pitfalls - `getSession()` itself is not secure. `getUser()` is but hits another request. You can check against getSession with your JWT Secret and confirm if it's valid:

![Supabase book](/images/newsletter/supabase-book.png)

[Raw SQL Queries are Actually Better for Security Than ORMs?](https://www.nodejs-security.com/blog/raw-sql-queries-better-for-security-than-orms) - Kinda. Well, there are some specific security vulnerabilities that sort of disappear when you don't follow the coding patterns associated with ORMs. Here's the break-down.

--- 

[Codebuff is Codemods + AI](https://www.codebuff.com/) - Leveraging LLMs for natural language large-scale and context-aware code editing. I am interested to see if this shapes up as a static security analysis tool or a sort of smarter ESLint that is more agile and able to help developers with secure coding practices.

![Codebuff AI Codemod LLM](/images/newsletter/codebuff-codemod-ai-llm.png)


[A complete guide to HTTP Security Headers](https://www.darkrelay.com/post/http-security-headers) - A comprehensive and illustrative guide to understanding CORS, Content Security Policy, and various other security headers.

![http security headers guide](/images/newsletter/http-security-headers-guide.png)

---

## 📦 On npm

[eslint-plugin-next](https://github.com/ShipSecure-Labs/eslint-plugin-next) - An ESLint plugin aimed at helping developers secure their Next.js applications by detecting common security vulnerabilities and misconfiguration in Next.js setup.

## ❗ New Security Vulnerabilities

- **vue-i18n** found vulnerable to CVE-2024-52809 [Cross-site Scripting](https://security.snyk.io/vuln/SNYK-JS-VUEI18N-8442260), 28 Nov 2024
- **axios** found vulnerable to [Cross-site Scripting](https://security.snyk.io/vuln/SNYK-JS-AXIOS-6671926), 26 Nov 2024

## 🧠 Can you find the security vulnerability here? 

![can you find the security vulnerability here](/images/newsletter/http-parameter-pollution-vulnerability.png)
