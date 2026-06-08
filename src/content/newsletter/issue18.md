---
title: "Type Stripping in Node.js || String-width-cjs npm Package Security Risk || Secrets in npm Packages and JSFiddle"
author: "Liran Tal"
description: 
pubDate: 2025-03-03
slug: "type-stripping-nodejs-string-width-cjs-npm-package-security-risk-secrets-npm-packages-jsfiddle"
draft: false
image: ~/../public/images/newsletter/string-width-cjs-npm-package-security-risk.png
---

[Marco Ippolito unflags Type Stripping in Node.js](https://x.com/satanacchio/status/1871836682422817113) - A 2025 new year gift for all of you Node.js fans with Marco and the Node.js core team unflagging the `--experimental-type-stripping` flag in Node.js. This is a big step forward for the Node.js runtime and its performance optimizations.

## Headlines

[The mysterious supply chain concern of string-width-cjs npm package](https://snyk.io/blog/supply-chain-string-width-cjs-npm/) - How Docusaurus integration of [lockfile-lint](https://github.com/lirantal/lockfile-lint) uncovered a hidden supply chain security risk of tea tokens and a potential package look-alike for `string-width-cjs` npm package that mimics no other than Isaac Z. Schlueter's `string-width` package.

![string-width-cjs npm package security risk](/images/newsletter/string-width-cjs-npm-package-security-risk.png)

[What happens with secrets found in npm packages and JSFiddle?](https://cybenari.com/2024/08/whats-the-worst-place-to-leave-your-secrets/) - Mistakes and unsuspecting developers could lead them to leave credentials and secrets in places like npm packages published to the npmjs registry, or interactive JavaScript playgrounds like JSFiddle. This research, by Idan Ben Ari from Cybenari, shows how fast credentials are being harvested and exploited to actual use by adversaries, depending on where they are found and also goes to compare the country origin of attempts made.

[Do not use secrets in environment variables and here's how to do it better](https://www.nodejs-security.com/blog/do-not-use-secrets-in-environment-variables-and-here-is-how-to-do-it-better) - Remember, environment variables is not a secret store and not a safe place to store secrets. I've previously shared this blog post and Cybenari's timely blog post about secrets is a good reminder. This is a recommended comprehensive guide on how to manage secrets in Node.js applications.

---

Did you know that Fastify 5 sets the HTTP request's query parameters object to a `null` prototype? This is great. I hope you know why... 😅

![fastify 5 sets the http request's query parameters object to a null prototype](/images/newsletter/fastify-5-null-prototype.png)

[NPM Provenance: The missing security layer in popular JavaScript libraries](https://exaforce.com/blog/npm-provenance-the-missing-security-layer-in-popular-javascript-libraries/) - Nice work by the Exaforce team here about the importance of NPM Provenance and how it can be used to verify the authenticity of packages and their origins. This is a crucial security layer that is missing in the NPM ecosystem and can be used to prevent supply chain attacks.

[shell.how](https://shell.how) is a cool website to explain shell commands but I hope you're not using it to validate if certain user input will result in OS Command Injection because it totally misses out on this simple payload 👇☠️

![shell how command injection](/images/newsletter/shell-how-command-injection.png)

[Malicious express-dompurify npm Package](https://socket.dev/blog/malicious-express-dompurify-npm-package-steals-sensitive-data) - Another typosquatting malicious packages campaign aims to steal sensitive browser and cryptocurrency wallet data. Stay safe out there folks (use [npq](https://github.com/lirantal/npq) please to verify the packages prior to installing them).

[Node.js Permission Model goes stable](https://github.com/nodejs/node/pull/56201) - In this pull request, the Node.js team has settled on moving the permissions model to stable.

---

> Vitest doesn't compile it to the same thing as when you run `tsc`. So if you use Vitest for your tests and `tsc` for production you have a (very big) test/production difference.

[Matthew Phillips](https://x.com/matthewcp/status/1813974948702191961) , July 18 2024

---

## 📦 On npm

npm packages:
- [ExpressoTS 3.0](https://nodeweekly.com/link/163222/0138a31752) – TypeScript framework for server-side apps.
- [@lavamoat/git-safe-dependencies](https://www.npmjs.com/package/@lavamoat/git-safe-dependencies) - Validate your package.json and lockfile (NPM, Yarn classic or Yarn Berry) and your GitHub Actions workflow files against an opinionated set of rules around using git dependencies that we at LavaMoat recommend.

## ❗ New Security Vulnerabilities

- **parse-duration** found vulnerable to CVE-2025-25283 [Regular Expression Denial of Service (ReDoS)](https://security.snyk.io/vuln/SNYK-JS-PARSEDURATION-8715711), 12 Feb 2025
- **@nuxtjs/mdc** found vulnerable to CVE-2025-24981 [Cross-site Scripting (XSS)](https://security.snyk.io/vuln/SNYK-JS-NUXTJSMDC-8707742), 6 Feb 2025

## 🧠 Can you find the security vulnerability here? 

Intigriti (a bug bounty platform) shared this Node.js code snippet. Is it vulnerable? Any security concerns...?

![can you find the security vulnerability here](/images/newsletter/can-you-find-the-vulnerability-3.png)

## 🎁 Gift Yourself Secure Coding

Concerned of introducing insecure code in your production Node.js apps?

Do you want to grow as a Node.js developer?

Here's your chance to gift yourself the gift of knowledge - grab a copy of my [Node.js Secure Coding books series](https://www.nodejs-security.com/) for a comprehensive and detailed guide on how to write secure Node.js code.

[![how I write secure Node.js core and you can too](/images/newsletter/how-i-write-secure-nodejs-core.png)](https://www.nodejs-security.com/)