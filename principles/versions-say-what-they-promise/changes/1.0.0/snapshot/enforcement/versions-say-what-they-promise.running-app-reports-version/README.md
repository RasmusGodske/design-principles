---
type: lookup-reference
title: versions-say-what-they-promise.running-app-reports-version
description: What a mechanical check of the rule versions-say-what-they-promise.running-app-reports-version, and why it exists.
---

# versions-say-what-they-promise.running-app-reports-version

The running app reports its version in its logs, its error reports and a version endpoint.

## What it checks

Does the running app write its version when it starts, attach it to every error report, and answer a request to the version endpoint with it?

## Why

The one question every bug report starts with is which build this is; the answer must not depend on anyone's memory.
