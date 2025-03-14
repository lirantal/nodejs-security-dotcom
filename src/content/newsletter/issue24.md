---
title: "container security"
author: "Liran Tal"
description: 
pubDate: 2025-03-17
slug: "f"
draft: true
image: ~/../public/images/newsletter/support-for-nodejs-config-file.png
---

## Headlines



---

[Eric Allam](https://x.com/maverickdotdev) from Trigger.dev shared a story about a container downtime error:

> We had 7 minutes of downtime this morning because our "http://entrypoint.sh" script that is our docker CMD didn't have `set -e`, leading to a previously failed prisma migration to go unnoticed.

![container downtime error](/images/newsletter/container-downtime-error.png)


---