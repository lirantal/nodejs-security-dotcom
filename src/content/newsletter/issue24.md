---
title: "Malware and Node.js Container Security"
author: "Liran Tal"
description: 
pubDate: 2025-06-23
slug: "malware-and-nodejs-container-security"
draft: false
image: ~/../public/images/newsletter/overview-of-the-malvertising-campaign-leveraging-nodejs.png
---

## Headlines

[Microsoft research on weaponized Node.js malware](https://www.microsoft.com/en-us/security/blog/2025/04/15/threat-actors-misuse-node-js-to-deliver-malware-and-other-malicious-payloads/) - Threat actors misuse Node.js to deliver malware and other malicious payloads.

![Overview of the malvertising campaign leveraging Node.js](/images/newsletter/overview-of-the-malvertising-campaign-leveraging-nodejs.png)

## Node.js Runtime Security 

[child_process: disallow args in execFile/spawn when shell option is true](https://github.com/nodejs/node/pull/57199) - This merged PR introduces a breaking-change to the child_process module in Node.js. With this new change, any calls to `execFile` or `spawn` with the `shell` option set to `true` will now throw an error if any arguments are passed. 

## Recent Node.js Supply Chain Attacks

- 2025 May 15: os-info-checker-es6 npm package leverages unicode steganography in Google calendar as command and control, by [Veracode](https://www.veracode.com/resources/sophisticated-npm-attack-leveraging-unicode-steganography-and-google-calendar-c2)
- 2025 May 8: Package rand-user-agent with 45,000 downloads compromised in supply chain attack for malicious RAT, by [Aikido](https://www.aikido.dev/blog/catching-a-rat-remote-access-trojian-rand-user-agent-supply-chain-compromise)
- 2025 May 7: Malicious npm Packages Infect 3,200+ Cursor Users With Backdoor, by [Socket](https://socket.dev/blog/malicious-npm-packages-hijack-cursor-editor-on-macos)

---

## Container security

[Eric Allam](https://x.com/maverickdotdev) from Trigger.dev shared a story about a container downtime error:

> We had 7 minutes of downtime this morning because our "http://entrypoint.sh" script that is our docker CMD didn't have `set -e`, leading to a previously failed prisma migration to go unnoticed.

![container downtime error](/images/newsletter/container-downtime-error.png)

---

## 🔮 Cybersecurity Tip of the Week

A joint project with the Linux Foundation and OpenSSF aims to provide a framework for navigating the Cybersecurity skills landscape.

If you're looking to upskill in cybersecurity, or just move laterally between roles, check out the [Cybersecurity Skills Framework](https://cybersecurityframework.io/).

![cybersecurity framework](/images/newsletter/cybersecurity-framework.png)