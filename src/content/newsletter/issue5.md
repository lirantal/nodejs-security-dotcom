---
title: "Building Secure Node.js CLIs - Argument Injection, Pretty Layouts, Best Practices and Semantic Version Releases​"
author: "Liran Tal"
description: 
pubDate: 2024-08-05
slug: "building-secure-node-js-cli"
image: ~/../public/images/newsletter/nodejs-cli-apps-best-practices.png
---

 [38 ​Node.js CLI Best Practices​](https://github.com/lirantal/nodejs-cli-apps-best-practices) — A collection of curated best practices on how to build successful, empathic and user-friendly Node.js Command Line Interface (CLI) applications.

 This list also features a **Security** section, featuring a security tip on avoiding Argument Injection vulnerabilities (which is thoroughly explained in my [Node.js Secure Coding](https://www.nodejs-security.com/book/command-injection) book).

![nodejs-cli-apps-best-practices](/images/newsletter/nodejs-cli-apps-best-practices.png)

## Headlines

​[​Destroyed by Dashes: CVE-2023-26143​](https://www.nodejs-security.com/blog/destroyed-by-dashes-how-two-hyphens-cause-argument-injection-vulnerability-in-blamer-npm-package) — How two hyphens cause argument injection vulnerability in the `blamer` npm package? see how I exploited the `git blame` command to overwrite arbitrary files.

![Snyk Advisor shows Blamer package on npm with 50k downloads found vulnerable to a type of command injection vulnerability](/images/newsletter/blamer-npm-package-on-snyk-advisor.png)

​[​@xterm/xtermjs​](https://xtermjs.org/) — Build terminals in the browser.

![xtermjs](/images/newsletter/xtermjs.png)
​
Noteworthy Node.js CLI frameworks:

- ​[​oClif​](https://github.com/oclif/oclif) - CLI for generating, building, and releasing oclif CLIs. Built by Salesforce.
- ​[​Clack​](https://github.com/bombshell-dev/clack) - The CLI framework powering Astro and others.
- ​[​Prompts​](https://github.com/terkelg/prompts) - Lightweight CLI library for interactive prompts.
- ​[​Termino.js​](https://github.com/MarketingPipeline/Termino.js) - Create a web based terminal on any website.

---

​[​Sli.dev​](https://sli.dev/) — Slides powered by Markdown, themable, pluggable and built by the talented Anthony Fu.

​[​Changesets: Simplify Project Versioning with Semantic Releases​](https://lirantal.com/blog/introducing-changesets-simplify-project-versioning-with-semantic-releases) — You might be familiar with the semantic-release CLI so this is a comprehensive guide to adopting Changesets for semantic versioning and publishing packages in monorepos and non-monorepo projects.

​[​is-my-node-vulnerable​](https://www.nodejs-security.com/blog/nodejs-vulnerability-scanner-eol) — A lightweight CLI tool to check if your Node.js runtime version hosts vulnerabilities.

![is-my-nodejs-vulnerable](/images/newsletter/is-my-nodejs-vulnerable.png)

​[​dockly​](https://github.com/lirantal/dockly) — Immersive terminal interface for managing docker containers and services.

![dockly](/images/newsletter/dockly.png)

## On npm

- ​[​resvg-js​](https://github.com/yisibl/resvg-js)​ — A high-performance SVG renderer and toolkit, powered by Rust based `resvg` and `napi-rs`.
- ​[​configstore​](https://www.npmjs.com/package/configstore)​ — Easily load and persist config without having to think about where and how.


## New Security Vulnerabilities

- **@75lb/deepmerge** found vulnerable to [Prototype Pollution](https://security.snyk.io/vuln/SNYK-JS-75LBDEEPMERGE-7575311), 31 July 2024
- **json-override** found vulnerable to [Prototype Pollution](https://security.snyk.io/vuln/SNYK-JS-JSONOVERRIDE-7575312), 31 July 2024
- **kibana** found vulnerable to [Denial of Service](https://security.snyk.io/package/npm/kibana), 31 July 2024

## Node.js Tip of the Week

🔮 New in Node.js native test runner — You can mock method calls with `mock.method(object, method)` and supply an optional implementation too:

![NodeJS Native Test Runner](/images/newsletter/nodejs-native-test-runner.png)

## Hiring

- Mindera hiring for [​Backend Software Engineer, Node.js​](https://apply.workable.com/minderacraft/j/1BA8B4C207/) in 🇵🇹
- Lattice hiring for [​Senior Software Engineer, Node.js​](https://lattice.com/job?gh_jid=7496951002) in 🇺🇸
- incode hiring for [​Senior Backend Engineer, Node.js​](https://incode.com/careers/open-positions/?gh_jid=5214535004) in 🇷🇸
- Tipalti hiring for [​Staff Full Stack Engineer (Node.js)](https://www.linkedin.com/jobs/view/full-stack-engineer-node-js-ai-at-tipalti-3949276903/?originalSubdomain=il)​​ in 🇮🇱
    
