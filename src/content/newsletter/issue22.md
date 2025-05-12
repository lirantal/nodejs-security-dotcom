---
title: "Hardcore Exploitation and JavaScript Supply Chain Security"
author: "Liran Tal"
description: 
pubDate: 2025-05-12
slug: "hardcore-exploitation-and-javascript-supply-chain-security"
draft: false
image: ~/../public/images/newsletter/nextjs-bitcoin-hack.png
---

## Security Vulnerability Reports Deep-Dives

[JavaScript code backdoor'ed as part of the largest Bitcoin theft](https://github.com/verichains/public-audit-reports/blob/main/Bybit%20Incident%20Investigation%20-%20Preliminary%20Report%20v1.0%20(for%20public%20release).pdf) - A security audit from Verichains.io ([in this X post](https://x.com/Verichains/status/1894876530335195363)), conducting investigative research on the $1.4 BILLION cryptocurrency hack from the Lazarus Group, with a malicious JavaScript file as part of the Safe.Global infrastructure that was compromised. Also a cool use of how the Wayback Machine helped uncover insights about the JavaScript malware code.

![nextjs-bitcoin-hack](/images/newsletter/nextjs-bitcoin-hack.png)

[Postinstall Scripts and Firebase at the Core of ToDesktop Hack](https://kibty.town/blog/todesktop/) - Security researcher Eva (aka `xyzeva`) shares a detailed write-up on how she was able to exploit `postinstall` workflow as part of an infrastructure and pipeline attack to compromise the ToDesktop SDK that Cursor, Notion Calendar, and many other tech companies rely on.

![eva postinstall todesktop hack](/images/newsletter/eva-postinstall-todesktop-hack.png)

[Hostname Spoofing in ionicabizau/parse-url](https://huntr.com/bounties/3587a567-7fcd-4702-b7c9-d9ca565e3c62) - A security report demonstrates how `parse-url` parses http(s) URLs incorrectly, identifies its protocol as ssh, and its host name is also parsed incorrectly.

Given URL: `https://www.google.com:x@fakesite.com:x`

```sh
# node -e 'const parseUrl=require("parse-url");console.log(parseUrl("https://www.google.com:x@fakesite.com:x"))'
{
  protocols: [ 'ssh' ],
  protocol: 'ssh',
  port: '',
  resource: 'www.google.com',
  host: 'www.google.com',
  user: 'git',
  password: '',
  pathname: '/x',
  hash: '',
  search: '',
  href: 'https://www.google.com:x@fakesite.com:x',
  query: {},
  parse_failed: false
}
```

And even more:

- [Command Injection Vulnerability in interactive-git-checkout npm package](https://www.nodejs-security.com/blog/command-injection-vulnerability-in-interactive-git-checkout)
- [Disclosing a Command Injection Vulnerability in `git-checkout-tool`](https://www.nodejs-security.com/blog/disclosing-a-command-injection-vulnerability-in-git-checkout-tool)
- [Flawed Git Promises Library on npm Leads to Command Injection Vulnerability](https://www.nodejs-security.com/blog/flawed-git-promises-library-on-npm-leads-to-command-injection-vulnerability)

## GitHub Actions Compromised

[tj-actions/changed-files compromised](https://unit42.paloaltonetworks.com/github-actions-supply-chain-attack/) - In a recent GitHub Actions compromise report by Palo Alto Networks, security researchers tell the story of a Coinbase targeted attack on open source repositories through third-party Actions.

## Malicious VS Code Extensions

[Destroyed by a Malicious VS Code Extension](https://x.com/LehmannLorenz/status/1841545179825942991) - On October 2024, Lorenz Lehmann shared in a tweet how his PC was nearly compromised by a malicious VS Code extension. With just one click, he installed a malicious extension that could have compromised his PC. Luckily, his PC doesn't run on Windows.

![malicious vs code extension](/images/newsletter/malicious-vs-code-extension.png)

## Supply Chain Security Risks on NPM

[Cycode Finds Malicious Code Hidden in NPM Packages](https://cycode.com/blog/malicious-code-hidden-in-npm-packages/) - On 16th of February, 2025, Cycode published a write-up with their finding of packages that contained obfuscated code on npm that communicate with a remote server 

![cycode finds malicious code hidden in npm packages](/images/newsletter/cycode-finds-malicious-code-hidden-in-npm-packages.png)

[North Korean Lazarus group targets npm packages](https://socket.dev/blog/lazarus-strikes-npm-again-with-a-new-wave-of-malicious-packages) - Malware in package look-alikes include: `is-buffer-validator`, `yoojae-validator`, `event-handle-package`, `array-empty-validator`, `react-event-dependency`, and `auth-validator`.

[Russian hackers typosquat express-exp](https://www.getsafety.com/blog-posts/russian-hackers-manipulate-npm-to-make-realistic-packages)

[pdf-to-office malicious npm package](https://www.reversinglabs.com/blog/atomic-and-exodus-crypto-wallets-targeted-in-malicious-npm-campaign)

## Blind File Upload Payloads

SQL Injection payloads:

```
'sleep(20).jpg
sleep(25)-- -.jpg
```

Path Traversal payloads:

```
../../etc/passwd/logo.png
../../../logo.png
```

Cross-site Scripting payloads:

```
-> Set file name filename="svg onload=alert(document.domain)>" , filename="58832_300x300.jpg<svg onload=confirm()>"
```

## ❗ New Security Vulnerabilities

- **react-router** found vulnerable to CVE-2025-43864 [Improper Handling of Exception Condition](https://security.snyk.io/vuln/SNYK-JS-REACTROUTER-9804420), 24 Apr 2025
- **@posthog/plugin-server** found vulnerable to CVE-2025-1520 [SQL Injection](https://security.snyk.io/vuln/SNYK-JS-POSTHOGPLUGINSERVER-10060221), 23 Apr 2025
- **@react-router/express** found vulnerable to CVE-2025-31137 [HTTP Request Smuggling](https://security.snyk.io/vuln/SNYK-JS-REACTROUTEREXPRESS-9598036), 2 Apr 2025

