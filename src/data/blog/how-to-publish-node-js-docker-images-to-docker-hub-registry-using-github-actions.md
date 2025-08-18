---
canonical_url: https://snyk.io/blog/how-to-publish-node-js-docker-images-to-docker-hub-registry-using-github-actions/
categories: []
description: Learn how to publish Node.js projects as Docker images that we build
  to the public Docker Hub registry.
draft: false
image: ~/assets/images/blog/how-to-publish-node-js-docker-images-to-docker-hub-registry-using-github-actions-x4u9mt2x.jpg
keywords: []
pubDate: '2021-08-09'
slug: how-to-publish-node-js-docker-images-to-docker-hub-registry-using-github-actions
tags: []
title: How to publish Node.js Docker images to Docker Hub registry using GitHub Actions
---

In a previous post, we presented a step-by-step tutorial on [how to publish Node.js Docker images to GitHub Packages registry using GitHub Actions](https://snyk.io/blog/managing-node-js-docker-images-in-github-packages-using-github-actions/). In this post, we’ll focus on publishing the Docker image that we build to the public Docker Hub registry.

Why is this useful you might ask? The Docker command line application `docker` has a default registry setting for `docker.io` which points to the Docker Hub registry. This provides a nice developer experience of pulling images by the `&lt;user&gt;/&lt;repository&gt;` convention, such as the following, if you wanted to use the Snyk CLI as a Docker image:

```javascript
1docker pull snyk/snyk-cli
```

In this article, we’ll go through a step-by-step walkthrough of configuring another Docker image build and publish workflow, which can work side-by-side with the previous workflow we presented for GitHub Packages registry.

Just like the previous post, this one follows up on Dockly, the open source Node.js command line tool for managing docker containers from the CLI, and shows how to push a Docker image to Docker Hub. You can view [the final workflow in Dockly’s GitHub repository](https://github.com/lirantal/dockly/blob/main/.github/workflows/docker-publish-to-dockerhub.yml).

## Create a GitHub Actions workflow

To add a new workflow, you can simply create a new file in the `.github/workflows/` directory, or browse to your open source repository on GitHub, click the Actions tab, and then click on New Workflow and begin a new workflow:

![](/images/blog/how-to-publish-node-js-docker-images-to-docker-hub-registry-using-github-actions-jt32redu.png)
Choose the filename for the Docker Hub publish workflow file, such as `docker-publish-to-dockerhub.yml`.

If you’re doing this from the GitHub UI, it may pre-populate the workflow file, in which case just remove it and add the following:

```javascript
1name: "Docker: Docker Hub"
2345# separate terms of service, privacy policy, and support
678on:
91011    tags: [ 'v*.*.*' ]
12  pull_request:
131415env:
1617  IMAGE_NAME: ${{ github.repository }}
```

We have outlined each of these in detail in the [previous article](https://snyk.io/blog/managing-node-js-docker-images-in-github-packages-using-github-actions/), but to recap:

This Docker Hub workflow will run on every push, tags release, and pull request made to the main branch of the repository.

The global environment variables define the `REGISTRY` to `docker.io` which means our images will be pushed and available from Docker Hub, and the `IMAGE_NAME` set to the GitHub username and repository name. If you have a different Docker Hub username, then you might need to tweak this one.

Next, we’ll define our jobs, in which we will establish a process of building the Docker image, and then publishing it.

## Login to Docker Hub and build and publish the Docker image

Next, we will need to perform the following actions:

Login to Docker Hub, for which we will need to create a token in Docker Hub and set it up as a repository secret in the GitHub repository settings.

Extract metadata of the Docker image that we build, so it is available to the build process of the image.

Push the Docker image that was built to Docker Hub.

The above is established with the following code snippet, which needs to be added to the workflow contents that we created in the previous step:

```javascript
1jobs:
2345    permissions:
67      packages: write
89    steps:
1011        uses: actions/checkout@v2
121314        if: github.event_name != 'pull_request'
15        uses: docker/login-action@28218f9b04b4f3f62068d7b6ce6ca5b26e35336c
16        with:
1718          username: ${{ secrets.DOCKERHUB_USERNAME }}
19          password: ${{ secrets.DOCKERHUB_TOKEN }}
202122        id: meta
23        uses: docker/metadata-action@98669ae865ea3cffbcbaa878cf57c20bbf1c6c38
24        with:
2526          flavor: |
27            latest=true
2829303132        uses: docker/build-push-action@ad44023a93711e3deb337508980b4b5e9bcdc5dc
33        with:
3435          push: ${{ github.event_name != 'pull_request' }}
36          tags: ${{ steps.meta.outputs.tags }}
37          labels: ${{ steps.meta.outputs.labels }}
```

Once you applied the workflow file and merged it to the main branch, you should hopefully end up with a successful build that results in a new Docker image pushed to the Docker Hub  registry:

![](/images/blog/how-to-publish-node-js-docker-images-to-docker-hub-registry-using-github-actions-gqoc7hvs.jpg)
[A known caveat](https://github.com/docker/build-push-action/issues/21#issuecomment-869190032) is that, at this point in time, the Docker Hub repository that you publish the image to doesn’t automatically populate with a proper description and README contents, because this is not available in the official `docker/build-and-push` GitHub Action.

If you’d like to seek this capability out, the maintainers recommend the marketplace’s GitHub Action [Docker Hub Description](https://github.com/marketplace/actions/docker-hub-description) and point to an example reference in their docs which you can adopt.

## Pulling Docker images from Docker Hub registry

To fetch the new Docker image from Docker Hub, all you need to do is run the familiar `docker pull `command, such as:

```javascript
1$ docker pull &lt;user&gt;/&lt;repository&gt;
2Using default tag: latest
3latest: Pulling from &lt;user&gt;/&lt;repository&gt;
45de8ecf497b75: Pulling fs layer
678d0f4259cb643: Waiting
91011
```

## Are you pushing vulnerable Docker images?

Why stop here? You can find, monitor, and even fix vulnerabilities in Docker images with Snyk. You can adopt whichever workflow that suits best, whether you prefer the [CLI](https://docs.snyk.io/scan-containers/snyk-cli-for-container-security), or [import Docker images directly from Docker Hub](https://support.snyk.io/hc/en-us/articles/360003946977-Docker-Hub-add-projects-and-images-to-the-Snyk-UI) so you can monitor them for security vulnerabilities.

My colleague Eric Smalling wrote a detailed best practices guide on [Developer Driven Workflows – Dockerfile &amp; image scanning, prioritization, and remediation](https://snyk.io/blog/dockerfile-optimization-and-docker-image-security-scanning/) if you want to deepen your knowledge on this.Lastly, there’s a [Snyk GitHub Action](https://github.com/marketplace/actions/snyk) you can use in the GitHub Actions ecosystem to scan for security vulnerabilities in open source libraries, and container images.

## Go deeper

If you’d like to further explore best practices for building Docker images, I suggest the following:

[10 best practices to containerize Node.js web applications with Docker](https://snyk.io/blog/10-best-practices-to-containerize-nodejs-web-applications-with-docker/)

[Docker for Node.js developers: 5 things you need to know not to fail your security](https://snyk.io/blog/docker-for-node-js-developers-5-things-you-need-to-know/)

And if you didn’t read the previous article and would like to publish Docker images to GitHub Packages, then read up on [how to publish Node.js Docker images to GitHub Packages](https://snyk.io/blog/managing-node-js-docker-images-in-github-packages-using-github-actions/) registry using GitHub Actions.

## Developer-first container security

Snyk finds and automatically fixes vulnerabilities in container images and Kubernetes workloads.

[Book a live demo](https://snyk.io/schedule-a-demo/)[Start free](https://app.snyk.io/login)