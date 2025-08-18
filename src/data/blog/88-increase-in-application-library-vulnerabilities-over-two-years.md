---
canonical_url: https://snyk.io/blog/88-increase-in-application-library-vulnerabilities-over-two-years/
categories: []
description: A good number of security vulnerabilities are discovered and fixed in
  non-official channels. We measured Snyk DB to uncover 67% more vulnerabilities than
  public databases. In 2018, new disclosures for npm grew by 47%, and Maven Central
  grew by 27%
draft: false
image: ~/assets/images/blog/88-increase-in-application-library-vulnerabilities-over-two-years-hxwoz2r7.png
keywords: []
pubDate: '2019-02-26'
slug: 88-increase-in-application-library-vulnerabilities-over-two-years
tags: []
title: 88% increase in application library vulnerabilities over two years
---

Welcome to Snyk's annual State of Open Source Security report 2019.This report is split into several posts:

[Maven Central packages double; a quarter of a million new packages indexed in npm](https://snyk.io/opensourcesecurity-2019/)

88% increase in application library vulnerabilities over two years

[81% believe developers should own security, but they aren’t well-equipped](https://snyk.io/blog/81-believe-developers-should-own-security-but-they-arent-well-equipped/)

[Open source maintainers want to be secure, but 70% lack skills](https://snyk.io/blog/open-source-maintainers-want-to-be-secure-but-70-lack-skills/)

[Top ten most popular docker images each contain at least 30 vulnerabilities](https://snyk.io/blog/top-ten-most-popular-docker-images-each-contain-at-least-30-vulnerabilities/)

[ReDoS vulnerabilities in npm spikes by 143% and XSS continues to grow](https://snyk.io/blog/redos-vulnerabilities-in-npm-spikes-by-143-and-xss-continues-to-grow/)

[78% of vulnerabilities are found in indirect dependencies, making remediation complex](https://snyk.io/blog/78-of-vulnerabilities-are-found-in-indirect-dependencies-making-remediation-complex/)

Or download our lovely handcrafted pdf report which contains all of this information and more in one place.

[Download the 2019 State of Open Source Security Report](https://res.cloudinary.com/snyk/image/upload/v1551172581/The-State-Of-Open-Source-Security-Report-2019-Snyk.pdf)

A vulnerability is a vulnerability, whether known or not. The key difference between the two is the likelihood of an attacker to be aware of this vulnerability, and try to exploit it. Therefore, the better known the vulnerability is, the more urgent it is to deal with it.

A known vulnerability might have a CVE ID associated with it as part of a responsible disclosure, or it might just be disclosed on the internet or stored in open databases. These are all types of known vulnerabilities that you should prioritize eliminating as they have a higher chance of being attacked in production. After these, vulnerabilities that are captured in closed vulnerability databases or even shared in the dark web should be considered.

Vulnerabilities are found at an increasing pace, nearly doubling in the last 2 years

## [Known vulnerabilities in application libraries](https://snyk.io/blog/88-increase-in-application-library-vulnerabilities-over-two-years/#known-vulns-in-app-libraries)

Today, we’re witnessing an increase in the number of vulnerabilities reported across many of the ecosystems that we track, including PHP Packagist, Maven Central Repository, Golang, npm, NuGet, RubyGems, and PyPI.

In 2017, we saw a 43% increase of vulnerabilities reported across all registries, and in 2018 the vulnerability count grew by a further 33%.

When examining the five different ecosystems: PHP, Java, JavaScript, Python and Go, we see an increasing trend in the number of vulnerabilities disclosed across all of them since 2014.

We may see further growth in numbers from 2018 due to undisclosed vulnerabilities that will only be publicized later this year, further amplifying the direction of this trend.

In 2018, new disclosures for npm grew by 47%, and Maven Central grew by 27%

![](/images/blog/88-increase-in-application-library-vulnerabilities-over-two-years-v6ijoraz.jpg)
In 2018 vulnerabilities disclosed for PHP Packagist grew by a staggering 56%, and for Maven Central, disclosures increased by 27%. Although Golang is a smaller ecosystem, it has growing security research and reported 52% new vulnerabilities in 2018 over 2017.

Looking back at the data from 2014 in [Snyk’s vulnerability database,](https://security.snyk.io/) we see a strong overall increase in the number of vulnerabilities across the board.

Today, we track 1766 vulnerabilities in the Maven Central Repository, 1268 in npm, 746 in PHP Packagist, 807 in PyPI, and 94 in Golang.

Since 2014, the number of vulnerabilities in the Snyk database has increased by an astonishing 371%, with npm vulnerabilities increasing by an incredible 954% and Maven Central vulnerabilities increasing by 346%.

Since 2014, the number of vulnerabilities in Snyk's database for npm grew by 954% and for Maven Central by 346%

## [Trends in severity](https://snyk.io/blog/88-increase-in-application-library-vulnerabilities-over-two-years/#trends-in-severity)

When we look at vulnerability severity for application libraries disclosed over the last three years across all language ecosystems, 2018 shows a smaller number of high vulnerabilities as compared to the previous year.

However, an interesting insight for both 2017 and 2018 is that there were more high severity vulnerabilities than medium or low vulnerabilities as compared to 2016.

![](/images/blog/88-increase-in-application-library-vulnerabilities-over-two-years-fmra5aju.jpg)

## [Spotlight: Zip Slip](https://snyk.io/blog/88-increase-in-application-library-vulnerabilities-over-two-years/#spotlight-zipslip)

In 2018, the Snyk Security research team responsibly [disclosed many instances of a vulnerability dubbed Zip Slip](https://snyk.io/research/zip-slip-vulnerability/), a widespread arbitrary file overwrite critical vulnerability. It can be exploited using a specially crafted archive that holds directory traversal filenames and typically results in remote command execution.

It was discovered and responsibly disclosed by the Snyk Security team ahead of a public disclosure on 5th June 2018, and affects thousands of projects, including ones from HP, Amazon, Apache, Pivotal, and many others.

The research that spanned various ecosystems uncovered tens of vulnerabilities in libraries such as Apache Ant, adm-zip, SharpCompress and others used by thousands of projects for Java, npm, NuGet, Go, .NET, Ruby, Python and C++. Almost half of them were found to be of high severity.

"When we discovered the first instance of the Zip Slip vulnerability in a big project, it was very exciting. It was our eureka moment, but when we discovered that every other application had a vulnerable implementation, we were extremely surprised. We realized that this vulnerability wasn’t just affecting a few apps, but loads of projects across ecosystems."

![](/images/blog/88-increase-in-application-library-vulnerabilities-over-two-years-irai7di2.jpg)
![Snyk](/images/blog/88-increase-in-application-library-vulnerabilities-over-two-years-xa3tollz.svg)
Danny Grander

Founder / Chief Security Officer, Snyk

## [Spotlight: Vulnerabilities without CVEs](https://snyk.io/blog/88-increase-in-application-library-vulnerabilities-over-two-years/#spotlight-vulns-without-cves)

It is common for security teams to keep track of, and to react to, new vulnerabilities as they are disclosed through the National Vulnerabilities Database (NVD), or other public CVE repositories.

However, a good number of security vulnerabilities are discovered and fixed in non-official channels such as through informal communication between maintainers and their users in an issue tracker.

The Snyk database is carefully curated by an internal security analysts team, and tracks vulnerabilities not included in these official sources but mentioned in public locations such as forums or release notes. Using Snyk's DB as a barometer, we see it uncovers 67% more vulnerabilities than public databases.

In addition to comprehensiveness, CVEs and public databases are often slow to add vulnerabilities. If we look at npm as an example, vulnerabilities only show up in npm audit an average of 92 days after they are captured in Snyk's DB, and lag behind 72% of the time.

These gaps indicate the CVE system and public open source databases are not currently coping with the pace and volume of open source software vulnerabilities. These mechanisms should be reevaluated, and security conscious organizations should seek out commercial databases for timely and broad coverage.Continue reading:

[Maven Central packages double; a quarter of a million new packages indexed in npm](https://snyk.io/opensourcesecurity-2019/)

88% increase in application library vulnerabilities over two years

[81% believe developers should own security, but they aren’t well-equipped](https://snyk.io/blog/81-believe-developers-should-own-security-but-they-arent-well-equipped/)

[Open source maintainers want to be secure, but 70% lack skills](https://snyk.io/blog/open-source-maintainers-want-to-be-secure-but-70-lack-skills/)

[Top ten most popular docker images each contain at least 30 vulnerabilities](https://snyk.io/blog/top-ten-most-popular-docker-images-each-contain-at-least-30-vulnerabilities/)

[ReDoS vulnerabilities in npm spikes by 143% and XSS continues to grow](https://snyk.io/blog/redos-vulnerabilities-in-npm-spikes-by-143-and-xss-continues-to-grow/)

[78% of vulnerabilities are found in indirect dependencies, making remediation complex](https://snyk.io/blog/78-of-vulnerabilities-are-found-in-indirect-dependencies-making-remediation-complex/)

## Get started in capture the flag

Learn how to solve capture the flag challenges by watching our virtual 101 workshop on demand.

[Watch now](https://go.snyk.io/240418_ctf-101-workshop.html)