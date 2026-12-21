---
description: A new principle: a version says what it promises and leads to the exact code; semantic versions for what others depend on, calendar versions for a deployed app, set by the pipeline, tagged, reported by the running app, only ever going up.
---

## What changed

A new principle, Versions Say What They Promise, with six rules. Every build gets one version, set by the pipeline and never typed by hand; each version leads back to its exact code through a tag or a commit; the running app reports its version in its logs, its error reports and a version endpoint; versions only go up. And the scheme follows who depends on the thing: something others depend on is versioned semantically, a deployed app that nothing depends on by calendar (year, month, day and a counter). A versioning guide covers the details (counting the counter from the tags, one release at a time, the version compiled in, app store limits), with a release pipeline example.

## Why

A bug report that says "latest" cannot be reproduced, and a number that promises nothing wastes what a version can say. A dependant reads a promise in a library's number; a person reads a date in an app's.

## How to migrate

1. Add a coverage file for each of the six rules (`design-principles coverage init`); mark the two scheme rules not applicable where they do not describe the project.
2. Move the version out of any file a person edits: let the release pipeline compute it and create the tag.
3. Have the running app log its version at start, attach it to error reports and answer it at a version endpoint.
4. Move a deployed app with a semantic-style number to a calendar version at its next release.

## How to enforce

Five rules can be checked mechanically in the release pipeline and a test; `versions-say-what-they-promise.depended-on-uses-semantic-versions` needs a reviewer. The enforcement pages give the idea, none built yet.
