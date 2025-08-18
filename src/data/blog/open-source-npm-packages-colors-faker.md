---
canonical_url: https://snyk.io/blog/open-source-npm-packages-colors-faker/
categories: []
description: Snyk issued a Denial of Service security vulnerability for colors@1.4.1,
  following this vulnerable code. We highly recommend you revert to colors@1.4.0,
  and pin your dependencies’ versions to avoid blind upgrades of the offending version.
  We also recommend you migrate to a different package.
draft: false
image: ~/assets/images/blog/open-source-npm-packages-colors-faker-0ixi8s0p.png
keywords: []
pubDate: '2022-01-09'
slug: open-source-npm-packages-colors-faker
tags: []
title: Open source maintainer pulls the plug on npm packages colors and faker, now
  what?
---

On January 8, 2022, the open source maintainer of the wildly popular npm package [colors](https://snyk.io/advisor/npm-package/colors), published `colors@1.4.1` and `colors@1.4.44-liberty-2` in which they intentionally introduced an offending [commit that adds an infinite loop](https://github.com/Marak/colors.js/commit/074a0f8ed0c31c35d13d28632bd8a049ff136fb6) to the source code. The infinite loop is triggered and executed immediately upon initialization of the package’s source code, and would result in a Denial of Service (DoS) to any Node.js server using it.

TL;DR: Snyk issued a [Denial of Service security vulnerability for colors@1.4.1](https://security.snyk.io/vuln/SNYK-JS-COLORS-2331906), following [this vulnerable code](https://github.com/Marak/colors.js/commit/074a0f8ed0c31c35d13d28632bd8a049ff136fb6#diff-92bbac9a308cd5fcf9db165841f2d90ce981baddcb2b1e26cfff170929af3bd1R18). We highly recommend you revert to `colors@1.4.0`, and pin your dependencies’ versions to avoid blind upgrades of the offending version. We also recommend you migrate to a different package. Continue reading for more information on scope, impact, and recommended counter-measures.

## About `colors`

The `colors` open source npm package receives over 20 million downloads a week and is a key ecosystem project with JavaScript and Node.js developers, powering a great set of projects. GitHub records show that the `colors` project is used within more than 4 million other projects, and npmjs.org shows this npm package is dependent upon by 18,962 other packages.

The following are a handful of projects that depend upon `colors`:

The [prompt](https://snyk.io/advisor/npm-package/prompt) command-line helper (~500,000 weekly downloads)

Unicode table formatting [cli-table3](https://snyk.io/advisor/npm-package/cli-table3) (~7 million weekly downloads)

AWS’s own [aws-cdk](https://snyk.io/advisor/npm-package/aws-cdk) (~2 million weekly downloads)

In fact, the broken `colors@1.4.1` version impacts a large amount of users and is not to be taken lightly. According to the package page statistics on npmjs, we learn that this version has been downloaded 95,397 times at the time of writing this blog post:

![](/images/blog/open-source-npm-packages-colors-faker-9q20aumi.png)

## The breaking code

The following offending code was introduced to the vulnerable `colors` library:

```javascript
1for (let i = 666; i &lt; Infinity; i++;) {
2   if (i % 333) {
3       // console.log('testing'.zalgo.rainbow)
45   console.log('testing testing testing testing testing testing testing'.zalgo)
6
```

This infinite loop code, located in the `index.js` file of the package’s source code will break any usage of the package while printing some very unsettling zalgo text to the terminal:

![](/images/blog/open-source-npm-packages-colors-faker-jc4do3yn.jpg)

## I am dependent on this `colors` package, what should I do to mitigate this?

If you are currently impacted by the `colors` incident due to using the broken version `1.4.1`, we recommend that you revert back to the latest known-good `colors@1.4.0` version which doesn’t include the offending infinite loop code. For example, to pin down the stable and safe version of the `colors` package in your `package.json` file, replace the following:

```javascript
1"colors":"^1.4.0"
```

with:

```javascript
1"colors":"1.4.0"
```

For a future reference, we recommend the following best practices to be taken with managing open source libraries in your projects:

Pin your dependencies, either in your `package.json` or by using a lockfile. This will help you avoid install-time resolutions of newer versions, which would’ve exposed you to install the `1.4.1` patched version of `colors` that introduced the issue.

This incident should prompt you to consider moving to an alternative color handling package, such as [chalk](https://snyk.io/advisor/npm-package/chalk).

Review the maintenance and sustainability aspects of open source packages you are intending to use, and ensure they have a proper governance model, such as multiple contributors.

## Faker.js: Same maintainer, same story?

This event follows a similar incident related to the popular npm package faker (known broadly as [Faker.js](https://github.com/Marak/faker.js/)), maintained by the same person. Faker is a project used by many developers to generative massive amounts of fake data, such that is commonly used in software testing practices.

Faker receives 2 million weekly downloads, and is also quite popular as a dependency for JavaScript and Node.js projects. However, on January 5th, 2022, the open source repository on GitHub for this package received a forced commit which completely reverted the package’s original source code:

![](/images/blog/open-source-npm-packages-colors-faker-gwcxhpen.jpg)
Respectively, the `faker` npm package version has been promoted to `6.6.6`, and published to the public npmjs registry as an empty package which contains no source code.

![](/images/blog/open-source-npm-packages-colors-faker-33anxcs8.jpg)
The maintainer [created an issue](https://web.archive.org/web/20210704022108/https://github.com/Marak/faker.js/issues/1046) stating that they will no longer maintain the package for free:

![](/images/blog/open-source-npm-packages-colors-faker-b8sewu8r.jpg)
The author later removed the GitHub repository sourcing the project, likely causing a large disruption to thousands of developers using this package, now potentially seeking migration paths.

Later, they published an [article](https://web.archive.org/web/20210628030444/https://marak.com/blog/2021-04-25-monetizing-open-source-is-problematic) regarding the matter in their personal blog, fleshing out the failed attempts at getting the project monetized or sponsored, expressing that the current state of donations is unsustainable and that "Like most of us, I have people who depend on me and I have bills to pay".

As the same maintainer takes part in about 170 other npm packages, this very well may not be the end of this story.

## Dangers of open source governance and funding models

This event follows a general trend in the open source community, regarding the liability of companies and organizations that depend on open source code in production to build their products.

Following the release of the offending code in `colors`, the maintainer also opened a GitHub issue themselves, discussing the matter, in which they generally joke about not being able to find the cause of this “bug” and not having time to handle it.

![](/images/blog/open-source-npm-packages-colors-faker-t4cwb83d.jpg)
Marak continues by tagging other highly prolific Node.js developers to help out with the matter, but none of them has real access to the project repository:

![](/images/blog/open-source-npm-packages-colors-faker-ew7bzrmx.jpg)
These incidents fall in line with a recent trend of discussion in the open source community, with more and more open source maintainers expressing their dissatisfaction with corporations and organizations monetizing and using open source software in their products.

[Responding to open source criticism post-Log4Shell](https://snyk.io/blog/responding-to-open-source-criticism-post-log4shell/), we recently addressed maintainers' hardships in sustaining healthy open source software without funding.

We may observe a continuing trend of maintainers completely blocking off access to their packages. While the sentiment is definitely understandable and the arguments valid, it should be noted that this approach of blocking access to open source packages will also result in hurting other open source developers and maintainers.

## Adopting open source security best practices

Using open source software means we need to properly assess the risks of such incidents, and other security, and legal issues, and be well prepared to handle as they unfold. Even better, if we can adopt best practices to avoid and mitigate potential supply chain security issues.

We recommend the following practices and reading content to better position yourself in future situations like this:

You should review the maintenance and sustainability status of open source projects. The [Snyk Advisor](https://snyk.io/advisor/), is such a tool that helps to gauge a package's health score.

[10 npm Security Best Practices](https://snyk.io/blog/ten-npm-security-best-practices/) mentions the importance of enabling two-factor authentication, pinning down dependencies with proper lockfile usage, and others.

Read up on [securing your modern software supply chain](https://snyk.io/blog/software-supply-chain-security/) with topics like dependency confusion, typosquatting and malicious packages

Practical advice on how Snyk helps [preventing malicious packages and supply chain attacks](https://snyk.io/blog/preventing-malicious-packages-and-supply-chain-attacks-with-snyk/)

## Get started in capture the flag

Learn how to solve capture the flag challenges by watching our virtual 101 workshop on demand.

[Watch now](https://go.snyk.io/240418_ctf-101-workshop.html)