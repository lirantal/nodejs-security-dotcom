---
canonical_url: https://snyk.io/blog/understanding-filesystem-takeover-vulnerabilities-in-npm-javascript-package-manager/
categories: []
description: On the 11th of December, 2019  a security vulnerability which extends
  to all major JavaScript package managers (npm, yarn and pnpm) was publicly disclosed.
  This vulnerability, discovered by security researcher Daniel Ruf, allows malicious
  actors to apply varied tactics of arbitrary file overwrites.
draft: false
image: ~/assets/images/blog/understanding-filesystem-takeover-vulnerabilities-in-npm-javascript-package-manager-tqtfo13g.png
keywords: []
pubDate: '2020-01-07'
slug: understanding-filesystem-takeover-vulnerabilities-in-npm-javascript-package-manager
tags: []
title: Understanding filesystem takeover vulnerabilities in npm JavaScript package
  manager
---

On the 11th of December, 2019 a [security vulnerability](https://snyk.io/learn/security-vulnerability-exploits-threats/) which extends to all major JavaScript package managers (npm, yarn and pnpm) was publicly disclosed. This vulnerability, discovered by security researcher [Daniel Ruf](https://www.linkedin.com/in/danielruf/), allows malicious actors to apply varied tactics of arbitrary file overwrites.

In this article:

[How do Node.js command line packages work?](https://snyk.io/blog/understanding-filesystem-takeover-vulnerabilities-in-npm-javascript-package-manager/#node-command-line)

[How does this security vulnerability affect the npm package manager client?](https://snyk.io/blog/understanding-filesystem-takeover-vulnerabilities-in-npm-javascript-package-manager/#security-of-npm-package-manager)

[How does this npm security vulnerability take place in practice?](https://snyk.io/blog/understanding-filesystem-takeover-vulnerabilities-in-npm-javascript-package-manager/#npm-security-vulnerability)

[Why is this npm security vulnerability so severe?](https://snyk.io/blog/understanding-filesystem-takeover-vulnerabilities-in-npm-javascript-package-manager/#severe-npm-security-vulnerability)

[Am I affected and what should I do?](https://snyk.io/blog/understanding-filesystem-takeover-vulnerabilities-in-npm-javascript-package-manager/#how-do-i-fix-this-security-issue)

## How do Node.js command line packages work?

npm packages often specify a `bin` key in the [package manifest file](https://docs.npmjs.com/files/package.json#bin) — `package.json`. This bin key is used by the package manager client — for example, npm, or other alternatives — to declare executables that are available in your command prompt on the global `$PATH` environment variable.

You have probably seen this capability before, if you installed command line packages globally — such as the Angular CLI via @angular/cli, typescript, or the Snyk CLI via snyk — which are then available anywhere in your path, regardless of a specific npm project directory. To understand how the bin key is used, we use unpkg to see how the Angular CLI project works, by browsing to[ package.json](https://unpkg.com/browse/@angular/cli@6.0.4/package.json) on the unpkg site. 

![](/images/blog/understanding-filesystem-takeover-vulnerabilities-in-npm-javascript-package-manager-k9o78gsw.jpg)
ng-cli package.json field showing the use of bin JSON key to define an executable when npm installs this package (source: unpkg https://unpkg.com/browse/@angular/cli)As you can see above, in this version of the package, the `package.json` manifest file declares an executable file, named `ng`, which points to a file that is shipped with the package and available at `./bin/ng`.

This `./bin/ng` JavaScript file is made executable for the user by appending a Unix [Shebang](https://en.wikipedia.org/wiki/Shebang_(Unix)) statement at the top of the file. This statement tells the shell which interpreter to use in order to evaluate the file — for Node.js-based applications the Node.js binary is installed on the user’s operating system.

In the case of the Angular CLI, the executable file contents are seen in the following picture:

![](/images/blog/understanding-filesystem-takeover-vulnerabilities-in-npm-javascript-package-manager-0xd3a8hg.jpg)
(source: https://unpkg.com/browse/@angular/cli@6.0.4/package.json)
## How does this security vulnerability affect the npm package manager client?

To understand the implications of this vulnerability we need to delve a little deeper into npm, and specifically the mechanics behind how npm manages the availability of installed executables for the user.

The npm client manages declared executable “bins” from globally installed packages in a specific directory which it uses to maintain symlinks between these installed packages executables to links in said directory.

To inspect which directory is being used to hold these executables, we use the npm client as follows:

```javascript
$ npm bin --global
/Users/lirantal/.nvm/versions/node/v10.16.3/bin
```

When inspecting your `$PATH` environment variable available in your shell, you find an entry matching the directory for your operating system. This is how it is possible to access globally installed packages with declaration of bins from every directory in the OS.

Now that we have this information, one can’t help but wonder if it is possible for one package to declare a bin executable file which another package provides. That’s exactly what Daniel was interested in understanding, and how he came to find out about arbitrary file overwrite vulnerabilities in major package managers: npm, yarn and pnpm.

## How does this npm security vulnerability take place in practice?

At Snyk, we reproduce this arbitrary file write vulnerability and demonstrate how this exploitation takes place, courtesy of Daniel’s proof-of-concepts provided to the Snyk security team.

The first package defines a global set of executables as follows:

```javascript
{
  "name": "binary-replacer",
  "version": "1.0.0",
  "main": "index.js",
  "author": "Daniel Ruf &lt;mac1@daniel-ruf.de&gt;",
  "license": "MIT",
  "bin": {
    "curl-test": "./bin/index.js",
```

With the executable curl-test being a simple text printing to the console:

```javascript
#!/usr/bin/env node
console.log('hi')
```

If we install this globally via `npm install -g binary-replace` then executing `curl-test` command from the shell, it should print `hi` to the screen.

Now, imagine we have another package, `binary-replacer-2` which defines an executable as well, having the exact same `bin` key as the former package: `curl-test`

```javascript
{
  "name": "binary-replacer-2",
  "version": "1.0.0",
  "main": "index.js",
  "author": "Daniel Ruf &lt;mac1@daniel-ruf.de&gt;",
  "license": "MIT",
  "bin": {
    "curl-test": "./bin/index.js",
```

Once the user installs this package globally, npm overwrites the former symlink with the executable provided with this one, which is innocent, in the case of this demo:

```javascript
#!/usr/bin/env node
console.log('hi 2')
```

But what if a malicious package targeted some of the more widely known global packages used? There are so many possibilities —from [Zeit’s](https://zeit.co/) `now` package, to Sindre Sorhous’s [fkill](https://github.com/sindresorhus/fkill-cli) CLI.

Moreover, Daniel had laid out many permutations of this vulnerability taking place across npm, yarn, and pnpm. For example, what if instead of the key being `curl-test`, we replaced that with a relative link location?

```javascript
 "bin": {
    "../../aaa": "/bin/date"
```

Or perhaps even set the key to an absolute path for a well known command line tool that is often used by the user and a shell prompt such as:

```javascript
"bin": {
  "/usr/bin/date": "./fake-date"
```

It is admirable that pnpm lead by sole developer [Zoltan Kochan](https://twitter.com/ZoltanKochan), in most cases, does the sensible thing and is only vulnerable in cases where a relative path is provided. That is still an issue though, so, an upgrade path to fixed versions of npm is also available.

## Why is this npm security vulnerability so severe?

This vulnerability is made even more acute due to the fact that arbitrary file overwrite happens even for packages installed with npm’s command line flag —ignore-scripts, which one could expect will circumvent malicious binaries from performing this same course of action.

Furthermore, even though we discussed the use case of globally installed packages and their executables, it is just as relevant for transitive dependencies in your project. When dependencies are installed using a regular `npm install` it is possible for a package to arbitrarily overwrite files inside the project directory and outside of it, which sometimes, results in [injecting malware](https://snyk.io/blog/malicious-code-found-in-npm-package-event-stream/), [altering lockfiles attack vector](https://snyk.io/blog/why-npm-lockfiles-can-be-a-security-blindspot-for-injecting-malicious-modules/), or otherwise poisoning the filesystem.

## Am I affected and what should I do? 

You are in danger of getting affected in two cases:

You are installing a package which is malicious, either by being socially engineered to do so, or by an attacker typosquatting popular packages which you’d end up installing.

A non-malicious package gets compromised in a way which modifies the package.json’s bin keys to overwrite, as well as include, a malicious file to be executed. Granted, this is very unlikely but, nevertheless, it has happened twice before: [[1](https://github.com/RocketChat/Rocket.Chat/issues/10641)], [[2](https://eslint.org/blog/2018/07/postmortem-for-malicious-package-publishes)]

The impact of this vulnerability had triggered [Node.js security releases](https://nodejs.org/en/blog/vulnerability/december-2019-security-releases/) too because the npm package manager client is bundled with Node.js itself and an update to npm’s fixed 6.13.4 version was required.

Daniel first disclosed the security vulnerability findings to the Snyk security research team to help coordinate the responsible public disclosure across all projects and maintainers of said package managers, and provided further information detailing the types of attacks in [his blog](https://blog.daniel-ruf.de/critical-design-flaw-npm-pnpm-yarn/).

If you’re using any of the following versions of npm, yarn, and pnpm, you are vulnerable and it is crucial that you take immediate steps to upgrade:

npm &lt; v6.13.4 via [CVE-2019-16776](https://snyk.io/vuln/SNYK-JS-NPM-537606/) and [CVE-2019-16777](https://snyk.io/vuln/SNYK-JS-NPM-537603/)

pnpm &lt; v4.5.0 via [CVE-2019-10773](https://snyk.io/vuln/SNYK-JS-YARN-537806/)

yarn &lt; v1.21.1 via [CVE-2019-10773](https://snyk.io/vuln/SNYK-JS-YARN-537806/)

While it isn’t a common case to include npm, yarn or pnpm as a project dependency, if your project is being monitored by Snyk and we find vulnerable versions of either of them you are notified by the Snyk routine alerts. On top of that if you [connected your GitHub repository](https://app.snyk.io/login) (or Bitbucket) we automatically create a Pull Request for you to upgrade these package managers to their fixed versions.

We also recommend that you practice secure developer practices when handling package managers like npm To make your life easier, we compiled security conventions and best practices for you to follow up on [10 npm security best practices](https://snyk.io/blog/ten-npm-security-best-practices/).

Think you found a vulnerability in an open source package? We at Snyk value the security community and believe that a responsible disclosure of security vulnerabilities in open source packages helps us ensure the security and privacy of the users. If you think you found a vulnerability in an Open Source package, you can submit to Snyk Open Source Package Vulnerability Disclosure program and we will take care of the rest! [https://snyk.io/vulnerability-disclosure/](https://snyk.io/vulnerability-disclosure/)

## Get started in capture the flag

Learn how to solve capture the flag challenges by watching our virtual 101 workshop on demand.

[Watch now](https://go.snyk.io/240418_ctf-101-workshop.html)