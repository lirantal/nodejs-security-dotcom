---
title: "Free JavaScript books, Node.js UDP Permission Model support & Performance gains, StackBlitz new npm package release previewer"
author: "Liran Tal"
description: 
pubDate: 2024-08-10
slug: "free-javascript-books-nodejs"
draft: true
image: ~/../public/images/newsletter/dr-axel-rauschmayer-free-javascript-books.png
---


​​Dr. Axel Rauschmayer shares his collection of [free JavaScript books​](https://exploringjs.com/)

![dr axel rauschmayer free javascript books](/images/newsletter/dr-axel-rauschmayer-free-javascript-books.png)
​
## Headlines

​[​Rafael Gonzaga tee up upcoming UDP support in Node.js permission model​](https://github.com/nodejs/node/pull/53398)

​[​Yagiz Nizipli continues the performance quest for speed gains in fs.existsSync() on Windows​](https://github.com/nodejs/node/pull/53537)

​[​Test your packages before publishing with pkr.pr.new ​](https://github.com/stackblitz-labs/pkg.pr.new) — StackBlitz published a new toolchain to allow for preview releases of npm packages without releasing them to the npmjs registry.

![pkg-pr-new from stackblitz](/images/newsletter/pkg-pr-new-stackblitz.png)

​[​Remember the North Korea malware on npm?​](https://www.nodejs-security.com/blog/north-korea-malware-on-npm-and-ledger-connect-kit-crypto-heist) — North Korean state hackers compromise npm supply chain with malicious packages back in December 14th, last year. The crypto thieves exploited the Ledger Connect kit library published to npm, stealing $600k before detected.

​[​Installing Playwright on Heroku for Programmatic Node.js Browser Automation​](https://lirantal.com/blog/installing-playwright-on-heroku-for-programmatic-nodejs-browser-automation) — Getting Playwright to work on Heroku wasn't smooth sailing.

​[​Node.js for Beginners, 2024 by Ulises Gascon​](https://www.amazon.com/Node-js-Beginners-comprehensive-full-featured-applications/dp/1803245174?link_from_packtlink=yes) — A comprehensive guide to building efficient, full-featured web applications with Node.js, authored by Express maintainer and Node.js collaborator.

![ulises gason Node.js for Beginners](/images/newsletter/ulises-gascon-nodejs-for-beginners.png)

​
## On npm

- ​[​simple-release-tools​](https://github.com/TrigenSoftware/simple-release-tools?tab=readme-ov-file)​ — A simple tools to automate releases. By Dan Green, active maintainer of the conventional-changelog project.
- ​[​nanoviews​](https://github.com/TrigenSoftware/nanoviews)​ — Another one from Dan Green, this package is a small non-virtual DOM manipulation library. Very early development phase in case you wanted to jump in and contribute.

![nanoviews](/images/newsletter/nanoviews.png)


## New Security Vulnerabilities

- vue-template-compiler found vulnerable to [​Cross-site Scripting​](https://security.snyk.io/vuln/SNYK-JS-VUETEMPLATECOMPILER-7554675), 24 July 2024

## Node.js Tip of the Week

🔮 New Node.js feature is environment variables support — You can keep using dotenv, or you can remove it and spin up Node.js with:

```sh
node --env-file=./.env
```

and it will automatically populate your `process.env`:

![nodejs environment variables support with --env](/images/newsletter/nodejs-env-file.png)

## Hiring

- Mindera hiring for [​Backend Software Engineer, Node.js​](https://apply.workable.com/minderacraft/j/1BA8B4C207/) in 🇵🇹
- Lattice hiring for [​Senior Software Engineer, Node.js​](https://lattice.com/job?gh_jid=7496951002) in 🇺🇸
- incode hiring for [​Senior Backend Engineer, Node.js​](https://incode.com/careers/open-positions/?gh_jid=5214535004) in 🇷🇸
- Tipalti hiring for [​Staff Full Stack Engineer (Node.js)](https://www.linkedin.com/jobs/view/full-stack-engineer-node-js-ai-at-tipalti-3949276903/?originalSubdomain=il)​​ in 🇮🇱
    
