---
title: "Example scheduled post"
slug: "example-scheduled-post"
excerpt: "Example post prepared for scheduled publishing."
status: scheduled
draft: true
publishAt: "2026-05-23T09:00:00.000Z"
date: "2026-05-23T09:00:00.000Z"
topicCluster: "scheduled publishing"
priority: 1
internalLinks: []
license: cc-by-nc-sa-4-0
image: /images/placeholder-card.svg
---

This example shows the frontmatter contract for scheduled publishing.

The GitHub Actions scheduler will publish it when `publishAt` is due by changing `status` to `published`, setting `draft: false`, and adding `publishedAt`.
