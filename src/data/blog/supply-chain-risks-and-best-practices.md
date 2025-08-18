---
canonical_url: https://snyk.io/blog/supply-chain-risks-and-best-practices/
categories: []
description: "What are the biggest threats to your org’s software supply chain, and
  what are the best practices to facilitate supply chain security? \n"
draft: false
image: ~/assets/images/blog/introduction-command-injection-vulnerabilities-nodejs-javascript.png
keywords: []
pubDate: '2023-04-04'
slug: supply-chain-risks-and-best-practices
tags: []
title: Supply Chain Security Risks & Best Practice
---

Rather than creating apps entirely from first-party code, modern development teams use a mix of proprietary code (that company's "secret sauce") with a lot of third-party components. These third-party resources — many of which are open source — are invaluable to developers, saving time and leading to better innovations. But a [new level of risk](https://snyk.io/series/open-source-security/) comes alongside the endless possibilities of open source software, in the form of [software supply chain security](https://snyk.io/solutions/software-supply-chain-security/). 

## [What are the security risks in the supply chain?](https://snyk.io/blog/supply-chain-risks-and-best-practices/#risks)

But why do today’s organizations need to keep such a close eye on their [software supply chain](https://snyk.io/series/software-supply-chain-security/)? The software development world is constantly in flux. Your organization’s developers leverage numerous components in their applications daily in order to avoid reinventing the wheel. Each of these components has dependencies, and [those dependencies have dependencies](https://snyk.io/series/open-source-security/software-dependencies/). Your business is at risk if anything within that chain contains known critical vulnerabilities.

We can take [SolarWinds Orion Security Breach](https://snyk.io/blog/solarwinds-orion-security-breach-a-shift-in-the-software-supply-chain-paradigm/) as an example of supply chain cyber risk causing lasting repercussions.

Here are a few common supply chain threats:

Vulnerable open source packages/containers. For example, the average [npm package](https://snyk.io/blog/npm-security-preventing-supply-chain-attacks/) brings [79 third-party packages and 39 maintainers](https://www.researchgate.net/publication/331343484_Small_World_with_High_Risks_A_Study_of_Security_Threats_in_the_npm_Ecosystem) into your software supply chain. By downloading this single component, you’re introducing an entire attack surface. 

Typosquatting/brandjacking. This is an [attack technique](https://snyk.io/blog/typosquatting-attacks/) in which bad actors push malicious packages to a registry, using names similar to a legitimate package. Users who don’t check the security of their open source packages are at risk of downloading one of these malicious resources by accident. 

Data management. Many organizations just don’t know what’s inside their software supply chains. Their [Software Bill of Materials (SBOMs)](https://snyk.io/learn/software-bill-of-materials/) quickly become outdated because they don’t update it whenever a developer adds a new or updated open source package or container. 

Access rights. Organizations grant too much access to third-party vendors or components, meaning this third party could become the weakest link of their supply chain if compromised. 

Human error or negligence. Mistakes happen when teams don’t keep software supply chain security best practices in mind. A developer could download a malicious package or allow a third-party vendor to access sensitive information. There are a lot of ways that human error can put the [entire SDLC](https://snyk.io/learn/secure-sdlc/) at risk. 

You can learn more about supply chain security with our [recent supply chain whitepaper](https://go.snyk.io/supply-chain-security-white-paper.html).

## Supply chain security with Snyk

Snyk gives you visibility into supply chain security issues and provides fix advice for fast resolutions.

[Learn More](https://snyk.io/solutions/software-supply-chain-security/)[Book a live demo](https://snyk.io/schedule-a-demo/)
## [Why just writing an SBOM isn’t enough](https://snyk.io/blog/supply-chain-risks-and-best-practices/#sbom)

While many organizations understand the risk of using [third-party components](https://snyk.io/series/open-source-security/managing-open-source-components/), they often use an incomplete approach to security in their supply chains, which [can lead to attacks](https://snyk.io/series/software-supply-chain-security/attacks/). It’s common to assume that creating an SBOM is enough to secure a software supply chain. It's understandable why this is the case: SBOMs are front-and-center in many security conversations nowadays (and were highlighted in a [recent executive order](https://snyk.io/blog/supply-chain-security-and-executive-order-m-21-30/) as well).

But it turns out that an [SBOM is really just a “list of ingredients.”](https://snyk.io/blog/building-sbom-open-source-supply-chain-security/) And similarly to packaged food, they often contain entries as confusing and unknown as something like "polysorbate 80.” You might recognize the ingredient, but is it good or bad?

To take the analogy further, an ingredient viewed as harmless in the past could become something to avoid later (for example, red dye #5). SBOMs are the same. Just because your SBOM is good today doesn't mean it will be good tomorrow. Your organization must implement a few other ongoing supply chain security best practices to prevent risk successfully. 

## [Supply chain security best practices for your organization](https://snyk.io/blog/supply-chain-risks-and-best-practices/#best)

There are five supply chain security best practices that development teams should follow. They include scanning open source packages/containers, using the correct packages (and avoiding malicious ones), maintaining an accurate SBOM, implementing RBAC policies, and prioritizing team education/training. 

Let’s break down these best practices:

### [1. Scan your open source packages/containers for vulnerabilities, then establish policies](https://snyk.io/blog/supply-chain-risks-and-best-practices/#1)

Manually tracking all open source packages/containers and checking them for vulnerabilities is unrealistic. Instead, invest in a tool that consistently checks your software supply chain for vulnerabilities. Proactively prevent vulnerable components from traveling downstream by setting up policies that guide developers to swap this risky open source software for better alternatives early in the SDLC.

### [2. Ensure you’re using the correct packages](https://snyk.io/blog/supply-chain-risks-and-best-practices/#2)

Because typosquatting/brandjacking is such a prevalent supply chain threat, it’s important to double-check every package. Establish checkpoints for open source packages as early as possible in the software development lifecycle using an [SCA tool ](https://snyk.io/series/open-source-security/software-composition-analysis-sca/)like [Snyk Open Source](https://snyk.io/product/open-source-security-management/). To make it realistic for your development team to follow the guidance from these checkpoints, plug security scans into their workflows, such as the CLI of their CI/CD pipeline tools.

### [3. Keep records of what is in your applications (SBOM)](https://snyk.io/blog/supply-chain-risks-and-best-practices/#3)

SBOMs are vital to any business’s software supply chain best practices. Because the modern SDLC changes so rapidly, consider using [SBOM automation tools](https://snyk.io/code-checker/sbom-security/). 

In addition, teams must keep tabs on who has access to their SBOMs. Let’s say your SBOM is readily available to a broad audience, and a newly-announced critical vulnerability is inside your software. Now the SBOM itself is a supply chain security threat!

### [4. Implement comprehensive RBAC policies](https://snyk.io/blog/supply-chain-risks-and-best-practices/#4)

Role-based access control is about [the principle of least privilege](https://snyk.io/blog/applying-the-principle-of-least-privilege-to-kubernetes-using-rbac/): defaulting to the minimum amount of access each user needs to do their job. To establish RBAC policies, your team needs to know who has access to what and which level of access they have. [Policy as code (PaC)](https://snyk.io/learn/policy-as-code/) enables security teams to define these RBAC policies in code using a high-level declarative language. It centralizes policy efforts, applying them universally across the whole organization. 

### [5. Prioritize team education and training](https://snyk.io/blog/supply-chain-risks-and-best-practices/#5)

To prevent issues caused by human error or negligence, educate and train your staff on potential supply chain threats. [Gamification](https://snyk.io/blog/gamification-development-security-tsd/) is a great way to encourage developers to learn about supply chain security best practices. Celebrating team members when they contribute positively to your organization’s security efforts is also essential. Snyk offers [free security lessons for developers, check them out here](https://learn.snyk.io/).

## [Using Snyk to secure your software supply chain](https://snyk.io/blog/supply-chain-risks-and-best-practices/#help)

[Snyk’s supply chain security solutions](https://snyk.io/solutions/software-supply-chain-security/) enable development and security teams to come together and secure their software supply chain. We work with organizations to protect their open source libraries, developer tools, container images, and cloud infrastructure. By interfacing directly with existing development tools and workflows, our developer-first security platform makes it quick and easy for teams to follow supply chain security best practices. 

## Supply chain security with Snyk

Snyk gives you visibility into supply chain security issues and provides fix advice for fast resolutions.

[Learn More](https://snyk.io/solutions/software-supply-chain-security/)[Book a live demo](https://snyk.io/schedule-a-demo/)