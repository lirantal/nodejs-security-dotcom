---
canonical_url: https://snyk.io/blog/setup-deno-dev-container-on-github-codespaces/
categories: []
description: 'In this post, we will be exploring the world of Deno, GitHub Codespaces,
  and Dev Containers, providing you with the knowledge you need to set up your development
  environment effectively and efficiently in the cloud. Our target audience for this
  post is developers, particularly those who work with the JavaScript and Node.js
  ecosystem. '
draft: false
image: ~/assets/images/blog/setup-deno-dev-container-on-github-codespaces-eh79sgou.png
keywords: []
pubDate: '2024-07-18'
slug: setup-deno-dev-container-on-github-codespaces
tags: []
title: How to setup Deno Dev Container on GitHub Codespaces?
---

If you’ve been searching for guides and tutorials on getting started with Deno web development in a cloud IDE such as GitHub Codespaces, you’ve come to the right place.

In this post, we will be exploring the world of Deno, GitHub Codespaces, and Dev Containers, providing you with the knowledge you need to set up your development environment effectively and efficiently in the cloud. Our target audience for this post is developers, particularly those who work with the JavaScript and Node.js ecosystem. 

## What is Deno? A short introduction

[Deno](https://deno.com/) is a secure runtime for JavaScript and TypeScript, built with Rust and designed to address some of the shortcomings of Node.js. It was created by Ryan Dahl, the original creator of Node.js, and includes some significant differences, such as out-of-the-box TypeScript support, a built-in package manager, and improved security through sandboxing.

```typescript
1// Example of a simple Deno script
2import { serve } from "https://deno.land/std@0.76.0/http/server.ts";
3const s = serve({ port: 8000 });
4console.log("http://localhost:8000/");
5for await (const req of s) {
6  req.respond({ body: "Hello World\n" });
78
```

The code above is a simple HTTP server written in Deno. Notice how we directly import the `serve` function from a URL. This is one of the unique features of Deno - it uses URLs for modules, which eliminates the need for a package.json file and the `node_modules `directory.

## What are GitHub Codespaces?

GitHub Codespaces is a development environment that allows you to develop entirely in the cloud. It provides you with a fully-featured, cloud-hosted dev environment that spins up in seconds, directly within GitHub. This means you can contribute to projects, review code, or fix merge conflicts directly from your web browser, without having to setup anything on your local machine.

## What are Dev Containers?

Dev Containers, or Development Containers, are a part of the Visual Studio Code Remote - Containers extension. They allow you to define a development environment as code using a `devcontainer.json` file and then run your project inside an isolated Docker container. This means you can have a consistent and reproducible development environment that can be shared across your team, eliminating the "it works on my machine" problem ;-)

```json
// Example of a devcontainer.json file
  "name": "My Project",
  "dockerFile": "Dockerfile",
  "appPort": [3000],
  "extensions": ["dbaeumer.vscode-eslint"]
```

This `devcontainer.json` file defines a Dev Container for a simple JavaScript project. It specifies that the Dockerfile in the same directory should be used to build the container, that port 3000 should be forwarded, and that the ESLint extension should be installed in the container.

Here’s another example of a `devcontainer.json`, which can be committed to your project's repository.

```json
{
    "name": "My Project",
    "dockerFile": "Dockerfile",
    "settings": {
        "terminal.integrated.shell.linux": "/bin/bash"
    "extensions": ["dbaeumer.vscode-eslint"],
    "postCreateCommand": "yarn install"
```

In the above example, the `devcontainer.json` file tells Visual Studio Code or GitHub Codespaces to create a new Docker container using the Dockerfile in the same directory. It sets the terminal to use Bash as the default shell and installs the `eslint` extension. The `postCreateCommand` is executed after the container is created, and in this case, it runs `yarn install` to install the project's dependencies.

### Problems Dev Containers Solve for Developers

The following are some of the benefits of Dev Containers 

Consistent Development Environments - Traditionally, setting up a development environment required manual installation and configuration of software on the developer's machine. This process can lead to what is often referred to as "works on my machine" syndrome, where code runs fine on one developer's machine but fails on another due to differences in their development environments. Dev Containers solve this problem by defining the development environment as code, ensuring that every developer working on the project uses the same environment.

Simplified Developer Onboarding - Onboarding new developers onto a project can often be a time-consuming process, involving setting up their development environment and ensuring they have the correct versions of all required software. With Dev Containers, this process is significantly simplified. New developers can simply clone the project, open it in Visual Studio Code or GitHub Codespaces, and the development environment will automatically be set up for them, based on the `devcontainer.json` file.

Streamlined CI/CD -  In addition to aiding developers, Dev Containers can also streamline the Continuous Integration/Continuous Deployment (CI/CD) process. Because the development environment is defined as code, it can be used as the basis for the CI/CD environment. This ensures that the code is tested and deployed in an environment identical to the one in which it was developed.

In conclusion, Dev Containers provide a powerful tool for ensuring consistent, reproducible development environments. As we move forward to setting up Deno on GitHub Codespaces, understanding the role and benefits of Dev Containers will be key.

## Setting up Deno on GitHub Codespaces

Deploying Deno on GitHub Codespaces offers a flexible and efficient approach to writing, running, and debugging your Deno applications directly in your browser.

### Prerequisites for Setting up Deno

Before you start, ensure that you have the following:

A GitHub account.

Access to GitHub Codespaces. Visit the [GitHub Codespaces documentation](https://docs.github.com/en/codespaces) for more information on how to get access.

Basic understanding of Deno and its environment. If you're new to Deno, check out the [official Deno documentation](https://deno.land/manual).

A Deno code repository hosted on GitHub

### Launch the GitHub Codespace

If your current code repository doesn’t have a Dev Container configuration (you can tell by it not having a `.devcontainer/` directory in the root) you can still launch a GitHub Codespace, which will create a default cloud development environment for you.

From the GitHub web UI, locate the Code button on the main repository’s page, navigate to the Codespaces nested tab, and choose to create a codespace.

![Create a GitHub Codespace](/images/blog/setup-deno-dev-container-on-github-codespaces-1j3auc1f.jpg)

### Creating a devcontainer.json for Deno Development

To set up a development environment for Deno, you need to create a `devcontainer.json` file in the `.devcontainer` directory of your repository.

Unfortunately, the Deno project doesn’t have an official support outlined for a Dev Container, which would have been plug-and-play with VS Code and GitHub Codespaces. Developers have [raised this concern for a Deno Dev Container](https://github.com/denoland/deno/discussions/18144) in March 2023 so maybe we will get it at some point.

But don’t lose hope, thanks to a community of developers, you don’t have to write from scratch the Dev Container definition file and can find a [community maintained list of features](https://containers.dev/features) to be added.

Follow these steps to add the community-maintained Deno Dev Container:

In the GitHub Codespace, click `CMD+SHIFT+P` to open VS Code command palette

Choose `Codespaces: Add a Dev Container Configuration Files…` and choose `Create a new configuration` if you’re prompted to with that.

In a few seconds, you’ll be presented with a list of pre-configured Dev Container configurations

Choose “Show all definitions”, then choose “Node.js &amp; TypeScript”, then “bulleyes” as the base Docker image.

Lastly, type in “Deno” and choose the “Deno (via GitHub Releases)” option and choose the “Keep defaults” option.

![Create a Deno Dev Container on GitHub Codespaces](/images/blog/setup-deno-dev-container-on-github-codespaces-xhg5kbrb.jpg)
Once you’ve confirmed this selection the VS Code IDE will open a newly created file in the repository at `.devcontainer/devcontainer.json` with the following contents:

```json
// For format details, see https://aka.ms/devcontainer.json. For config options, see the
// README at: https://github.com/devcontainers/templates/tree/main/src/typescript-node
	"name": "Node.js &amp; TypeScript",
	// Or use a Dockerfile or Docker Compose file. More info: https://containers.dev/guide/dockerfile
	"image": "mcr.microsoft.com/devcontainers/typescript-node:1-20-bullseye",
	"features": {
		"ghcr.io/devcontainers-contrib/features/deno:1": {}
	// Features to add to the dev container. More info: https://containers.dev/features.
	// "features": {},
	// Use 'forwardPorts' to make a list of ports inside the container available locally.
	// "forwardPorts": [],
	// Use 'postCreateCommand' to run commands after the container is created.
	// "postCreateCommand": "yarn install",
	// Configure tool-specific properties.
	// "customizations": {},
	// Uncomment to connect as root instead. More info: https://aka.ms/dev-containers-non-root.
	// "remoteUser": "root"
```

Commit the file to the repository and let’s restart the GitHub Codespace for the new Deno Dev Container development environment to start:

Open up the VS Code command palette with `CMD+SHIFT+P` again

Choose `Codespaces: Full Rebuild Container`

Confirm the choice and you’ll see the page reload with a new environment setup:

![](/images/blog/setup-deno-dev-container-on-github-codespaces-1yb9lb9j.jpg)

### Test Deno Dev Container

Once the new Deno Dev Container development environment is ready you can open up the Terminal pane and confirm you have a properly configured Node.js and Deno versions ready to start coding:

![Deno Dev Container development environment on GitHub Codespaces](/images/blog/setup-deno-dev-container-on-github-codespaces-e1mjam5b.jpg)

## Suggested VS Code Extensions for Deno and TypeScript

If you’ve been using VS Code, you are already aware of the many extensions and their benefits to help streamline your software development. These extensions provide extra functionality, enhance development workflow, and can make coding a more enjoyable and productive experience.

Remember that VS Code extensions are plugins designed to augment the core features of the editor, and they are mostly developed and contributed by the community and should be well-audited and reviewed to avoid introducing malware and security issues. I’m bringing this up specifically due to a [security research Snyk conducted in 2021 which yielded many security vulnerabilities found in VS Code extensions](https://snyk.io/blog/visual-studio-code-extension-security-vulnerabilities-deep-dive/). I urge you to act responsibly when installing IDE extensions.

### Code Linter for Deno Development

The Deno ecosystem is relatively new, but it has matured rapidly with a growing collection of VS Code extensions that cater to its unique capabilities. Here are a few recommended extensions for Deno development:

Deno (denoland.vscode-deno): This is the official VS Code extension for Deno. It provides IntelliSense, linting, formatting, and debugging capabilities for Deno projects. The extension automatically infers your project's configuration based on the `deno.json` or `deno.jsonc` file in the root of your workspace.

```json
   {
       "compilerOptions": {
           "lib": ["deno.ns", "deno.unstable"]
```

To add the `denoland.vscode-deno` VS Code extension to a Dev Container, the best way is to add an `extensions` field to your `devcontainer.json` file. Then add `denoland.vscode-deno` to the `extensions` array in that file.Here is how you can configure it:

```json
{
  "name": "Node.js &amp; TypeScript",
  "image": "mcr.microsoft.com/devcontainers/typescript-node:1-20-bullseye",
  "extensions": [
    "denoland.vscode-deno"
```

This configuration makes it so that VS Code will automatically install the `denoland.vscode-deno` extension in the Dev Container whenever you open your project in a container.

Deno Standard Library Snippets (justjavac.vscode-deno): This extension provides helpful snippets for the Deno standard library, making it easier to use the official Deno modules in your project.

### Deno Code Security with Snyk

With the increasing complexity of software applications and the common use of open-source npm libraries in Node.js and Deno development, the importance of code security has never been more critical. A single vulnerability in your code can lead to devastating consequences, including data breaches, financial losses, and tarnished brand reputation.

A secure codebase is not just about preventing attacks; it's also about building trust with your users. They need to know their data is safe and that the software they're using has been crafted with their security in mind.

In the world of JavaScript, whether [Node.js, Deno, or even Bun](https://snyk.io/blog/javascript-runtime-compare-node-deno-bun/), there are numerous libraries and packages developers use to speed up development and make their applications more efficient. However, each added 3rd-party dependency from the npm registry introduces potential risk. That's where Snyk comes in.

[Snyk](https://snyk.io/) is a developer-first security tool that helps developers find and fix vulnerabilities in your open-source dependencies and also in their code.

Do you want to find security vulnerabilities in your Deno code and your nested dependencies? Install and enable the Snyk VS Code extension to the Deno Dev Container:

```json
{
  "name": "...",
  "image": "...",
  "extensions": [
    "snyk-security.snyk-vulnerability-scanner"
```

You then get seamless and real-time security linter in your code where Snyk can identify vulnerable code paths such as the following SQL injection in a Node.js code:

![SQL injection in VS Code](/images/blog/setup-deno-dev-container-on-github-codespaces-hqc4kt47.png)
If you want to learn more about secure coding and SQL injections I recommend visiting this short interactive [Snyk Learn tutorial](https://learn.snyk.io/lesson/sql-injection/) on code security for JavaScript developers.

### Deno TypeScript development extensions

TypeScript is a statically typed superset of JavaScript that adds optional types, classes, and modules to the language. It's widely used in modern web development, and there are numerous VS Code extensions that support and enhance TypeScript development:

TypeScript Hero (rbbit.typescript-hero): TypeScript Hero provides advanced TypeScript functionality, such as automatic imports, code generation, and refactoring.

TSLint (ms-vscode.vscode-typescript-tslint-plugin): TSLint is a linter for TypeScript. It enforces coding style rules and helps to catch common errors early in the development process.

Prettier - Code formatter (esbenp.prettier-vscode): Prettier is an opinionated code formatter. It can be used with TypeScript to automatically format your code to a consistent style.

To enable Prettier for TypeScript, add the following configuration to your `.prettierrc` file:

```json
   {
       "semi": true,
       "trailingComma": "all",
       "singleQuote": true,
       "printWidth": 80,
       "tabWidth": 2
```

Remember, the extensions you choose should align with your project requirements and coding style. These recommended extensions are just a starting point for exploring what's possible with VS Code, Deno, Snyk, and TypeScript.