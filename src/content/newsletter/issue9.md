---
title: "Command Injection intro, Node.js ESM dual support, Corepack core module outlook and new dotenv secrets solution​"
author: "Liran Tal"
description: 
pubDate: 2024-09-30
slug: "command-injection-intro-nodejs"
draft: true
image: ~/../public/images/newsletter/brief-introduction-command-injection-nodejs.png
---

[​A Brief Introduction to Command Injection Basics in Node.js​](https://www.nodejs-security.com/blog/introduction-command-injection-vulnerabilities-nodejs-javascript) — If you're new to Command Injection, learn the basics of what this security vulnerability is about and the risks involved, referencing real-world incidents, and following best practices.

![brief introduction to command injection in NodeJS](/images/newsletter/brief-introduction-command-injection-nodejs.png)

## Headlines

​[​Setting the standards for ESM and CJS​](https://github.com/nodejs/package-maintenance/issues/542#issuecomment-2203064535) — A conversation on the core Node.js repository with a proposal to provide best practices for publishing npm packages with ESM and CJS compatibility.

​[​Is Corepack going away?​](https://github.com/nodejs/node/pull/51981) — If you missed a small trivia detail on Node.js - it bundles corepack, a capability to manage package managers. Yep, you read that right. Should we remove it now from Node.js core? Join in on the ongoing conversation.

​[​Learn Platformatic's AI Warp to create OpenAI powered applications​](https://blog.platformatic.dev/build-a-developer-roadmap-generator-with-openai-and-react) — This step-by-step guide goes through a React and Node.js application setup on-top of Platformatic new AI Warp scaffold project to build new GenAI powered applications with an OpenAI integration.

​[​Fastify landing v5.0.0-alpha2 with many changes​](https://github.com/fastify/fastify/releases/tag/v5.0.0-alpha.2).

​[​Manage secrets with dotenv? Try dotenvx​](https://github.com/dotenvx/dotenvx?tab=readme-ov-file#encryption) — The maintainers of dotenv, the popular .env secrets file project for Node.js is building a pro-version called dotenvx to improve workflows and secrets management for developers.

![dotenvx](/images/newsletter/dotenvx.png)

---

🧠 Pop quiz: is this code vulnerable to SQL injection?
A good ​discussion​ on SQL syntax, abstraction, and the impact on security:

![is this code vulnerable to SQL injection](/images/newsletter/sql-injection-code.png)

---

## On npm

- ​[​vuln-regex-detector​](https://www.npmjs.com/package/vuln-regex-detector)​ — This module lets you check a regex for vulnerability. In JavaScript, regular expressions (regexes) can be "vulnerable": susceptible to catastrophic backtracking. If your application is used on the client side, this can be a performance issue. On the server side, this can expose you to Regular Expression Denial of Service (ReDoS).
  
- ​[​git-secrets​](https://github.com/awslabs/git-secrets)​ — Prevents you from committing secrets and credentials into git repositories.


## New Security Vulnerabilities

- vue-template-compiler found vulnerable to [​Cross-site Scripting​](https://security.snyk.io/vuln/SNYK-JS-VUETEMPLATECOMPILER-7554675), 24 July 2024

## Node.js Tip of the Week

🔮 New Node.js feature is experimental Node.js test runner capability

Now you can also include coverage reports using the Node.js native test runner with `--experimental-test-coverage`


```sh
node --experimental-test-coverage --test ./tests
```

![code coverage in nodejs](/images/newsletter/nodejs-experimental-test-coverage.png)

## Hiring

- Mindera hiring for [​Backend Software Engineer, Node.js​](https://apply.workable.com/minderacraft/j/1BA8B4C207/) in 🇵🇹
- Lattice hiring for [​Senior Software Engineer, Node.js​](https://lattice.com/job?gh_jid=7496951002) in 🇺🇸
- incode hiring for [​Senior Backend Engineer, Node.js​](https://incode.com/careers/open-positions/?gh_jid=5214535004) in 🇷🇸
- Tipalti hiring for [​Staff Full Stack Engineer (Node.js)](https://www.linkedin.com/jobs/view/full-stack-engineer-node-js-ai-at-tipalti-3949276903/?originalSubdomain=il)​​ in 🇮🇱
    

---

> Node.js cannot vendor TypeScript because the latter does not offer the same LTS guarantees. You want to be in charge of updating your TypeScript version.
> Type stripping is ok, because there is a much higher chance of withstanding the test of time.

— Matteo Collina, [​July 4, 2024​](https://x.com/matteocollina/status/1808894541430202825)​
