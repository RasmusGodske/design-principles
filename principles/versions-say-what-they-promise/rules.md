---
type: lookup-reference
title: Versions Say What They Promise — rules
description: Every rule of Versions Say What They Promise, each as one statement with its stable key.
---

# Versions Say What They Promise — rules

## Rules

- `versions-say-what-they-promise.one-version-per-build`: Every build gets exactly one version, set by the pipeline and never typed by hand.
- `versions-say-what-they-promise.version-leads-to-code`: Each version leads back to its exact code through a tag or a commit.
- `versions-say-what-they-promise.running-app-reports-version`: The running app reports its version in its logs, its error reports and a version endpoint.
  Applies when: the project has something that runs and can be asked, not only a library.
- `versions-say-what-they-promise.versions-only-go-up`: Each new version is higher than every earlier one, so two releases never collide.
- `versions-say-what-they-promise.depended-on-uses-semantic-versions`: Something others depend on carries a semantic version, whose major, minor and patch promise what a dependant may expect.
  Applies when: other projects depend on what the project publishes.
- `versions-say-what-they-promise.deployed-app-uses-calendar-versions`: A deployed app that nothing depends on carries a calendar version, year, month, day and a counter for that day, as in 2026.12.14.3.
  Applies when: the project is a deployed app that no other project depends on.

## Retired

None yet.
