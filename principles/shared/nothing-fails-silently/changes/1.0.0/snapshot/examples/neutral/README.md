---
type: binding-rule
title: An errors page, neutral example
description: A small invented errors page saying where errors go and how to look into them, with the scheduled jobs decided.
---

# An errors page, neutral example

```
# Where errors go

(Either this page, or one line in the repository's index: "Environment and error tracking: see the operations repository, page 'shop'.")

Tracker: the team's error tracker, project "shop-web".
Access: ask the maintainer for a seat; an agent connects its tool to the tracker with the token on the secrets list
        (entry "shop-tracker-token-production").
New errors: announced once in the team channel "shop-alerts", read during working hours.
Outside check: the uptime monitor asks /status every minute from another provider and alerts after three misses.
Alerts go to: the maintainer's pager.

# Known errors
- Slow answers from a partner's feed: their server is overloaded in the morning. Until the end of the quarter; the maintainer decides then.

# Scheduled jobs
- nightly-backup: watched; checks in at the end of each run; alert after 26 hours.
- invoice-reminders: watched; checks in at the end of each run; alert after 25 hours.
- thumbnail-cache-refresh: not watched; the cache rebuilds itself when a thumbnail is missing.
```
