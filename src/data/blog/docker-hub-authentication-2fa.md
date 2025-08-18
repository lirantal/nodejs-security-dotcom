---
canonical_url: https://snyk.io/blog/docker-hub-authentication-2fa/
categories: []
description: 'In October 2019, in order to improve the Docker Hub authentication mechanism,
  Docker rolled out a beta release of two-factor authentication (also known as 2FA). '
draft: false
image: ~/assets/images/blog/docker-hub-authentication-2fa-mlfb3ph3.png
keywords: []
pubDate: '2021-03-15'
slug: docker-hub-authentication-2fa
tags: []
title: 'Docker Hub authentication: Is 2021 the year you enable 2FA on Docker Hub?'
---

Judging by the reactions I saw in the audience during my past talks on “[Securing Containers By Breaking In](https://www.youtube.com/watch?v=7hIkMWVgcO8)”, as well as recent reactions on Twitter, not many know about Docker Hub’s fairly recent [multi-factor authentication](https://en.wikipedia.org/wiki/Multi-factor_authentication) feature.

In October 2019, in order to improve the Docker Hub authentication mechanism, Docker [rolled out a beta release of two-factor authentication](https://www.docker.com/blog/designing-docker-hub-2fa/) (also known as 2FA). This new capability further strengthens the software supply-chain security of the primary and largest hub of docker container images and applications.

One of the topics I discussed during my talks was the state of 2FA availability for maintainers and developers across the [npm registry](https://www.npmjs.com/) and the [Docker Hub registry](https://hub.docker.com/). I was aiming to gauge the audience’s reaction to the following slide which declares that not a single account on Docker Hub had enabled 2FA!

![](/images/blog/docker-hub-authentication-2fa-sz1fkd8p.jpg)
What’s behind this number?

Simply put, Docker Hub authentication didn’t support multi factor mechanisms up until October 2019. If we look at other registries to draw some comparisons - data shared about the npmjs registry in January 2020 shows that only 9.27% of all developers enabled 2FA. Given the fact that 2FA was introduced on npmjs in late 2017, developers are lagging behind on their software supply chain security.

## Docker Hub rolling 2FA

Given Docker Hub’s position as the primary software registry for container images, hosting millions of docker images, software supply chain security clearly needs to be taken seriously.

The Docker team’s announcement on the Github repository about their plans to roll out 2FA support for Docker Hub authentication was warmly welcomed by the community.

![](/images/blog/docker-hub-authentication-2fa-48x41y7j.jpg)
In October 2019 the beta version of 2FA support for Docker Hub was officially announced, and available for users to enable.

## Enable Two-Factor Docker Hub Authentication

We have previously outlined [10 Docker Image Security Best Practices](https://snyk.io/blog/10-docker-image-security-best-practices/) to follow. The support of 2FA in Docker Hub authentication is a significant step forward in docker image security and software supply-chain. It is in your project’s best interest if you enabled it. This way, you reduce the risk that an attacker can compromise your account and inject malicious docker container images to the container registry.

### How to enable Two-Factor Authentication on Docker?

To enable 2FA, head over to your account’s security settings on [Docker Hub](https://hub.docker.com/settings/security) and follow the guidelines on enabling 2FA. Once you’re done, consider sharing the good news and spreading the word! 

![](/images/blog/docker-hub-authentication-2fa-2ji1lt9p.png)

## Your container image security

### Is 2FA for Docker Hub enough for security?

Securing access to your image repositories is great, now let’s talk about the images themselves. Snyk Container Scanner allows developers to scan images for CVEs right from your desktop, a real game changer for developer first security. Try if for yourself by [installing the Snyk CLI](https://docs.snyk.io/snyk-cli/install-the-snyk-cli) and running this simple command (replace `node:latest` with your image tag):

```bash
1$ snyk container test node:latest
234567891011Tested 410 dependencies for known issues, found 211 issues.
1213141516Recommendations for base image upgrade:
171819202122
```

If you have the Dockerfile for your image available, you can get ever more details by adding `--file Dockerfile` to the above command. You can read more advanced command line usage on [Snyk’s Container CLI documentation site](https://docs.snyk.io/scan-containers/snyk-cli-for-container-security).

Snyk Container scanning can also integrate directly with your Docker Hub repositories, providing full observability into security vulnerabilities pushed there. It also can monitor and alert you to vulnerabilities found in your images in the future, even if you haven’t changed or pushed new images there.

Snyk is free for open-source and provides a free tier for private projects too, so you can [sign up with Snyk](https://snyk.io/login/) to test and fix your Docker images. Of course, don’t stop there - import your application projects too!

## Developer-first container security

Snyk finds and automatically fixes vulnerabilities in container images and Kubernetes workloads.

[Book a live demo](https://snyk.io/schedule-a-demo/)[Start free](https://app.snyk.io/login)More Docker security practices to follow up on:

[10 best practices to containerize Node.js web applications with Docker](https://snyk.io/blog/10-best-practices-to-containerize-nodejs-web-applications-with-docker/)

[10 best practices to build a Java container with Docker](https://snyk.io/blog/best-practices-to-build-java-containers-with-docker/)

[Docker for Node.js developers: 5 things you need to know not to fail your security](https://snyk.io/blog/docker-for-node-js-developers-5-things-you-need-to-know/)