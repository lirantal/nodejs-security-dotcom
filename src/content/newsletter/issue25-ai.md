---
title: "A break from Node.js, Let's talk about AI Security Pitfalls"
author: "Liran Tal"
description: 
pubDate: 2025-07-07
slug: "ai-security-pitfalls"
draft: false
image: ~/../public/images/newsletter/vulnerable-code-completion-from-github-copilot.png
---

## LLMs and GenAI Security Pitfalls

[Will You Accept These GPT 4o Secure Coding Recommendations?](https://www.nodejs-security.com/blog/will-you-accept-these-gpt-4o-secure-coding-recommendations) - Using AI Code assistants powered by LLMs are a great productivity boost, but are they also free from vulnerabilities? Not really. Not even the GPT 4o model. Let me show you GPT 4o failure in practice.

![vulnerable code completion from GitHub Copilot](/images/newsletter/vulnerable-code-completion-from-github-copilot.png)

[New Vulnerability in GitHub Copilot and Cursor: How Hackers Can Weaponize Code Agents](https://www.pillar.security/blog/new-vulnerability-in-github-copilot-and-cursor-how-hackers-can-weaponize-code-agents) - Pillar Security published an interesting take on how to utilize Trojan Source style malicious attacks using invisible characters to introduce prompt injections into Cursorrules files and GitHub Copilot code completions.

![cursorrules can be weaponized against you](/images/newsletter/cursorrules-can-be-weaponized-against-you.png)

## Secure Coding Conventions Never Die

Remember my [Security of Environment Variables](https://www.nodejs-security.com/blog/do-not-use-secrets-in-environment-variables-and-here-is-how-to-do-it-better) write-up? - Well, it turns out even massive companies like XAI leak credentials like their API keys: 

![xai api key credentials leakage](/images/newsletter/xai-api-key-credentials-leakage.png)

## Vibe Coding Invites Security Risks

Vibe coding is fun and all but do you understand the security trade-offs vs productivity gains? Leo's story is a tale of bad security practices from CORS, to hard-coded API keys, no rate limits and more. If you ship software and make it available on the public Internet, you'll eventually face drive-by attackers or worse:

![Leo vibe coding a SaaS faces security concerns](/images/newsletter/leo-vibe-coding-a-saas-faces-security-concerns.png)

Pieter Levels, a well known indie hacker and solopreneur, ventured into vibe coding an airplanes game (which is super fun, I played it too!) but ended up with several security issues, let's re-cap them via various tweets:

![leaking IP addresses in a publicly available server log](/images/newsletter/pieter-levels-leaking-ip-addresses-in-publicly-available-server-log.png)

## AI Security Resources

- Meta releases [LlamaFirewall]((https://meta-llama.github.io/PurpleLlama/LlamaFirewall/) - The framework to detect and mitigate AI centric security risks.

## 📦 On GitHub

[fastify/demo](https://github.com/fastify/demo) - A concrete example of a Fastify application using what are considered best practices by the Fastify community.

## ❗ New Security Vulnerabilities

- **solid-js** found vulnerable to CVE-2025-27109 [Cross-site Scripting](https://security.snyk.io/vuln/SNYK-JS-SOLIDJS-8743940), 21 Feb 2025
- **docgpt** found vulnerable to CVE-2025-0868 [Command Injection](https://security.snyk.io/vuln/SNYK-JS-DOCSGPT-8740694), 20 Feb 2025

