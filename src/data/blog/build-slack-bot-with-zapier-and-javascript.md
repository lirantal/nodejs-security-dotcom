---
canonical_url: https://snyk.io/blog/build-slack-bot-with-zapier-and-javascript/
categories: []
description: In this article you’ll learn, how to build a Slack bot integration, create
  Triggers and Actions workflows in Zapier to post messages to a Slack channel, use
  a Reddit API key to access posts using native Reddit Access Tokens and Refresh Tokens,
  and more.
draft: false
image: ~/assets/images/blog/build-slack-bot-with-zapier-and-javascript-n5cx1yvv.jpg
keywords: []
pubDate: '2022-08-30'
slug: build-slack-bot-with-zapier-and-javascript
tags: []
title: How to build a Slack bot with Zapier and JavaScript to fetch trending topics
  on Reddit
---

Reddit is a good place to stay in the loop when it comes to web development news, and if you’re like me, you probably follow subreddits like r/node or r/javascript. I recently found a great way to build a Zapier Reddit integration with just my JavaScript knowledge — so I can share those trending Reddit posts in my team’s channel.

In this article you’ll learn:

How to build a Slack bot integration.

How to create Triggers and Actions workflows in Zapier to post messages to a Slack channel.

How to use a Reddit API key to access posts using native Reddit Access Tokens and Refresh Tokens.

How to access Reddit posts using the anonymous JSON endpoint.

Writing JavaScript code (compatible with Node.js version 10, notice it’s End of Life) to fetch Reddit information with the `node-fetch` HTTP client.

### What can you do with a Slack bot?

This tutorial teaches you how to write a Slack bot in JavaScript, but Zapier’s feature rich API ecosystem allows you to connect many other sources of information to the Slack bot API. While this Slack bot tutorial focuses on JavaScript, you can also write a Slack bot Node.js application with Zapier’s HTTP web hooks if you host your Node.js applications in the cloud.

## Building a Zapier Reddit integration to process new trending topics

### What is Zapier?

Zapier is an automation platform that allows you to integrate with many other platforms, in order to connect them and produce a workflow. It’s mostly used for APIs and native integrations when those are available in the Zapier marketplace, but it further shines by providing you with raw input and output from the integration points, and allowing you to customize the workflow process through code.

To facilitate the Slack bot integration we will be using Zapier, which already has its own native integration with Slack — meaning we don’t need to host our bot in a dedicated server or create yet another separate Slack bot integration.

Since we have the Slack bot integration with Zapier, our next steps will be to:

Define a schedule for the integration to run. This can be a recurring schedule in which the Zapier task will fire off and start processing.

Define a custom JavaScript code task in Zapier, to fetch our trending topics of interest from Reddit’s JSON endpoint.

Format the trending topics to our liking, and send them to a Slack channel through the native Slack bot integration Zapier has built-in.

In the Zapier workflow UI, this entire process looks like:

![](/images/blog/build-slack-bot-with-zapier-and-javascript-natmrkot.jpg)

### The Trigger: Every Week in Schedule by Zapier

We begin by setting up the recurring schedule for the Zapier workflow. Specifically, I’ve chosen to run it every Monday at 8AM UTC time:

![](/images/blog/build-slack-bot-with-zapier-and-javascript-rtvjoe9n.jpg)

### How do you automate Slack messages?

In this Slack bot tutorial, we’ve chosen to use a timely schedule triggered by Zapier. However, the Zapier API platform has many other triggers that can drive Slack automations. Some examples are: Twitter mentions, Google Sheets updates, Google Calendar event updates, RSS feed updates, and others which you can plug in to your Slack bot JavaScript automation. You can even [automate Snyk security notifications](https://snyk.io/blog/make-snyk-notifications-work-for-you/) for your team’s vulnerability tracking!

### Action: Run JavaScript in Code by Zapier

Now that we’ve defined the time-based trigger to fire off the workflow, we can begin creating actions to perform some tasks. The Zapier integration allows us to connect the data processed from these tasks, and feed it into the next action in the chain.

Choose a `Run JavaScript in Code by Zapier` type of actions. In the `Event` configuration, choose `Run JavaScript`. The initial setup should look as follows:

![](/images/blog/build-slack-bot-with-zapier-and-javascript-93vm8x99.jpg)
Then, expand the Setup up action configuration, where we’ll add the relevant JavaScript code that fetches information from the Reddit API endpoint for our trending topics.

## How to use Reddit API key

There are several ways to retrieve reddit news. We’ll to cover two ways to receiving updates on interesting Reddit threads:

Using a Reddit API key, which requires signing up with a Reddit user account.

Using a publicly available Reddit API endpoint.

If you only need read access to subreddits and trending posts, use the simpler workflow that doesn’t involve the Reddit oAuth API workflow — and jump to the 2nd part of this Reddit API access chapter.

### Register for Reddit API key

Start with navigating to the [Reddit API application preferences](https://www.reddit.com/prefs/apps) and click the `Create an app` button on the bottom of the screen. Then, enter the information for your API use-case. You’ll need to set the type of application to `webapp` and provide a redirect URI to process the access tokens.

![](/images/blog/build-slack-bot-with-zapier-and-javascript-dgrhstfz.jpg)
You will then receive your `ClientID` and `ClientSecret`, with which you can make API calls. If you’re unsure how to query the Reddit API and work through the Reddit oAuth workflow, review the other getting started tutorials such as this one about [scraping Reddit](https://browntreelabs.com/scraping-reddits-api-with-snoowrap/).

It’s important to note that you’re expected to read through [Reddit’s API Access terms](https://www.reddit.com/wiki/api/) to familiarize yourself with Reddit API rules and conditions you must meet.

### Reddit API JavaScript example

We’ll focus on fetching the interesting Reddit threads using JavaScript. To do so, we’ll need the `ClientID` and `ClientSecret` credentials mentioned above as well as the `refresh_token` value, which exists if you’ve opted-in to create a permanent Reddit oAuth access token.

The following is a good example of a Reddit API key that queries subreddit posts using native JavaScript code. Replace the `ABCD` text below with the above mentioned Reddit credentials for the code snippet to function properly:

```javascript
1js
2  // start -- get access token
3   const clientId = ‘ABCD’;
4   const clientSecret = ABCD’;
56   const dataSecrets = `${clientId}:${clientSecret}`;
7   const text = Buffer.from(dataSecrets).toString("base64");
89   var url = new URL('https://www.reddit.com/api/v1/access_token');
10   var params = {grant_type: 'refresh_token', refresh_token: ‘ABCD'};
11
1112   url.search = new URLSearchParams(params).toString();
1213
1314    const settings = {
1415        method: 'POST',
16        headers: {
1617            'User-Agent': 'query-api 1.0',
18            'Accept': 'application/json',
19            'Authorization': `Basic ${text}`,
20        },
2021        credentials: 'omit'
22    };
2223
2324    const res = await fetch(url.href, settings);
2425    const body = await res.json();
2526    const accessToken = body.access_token;
2627
2728    // -----------------------------------------------------
2829    // make reddit api request
2930    const params2 = {'limit': 3, 't': 'week'};
31    const url2 = new URL('https://oauth.reddit.com/r/node/top');
32    url2.search = new URLSearchParams(params2).toString();
3334    const settings2 = {
35        method: 'GET',
36        headers: {
37            'User-Agent': 'query-api 1.0',
38            'Accept': 'application/json',
39            'Authorization': `Bearer ${accessToken}`,
4041        credentials: 'omit'
424344    const res2 = await fetch(url2.href, settings2);
45    const body2 = await res2.json();
4647    let data = [];
48    let message = `Top Node.js posts this week:\n\n`;
4950    const topPosts = body2.data.children;
51    topPosts.forEach((post) =&gt; {
5253          link: post.data.url,
54          redditLink: post.data.permalink,
55          text: post.data.title,
56          score: post.data.score,
57          replies: post.data.num_comments
585960        const text = post.data.title;
61        const redditLink = post.data.permalink;
6263        message = message + `&lt;https://reddit.com${redditLink}|${text}&gt; \n`;
646566    return {id: 1, message: message};
```

This Reddit API JavaScript code snippet uses the `refresh_token` to query the Reddit API and request an `access_token`. Once we obtain the Reddit API access token, we can create a new HTTP request — which fetches trending Reddit posts submitted to the `r/node` subreddit. Finally, we loop through all the post data and create a message string that will be passed to our next action.

Two important observations from the previous code snippet:

You’ll note that the correct, and up to date, API to query the Reddit data is the use of `t` query parameter used in `params2`. However, some outdated tutorials and guides still mention the use of `time` instead.

Another interesting point is that, since Zapier limits us to an old version of `node-fetch` running on an End of Life version of the Node.js runtime (Node.js v10), you can actually use the URL object directly to make HTTP requests:

js    const url2 = new URL('[https://oauth.reddit.com/r/node/top'](https://oauth.reddit.com/r/node/top'));    const res2 = await fetch(url2, settings2);

```javascript
1js
2    const url2 = new URL('https://oauth.reddit.com/r/node/top');
3    const res2 = await fetch(url2, settings2);
```

For other API operations, you may refer to the complete and up to date [Reddit API documentation](https://www.reddit.com/dev/api/oauth/) page for all the available endpoints about Reddit accounts, history, subreddit moderation, and other capabilities.

### Querying Reddit information with the public JSON endpoint

Before moving on with the other JavaScript Zapier action, let’s quickly cover how you can query a Reddit API, without needing to authenticate using oAuth, or any other type of API key.

Reddit makes the subreddit thread information available in a JSON format using the following endpoint, which is public and unauthenticated:

```javascript
1sh
2https://www.reddit.com/r/node/top.json
```

You can even request the Top posts from this subreddit, and provide a timeframe for that, by appending the following query parameters:

```javascript
1sh
2https://www.reddit.com/r/node/top.json?limit=1&amp;t=month
```

The JSON response from Reddit will be something similar to the following:

```javascript
1json
23  "kind": "Listing",
4  "data": {
5    "after": "t3_vuyxes",
6    "dist": 1,
7    "modhash": "6v201d03619751a685b19dcf05febbf88ed6d115afa5d16b78",
8    "geo_filter": "",
9    "children": [
1011        "kind": "t3",
12        "data": {
13          "approved_at_utc": null,
14          "subreddit": "node",
15          "selftext": "",
16          "author_fullname": "t2_7eb9a4k5",
17          "saved": false,
18          "mod_reason_title": null,
19          "gilded": 0,
20          "clicked": false,
21          "title": "Deno in 2022",
22          "link_flair_richtext": [],
23          "subreddit_name_prefixed": "r/node",
24          "hidden": false,
25          "pwls": 6,
26          "link_flair_css_class": null,
27          "downs": 0,
28          "top_awarded_type": null,
29          "hide_score": false,
30          "name": "t3_vuyxes",
31          "quarantine": false,
32          "link_flair_text_color": "dark",
33          "upvote_ratio": 0.92,
34          "author_flair_background_color": null,
35          "subreddit_type": "public",
36          "ups": 745,
37          "total_awards_received": 0,
38          "media_embed": {},
39          "author_flair_template_id": null,
40          "is_original_content": false,
41          "user_reports": [],
42          "secure_media": null,
43          "is_reddit_media_domain": true,
44          "is_meta": false,
45          "category": null,
46          "secure_media_embed": {},
47          "link_flair_text": null,
48          "can_mod_post": false,
49          "score": 745,
50          "approved_by": null,
51          "is_created_from_ads_ui": false,
52          "author_premium": false,
53          "thumbnail": "",
54          "edited": false,
55          "author_flair_css_class": null,
56          "author_flair_richtext": [],
57          "gildings": {},
58          "content_categories": null,
59          "is_self": false,
60          "mod_note": null,
61          "created": 1657363081,
62          "link_flair_type": "text",
63          "wls": 6,
64          "removed_by_category": null,
65          "banned_by": null,
66          "author_flair_type": "text",
67          "domain": "i.redd.it",
68          "allow_live_comments": true,
69          "selftext_html": null,
70          "likes": null,
71          "suggested_sort": null,
72          "banned_at_utc": null,
73          "url_overridden_by_dest": "https://i.redd.it/hjv8r84ttia91.jpg",
74          "view_count": null,
75          "archived": false,
76          "no_follow": false,
77          "is_crosspostable": true,
78          "pinned": false,
79          "over_18": false,
80          "all_awardings": [],
81          "awarders": [],
82          "media_only": false,
83          "can_gild": true,
84          "spoiler": false,
85          "locked": false,
86          "author_flair_text": null,
87          "treatment_tags": [],
88          "visited": false,
89          "removed_by": null,
90          "num_reports": null,
91          "distinguished": null,
92          "subreddit_id": "t5_2reca",
93          "author_is_blocked": false,
94          "mod_reason_by": null,
95          "removal_reason": null,
96          "link_flair_background_color": "",
97          "id": "vuyxes",
98          "is_robot_indexable": true,
99          "report_reasons": null,
100          "author": "m_ax__",
101          "discussion_type": null,
102          "num_comments": 184,
103          "send_replies": true,
104          "whitelist_status": "all_ads",
105          "contest_mode": false,
106          "mod_reports": [],
107          "author_patreon_flair": false,
108          "author_flair_text_color": null,
109          "permalink": "/r/node/comments/vuyxes/deno_in_2022/",
110          "parent_whitelist_status": "all_ads",
111          "stickied": false,
112          "url": "https://i.redd.it/hjv8r84ttia91.jpg",
113          "subreddit_subscribers": 215851,
114          "created_utc": 1657363081,
115          "num_crossposts": 0,
116          "media": null,
117          "is_video": false
118119120121    "before": null
122123
```

## Format the JavaScript response of the Zapier Action

However you obtained and formatted the Reddit JSON data, we’ll need to prepare it for consumption by the next Slack bot integration. You could do that in the prior JavaScript Zapier Action as a whole, or run it as its own dedicated Zapier Action — so you can re-use it if the Reddit format method changes.

The code snippet is rather simple, and shows you how to accept input into a JavaScript Zapier Action using the `inputData` variable, and also provide it as an output:

```javascript
1js
2const slackMessage = inputData.message
3output = [{id: 123, message: slackMessage}];
```

The array representation isn’t strictly needed, but it’s a way of letting Zapier know that it needs to repeat subsequent Actions following this one, multiple times, with each payload (or object values) in the array.

The following is a screenshot for reference:

![](/images/blog/build-slack-bot-with-zapier-and-javascript-can4551p.jpg)

## Send Channel Message in Slack

We’ve finally reached the last step of building the Slack bot Reddit automation — posting the message we’ve processed in the former steps to a Slack channel.

To do so, be sure you’ve authenticated Zapier as a general integration application into Slack, and given it access to list your Slack channels and other permissions, such as message posting.

Add a new Zapier Action, and choose Slack as the option for Application. In the Event form field, choose Send Channel Message. Then, go to the Choose Accountoption, and ideally,  enter your Slack account so that the messages will come from your user profile. Otherwise, you can use the Slack box integration account as a general user.

At the moment, this should look as follows:

![](/images/blog/build-slack-bot-with-zapier-and-javascript-n67a0fm8.jpg)
Then, proceed to Set up action and enter the following information:

The channel to post the message to (denoted as Channel option in the UI)

The Message Text option, which should be pre-populated by the prior Zapier Action `Message` field

The setup should look similar to the following:

![](/images/blog/build-slack-bot-with-zapier-and-javascript-60qj7gum.jpg)
Lastly, you can trigger a manual test execution of this Zapier workflow, which should look as follows:

![](/images/blog/build-slack-bot-with-zapier-and-javascript-em9k18pu.jpg)
After reviewing and running a test of the Zapier workflow, click the Publish Zap button — which will enable the workflow and start automating based on the recurring schedule we’ve set as a trigger.

### How do you connect Slack API to other APIs?

You can build Slack bot APIs beyond just sending a channel message with Zapier. Here are some Slack bot JavaScript ideas that you can build on top of Zapier: sending a Slack message when a Google Sheet row is updated, send approaching Google Calendar events to a Slack channel, share new Twitter mentions in Slack, or even just update your Slack status during Google Calendar events or based on other activities that you can connect with Zapier APIs.

## You built a Zapier Reddit integration!

Today, we learned how to build a Slack bot that automatically sends a channel message from top trending Reddit news, using a publicly accessible JSON endpoint or Reddit oAuth API key.

As a closing note, if you’re building a Slack bot integration that is powered by a JavaScript code, be sure you’re following up on relevant [JavaScript security practices](https://snyk.io/learn/javascript-security/), and understand the risks associated with that, so that you don’t endanger your business with security issues.