---
type: lookup-reference
title: data-minimization.no-committed-secrets
description: What the check looks at for the rule "No credential or token is committed to the repository."
---

# data-minimization.no-committed-secrets

> No credential or token is committed to the repository.

## What it checks

A secret scanner runs in CI over the changes, and occasionally over the full history, and fails the build on a finding.

## Why

A secret in a committed artifact is compromised the moment it lands, whatever is deleted later.
