---
canonical_url: https://snyk.io/blog/polyfill-supply-chain-attack-js-cdn-assets/
categories: []
description: On June 25, 2024, the Sansec security research and malware team announced
  that a popular JavaScript polyfill project had been taken over by a foreign actor
  identified as a Chinese-originated company.
draft: false
image: ~/assets/images/blog/polyfill-supply-chain-attack-js-cdn-assets-6wmjs1v2.jpg
keywords: []
pubDate: '2024-06-26'
slug: polyfill-supply-chain-attack-js-cdn-assets
tags: []
title: Polyfill supply chain attack embeds malware in JavaScript CDN assets
---

![](/images/blog/polyfill-supply-chain-attack-js-cdn-assets-phzlx9xu.jpg)
On June 25, 2024, the Sansec security research and malware team [announced](https://sansec.io/research/polyfill-supply-chain-attack) that a popular JavaScript polyfill project had been taken over by a foreign actor identified as a Chinese-originated company, embedding malicious code in JavaScript assets fetched from their CDN source at: `cdn.polyfill.io`. Sansec claims more than 100,000 websites were impacted due to this polyfill attack, including publicly traded companies such as Intuit and others.

## Frequently asked questions

### Is Snyk impacted by the Polyfill supply chain security attack?

No, the Snyk platform, including our tooling, is unaffected by the current Polyfill supply chain attack.

### Can Snyk detect the Polyfill security issue?

Snyk Code, our real-time and machine learning-based SAST engine, can detect a variety of URL usages in functional code, including JavaScript, PHP, and many other languages.

Here is an example Snyk Code custom rule you can add:

```yaml
1custom_rules:
2  - id: Polyfill supply chain compromise
3    description: &gt;-
4      The polyfill.js is a popular open source library to support older
45      browsers. This domain was caught injecting malware on mobile devices via
56      any site that embeds cdn.polyfill.io.
67    severity: high
8    cwe:
9      - CWE-506
10    fix_analysis: Use alternatives provided at https://cdnjs.cloudflare.com/polyfill
11    rule_code: &gt;-
12      StringLiteral&lt;~".*http(s)?://((cdn\.)?polyfill\.io).*"&gt;
1213    languages:
14      - html
15      - javascript
16      - php
17      - java
```

Such a rule will successfully detect the usage of any cdn.polyfill.io URL within JavaScript or PHP code. For example, in this code snippet, the manual script inclusion will be detected:

```javascript
1&lt;!DOCTYPE html&gt;
234567891011121314151617181920212223
```

Note: the custom rule will only match JavaScript or PHP code and not plain `&lt;script src=“…”&gt;&lt;/script&gt;` tags in HTML.

### Should I only add a denylist rule for cdn.polyfill.io website?

Many reports have recorded that newer domains have been added by the malicious actor, some of which are: polyfill[.]site, polyfill[.]com, bootcdn[.]net, bootcss[.]com staticfile[.]net staticfile[.]org, unionadjs[.]com, xhsbpza[.]com, union.macoms[.]la, newcrbpc[.]com. It’s highly advised that you monitor these reports closely and update your Snyk Code custom rule accordingly.

## What happened with the malicious polyfill library?

In February 2024, a Chinese company announced that it would acquire the polyfill.io website from the Node.js polyfill-library creator Jake Champion and the website owner. The Chinese company, Funnull, which provided CDN and hosting services, stepped in and has since been the owner of the domain and GitHub organization and repository.

![](/images/blog/polyfill-supply-chain-attack-js-cdn-assets-yczomgef.jpg)
Soon after this acquisition announcement, the polyfill.io domain featured a new CNAME to `polyfill.io.bsclink.cn`.

Signals of this soon-to-unfold catastrophe were made in developer circles, such as the [following GitHub comment](https://github.com/formatjs/formatjs/issues/4363) by Renaud Chaput:

Polyfill.io was owned by the Financial Times web team, then moved under community management, and the last maintainer sold the project to a weird Chinese CDN company, and they moved it away from Fastly (the CDN / Edge compute platform running the OSS code for the service) and started to mess with the returned files.

Renaud Chaput

[More signals](https://web.archive.org/web/20240624110153/https://github.com/polyfillpolyfill/polyfill-service/issues/2873) of foul play were also made throughout April and June by community users who raised the alarm concerning the transfer of ownership to a third-party company, strengthening suspicions even more when their comments were deleted on a GitHub issue:

![Foul play signals for the polyfill.io ownership transfer to a third-party Chinese company that later accused of distributing malware code for a JavaScript polyfill library](/images/blog/polyfill-supply-chain-attack-js-cdn-assets-e59dtsqk.jpg)
Following the above, Andrew Betts, a colleague of Jake Champion, at Fastly was the original author of the [polyfill web service](https://github.com/polyfillpolyfill/polyfill-service). This project allowed the automatic injection of JavaScript polyfill libraries into websites based on their user agent or other properties. [Andrews's statements](https://x.com/triblondon/status/1761852117579427975) trace back to February when they warned of having no part in the official `cdn.polyfill.io` website.

There is no specific polyfill library on npm that we know is part of this specific malicious actor campaign to inject malicious code. That said, libraries across different software ecosystems, such as Content Management systems like the Magento project and others, might include code that introduces static script imports of JavaScript code sourced from `cdn.polyfill.io`. In particular, we have detected CVE-2024-38526, a security report for the `pdoc` library on PyPI registry that provides API Documentation for Python Projects. In cases where documentation is generated with the command `pdoc --math` would contain links to JavaScript files from `polyfill.io`. This behavior of the `pdoc` library has been fixed in pdoc version 14.5.1, and we urge users to upgrade as soon as possible.

## What is the current state of affairs with the polyfill.io website?

The polyfill.io website is now effectively offline. In further action to protect end-users, ad blocker browser extensions such as uBlock have now kept up with reports about the polyfill.io website and are actively preventing access to it to keep users safe.

![uBlock filter](/images/blog/polyfill-supply-chain-attack-js-cdn-assets-li93l0ae.jpg)
On June 21st, Google was reported to roll out a “compromised website” error message on the Google Ads application website, which escalated due to reports of `googie-anaiytics[.]com` domain website spoofing attempts.

## What is the impact of polyfill.io malware?

In 2017, Andrew Betts, the original author of the polyfill.io website that was hosted on Fastly, reported a whopping 91 million browsers per day issuing requests to import the library and up to 700 million requests per month to upgrade older browsers with modern web standards.

![91 million browsers per day are automatically upgraded with the web's latest features.](/images/blog/polyfill-supply-chain-attack-js-cdn-assets-qij0g2mn.jpg)
Reports on social media and other sources have noted that the Hulu company website is bundling the JavaScript library from the cdn.polyfill.io website, which was found to be malicious ([reported by Theo](https://x.com/t3dotgg/status/1806110747015139363)).

![Hulu website bundles the malicious JavaScript library code from cdn.polyfill.io](/images/blog/polyfill-supply-chain-attack-js-cdn-assets-5imonhld.jpg)
In another report by Germán Fernández, the Atlassian community website has also been identified as importing the JavaScript polyfill library from the malicious polyfill.io domain.

![Atlassian community website bundles JavaScript source code from reported malware injection domain polyfill.io.](/images/blog/polyfill-supply-chain-attack-js-cdn-assets-01tsq7ka.jpg)
Government websites were also identified by [Silent Push Labs](https://x.com/silentpush_labs/status/1806055707642384802) to include the malicious polyfill.io source and were reported to CISA.

## What is a JavaScript polyfill?

A JavaScript Polyfill is often a purposely built piece of code that provides modern functionality on older browsers that do not natively support it. Historically, polyfills were crucial for web developers aiming to create applications that work seamlessly across different browser versions. They act as a bridge, enabling older browsers to run newer JavaScript features, ensuring a consistent user experience regardless of the browser's age or capabilities.

In the early days of web development, browsers evolved at different paces, leading to a fragmented environment where the same code might not run uniformly across all platforms. Generally speaking, support for browser APIs would not be equally supported. With no control over browser versions available to end-users, developers couldn’t guarantee the same API available when JavaScript code executed in browsers. As such, polyfills emerged as a solution to this problem by introducing polyfill libraries, allowing developers to write modern JavaScript code without worrying about compatibility issues. For example, methods like `Array.prototype.includes` and `Promise` were not supported in older browsers like Internet Explorer. Still, developers could make these features available with a polyfill library loaded in the browser.

## The role of a JavaScript CDN in polyfill libraries

A Content Delivery Network (CDN) is a system of globally deployed and distributed servers that deliver web content to users based on their geographic location. In the context of JavaScript polyfill libraries, CDNs play a vital role by hosting and serving these libraries efficiently across the globe. By leveraging CDNs, developers ensure that their polyfills are delivered quickly and reliably to users, minimizing latency and improving load times. Using a CDN was also helpful to developers to avoid the need to bundle JavaScript libraries.

A general use case for a CDN that you are likely to encounter is the use of cloud-based metrics and application performance, such as Google Analytics, which officially proposes that you add the following code to your website:

```javascript
1&lt;script async custom-element="amp-analytics" src="https://cdn.ampproject.org/v0/amp-analytics-0.1.js"&gt;&lt;/script&gt;
2345678910111213
```

In the case of the malicious polyfill takeover, `cdn.polyfill.io` was a widely used CDN that dynamically served polyfills based on the HTTP headers of incoming requests. This meant that the appropriate polyfill was delivered based on the user's browser and version, ensuring optimal compatibility.

## Security risks of polyfills hosted on a CDN

Using polyfills hosted on a CDN introduces significant security risks, primarily due to the potential for arbitrary JavaScript code execution within the application context. This risk is often reported as a Cross-site Scripting (XSS) vulnerability for a given web application.

When a polyfill library is fetched from a CDN, the application relies on the integrity and security of the external server. As in the CDN source in itself. If the CDN or the hosted library is compromised, as seen in the recent attack on `cdn.polyfill.io`, the newly compromised code can be injected and executed within the user's browser. Such malicious code can perform various nefarious activities, such as redirecting users to phishing sites, stealing sensitive information, or even further propagating malware. When it comes to browser security, this sort of XSS vulnerability is the most severe consequence.

## How could Snyk detect vulnerable JavaScript libraries on a CDN?

Beyond detecting insecure code and vulnerable third-party libraries in your project manifest and project dependencies, [the Snyk VS Code extension](https://marketplace.visualstudio.com/items?itemName=snyk-security.snyk-vulnerability-scanner) also supports detecting vulnerable libraries that were imported using static script import statements.

For example, if the `lodash` library imported from a CDN were to use a vulnerable version range or was known to include malicious code, Snyk will append in-line annotations to drive the developer’s attention to the security risk.

![](/images/blog/polyfill-supply-chain-attack-js-cdn-assets-sk0gjx34.png)

## Protecting against CDN supply chain attacks

The recent attack on the JavaScript polyfill project highlights the critical importance of supporting resources across the web ecosystem, and CDNs are a significant part of that. Supply chain security concerns often revolve around open source package registries such as PyPI and npm but the JavaScript polyfill attack reminded us that CDNs are also an incredible building block of the web.

Following are some best practices you should consider to help protect from such attacks:

Use trusted CDNs: Only use CDNs from reputable providers. For example, Cloudflare is well-known for its robust security measures and reliability.

Replace polyfill clone: Cloudflare introduced a polyfill clone at [https://cdnjs.cloudflare.com/polyfill](https://cdnjs.cloudflare.com/polyfill), which they recommend you use as a drop-in replacement.

Monitor dependencies: Regularly audit and monitor all third-party scripts and dependencies.

Subresource integrity: Tools like Subresource Integrity (SRI) can help ensure that the content delivered by a CDN has not been tampered with and can be pinned to an expected version/hash that has been audited and known to be clear of malicious or otherwise undesired behavior.

Content Security Policy (CSP): Implement a strong CSP to restrict the sources from which scripts can be loaded. This can prevent malicious scripts from being executed. Since polyfills are often included in the critical path of application loading, they run with the same permissions as any other JavaScript on the page, making them a prime target for attackers aiming to exploit this trust. This risk underscores the importance of using secure and reputable CDNs, implementing robust security measures like Content Security Policy (CSP), and regularly auditing third-party dependencies to safeguard against such vulnerabilities.

Regular updates: Keep all libraries and dependencies up-to-date. Many attacks exploit known vulnerabilities that have been patched in later versions.

Alternative solutions: Evaluate whether polyfills are still necessary for your project. As browsers modernize, many features provided by polyfills are now natively supported. Highly consider vendoring your dependencies with your own project assets instead of reliance on third-party providers such as CDNs.