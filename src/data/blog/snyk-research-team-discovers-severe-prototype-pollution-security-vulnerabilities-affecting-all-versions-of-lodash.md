---
canonical_url: https://snyk.io/blog/snyk-research-team-discovers-severe-prototype-pollution-security-vulnerabilities-affecting-all-versions-of-lodash/
categories: []
description: On July 2nd, 2019, Snyk published a high severity prototype pollution
  security vulnerability (CVE-2019-10744) affecting all versions of lodash, as the
  result of an on-going analysis lead by the Snyk security research team.
draft: false
image: ~/assets/images/blog/introduction-command-injection-vulnerabilities-nodejs-javascript.png
keywords: []
pubDate: '2019-07-05'
slug: snyk-research-team-discovers-severe-prototype-pollution-security-vulnerabilities-affecting-all-versions-of-lodash
tags: []
title: Snyk research team discovers severe prototype pollution security vulnerabilities
  affecting all versions of lodash
---

On July 2nd, 2019, [Snyk published a high severity prototype pollution security vulnerability](https://snyk.io/vuln/SNYK-JS-LODASH-450202/) (CVE-2019-10744) affecting all versions of lodash, as the result of an on-going analysis lead by the Snyk security research team.

UPDATE: lodash published version 4.17.12 on July 9th which includes Snyk fixes and remediates the vulnerability. We strongly recommend you update to the latest version of lodash.

No official fix for this vulnerability has been published at the time of writing this article. Snyk users are protected by applying a security patch, which is available to about 50,000 vulnerable projects, to remediate the vulnerability in lodash’s latest 4.7.11 version.

![](/images/blog/snyk-research-team-discovers-severe-prototype-pollution-security-vulnerabilities-affecting-all-versions-of-lodash-jsgw1s84.jpg)
The popular npm library is used by 4.35 million projects on GitHub alone. Just shy of 40k GitHub project stars, the library is downloaded over 80 million times each month. Needless to say, a high severity vulnerability in a library as popular as lodash affects a large proportion of npm users.

Snyk actively opened thousands of automatic fix Pull Requests to its users to remediate the vulnerability. More details on the vulnerability, and what you should do next follows below.

The news of this recent lodash security vulnerability has come to light after only three months since we [reported a similar protoype pollution vulnerability](https://snyk.io/blog/after-three-years-of-silence-a-new-jquery-prototype-pollution-vulnerability-emerges-once-again/) in the ever-popular jQuery JavaScript frontend library.

Similar to other [prototype pollution](https://learn.snyk.io/lessons/prototype-pollution/javascript/) vulnerabilities ([[1]](https://snyk.io/vuln/SNYK-JS-MERGE-72553/), [[2]](https://snyk.io/vuln/SNYK-JS-MERGIFY-72673/), [[3]](https://snyk.io/vuln/npm:merge-deep:20180215/), [[4]](https://snyk.io/vuln/SNYK-JS-HANDLEBARS-174183/), [[5]](https://snyk.io/vuln/npm:deep-extend:20180409/)), an implementation of unsafe recursive JSON merge may result in being able to tamper with JavaScript’s Object which influences other data-types through the prototype chain. The implications of such vulnerabilities can range from property injection to code injection and denial of service, depending on the affected use-case and whether this vulnerability can be exploited.

We have[already added the vulnerability to the Snyk database](https://snyk.io/vuln/SNYK-JS-LODASH-450202/), and if your project is being monitored by Snyk and proves to contain the vulnerable package, you will have already been notified by our routine alerts. If not, [you should test your application code repository](https://app.snyk.io/add), to see if it is affected by the vulnerable lodash version.

## About lodash security vulnerability

The function `defaultsDeep` could be tricked into adding or modifying properties of `Object.prototype` using a `constructor` payload. Following is an example of how this vulnerability will impact a JavaScript application:

```javascript

const mergeFn = require('lodash').defaultsDeep;
const payload = '{"constructor": {"prototype": {"a0": true}}}'
function check() {
    mergeFn({}, JSON.parse(payload));
    if (({})[`a0`] === true) {
        console.log(`Vulnerable to Prototype Pollution via ${payload}`);
```

After covering the basics of prototype pollutions, we can refer to the actual security fix that Snyk's engineer [Kirill](https://github.com/kirill89) had PRed to the lodash JavaScript library repository on GitHub at [https://github.com/lodash/lodash/pull/4336/files](https://github.com/lodash/lodash/pull/4336/files):

![](/images/blog/snyk-research-team-discovers-severe-prototype-pollution-security-vulnerabilities-affecting-all-versions-of-lodash-izmm3z5c.jpg)
The fix includes a safety check to ensure that we're not polluting the global object based on a key that is set to `constructor`. A test case is also added to ensure no future regressions occur.

To read more about prototype pollution vulnerabilities and how they work you’re welcome to review our [lodash vulnerability description](https://snyk.io/vuln/SNYK-JS-LODASH-450202/)

## What should I do

If you’re already using Snyk to monitor your applications, you will have already automatically protect yourself by applying the aforementioned security patch sent to you as a PR to your affected projects.

If you do not use Snyk, you can add your projects, by creating a free account and importing your projects from your code repositories into the Snyk dashboard. Upon seeing the results of your Snyk test scan, you can go ahead and have Snyk create a Pull Request that will remediate your vulnerable lodash library by applying a Snyk patch.

There isn’t currently an easy manual fix until a new version of lodash, containing the fix is released, at which point you should upgrade to the new version.

Snyk creates patches for high impact vulnerabilities, such as the case with lodash that affects millions of projects across Node.js and JavaScript ecosystems. All patches are tested rigorously in a process that ensures they apply well on supported versions of the affected library.

More in-depth review of Snyk patching process is on our documentation page at [Fixing vulnerabilities](https://snyk.io/docs/fixing-vulnerabilities/#patches) and this blog post about [Where do security vulnerabilities come from?](https://snyk.io/blog/where-do-security-patches-come-from/) from Danny Grander, our Chief of Security.

Note: When an official version of lodash is released that contains the fix to this vulnerability, Snyk monitored projects (whether currently patched or not) will automatically be sent a PR with the official library upgrade.

## Responsible disclosure

Through the security research conducted by the Snyk team in April, 2019, this and further security vulnerabilities affecting lodash were responsibly disclosed to John Dalton, maintainer of lodash.

The process included a collaboration with John in a private repository to confirm our findings and Snyk’s proposed fixes to remediate the vulnerabilities. Involved in this process was [Kirill](https://github.com/kirill89), one of Snyk’s software engineers, who raised pull requests ([[1],](https://github.com/lodash/lodash/pull/4336)[[2]](https://github.com/lodash/lodash/pull/4337)) with the fixes to lodash, both of which were merged on June 24th.

We’d like to give John a lot of credit for being so responsive and welcoming our assistance throughout the resolution of this security issue.

If you think you found a possible security vulnerability within Lodash, you can discuss this issue with us through our Vulnerability Disclosure program. More information can be found here [https://snyk.io/vulnerability-disclosure/](https://snyk.io/vulnerability-disclosure/)

## lodash npm package by numbers

First published version 7 years agoLatest version: 4.7.11 published 10 months ago on September, 2018Total vulnerabilities discovered to date: 4 (2 high, 2 medium)

![](/images/blog/snyk-research-team-discovers-severe-prototype-pollution-security-vulnerabilities-affecting-all-versions-of-lodash-07frbwgd.jpg)

## Get started in capture the flag

Learn how to solve capture the flag challenges by watching our virtual 101 workshop on demand.

[Watch now](https://go.snyk.io/240418_ctf-101-workshop.html)