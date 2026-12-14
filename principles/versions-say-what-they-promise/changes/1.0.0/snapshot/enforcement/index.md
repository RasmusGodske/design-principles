---
type: index
title: Versions Say What They Promise — enforcement
description: How each rule of Versions Say What They Promise can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Versions Say What They Promise — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `versions-say-what-they-promise.one-version-per-build`: a release pipeline step fails when the version it is about to use is read from a file the repository holds, or when the pipeline does not create the tag it builds from.
- `versions-say-what-they-promise.version-leads-to-code`: a pipeline step after the release that fetches the tag and checks that it points at the commit that was built.
- `versions-say-what-they-promise.running-app-reports-version`: a test that starts the app, calls the version endpoint and compares the answer with the version the build was given; a second test that the start-up log line and an error report carry it.
- `versions-say-what-they-promise.versions-only-go-up`: a pipeline step that lists the existing tags, computes the highest, and fails when the new version is not strictly higher; pushing the tag then fails if it already exists.
- `versions-say-what-they-promise.deployed-app-uses-calendar-versions`: a pattern check on the new tag (four dot-separated numbers: a year, a month, a day, a counter) and on the counter (one more than the highest of the same day).

## Needs review

- `versions-say-what-they-promise.depended-on-uses-semantic-versions`: a reviewer reads the version scheme of each thing others depend on.

## Not worth enforcing

(none)
