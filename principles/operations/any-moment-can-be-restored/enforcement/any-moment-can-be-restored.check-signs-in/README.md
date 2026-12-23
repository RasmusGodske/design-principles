---
type: lookup-reference
title: any-moment-can-be-restored.check-signs-in
description: What a mechanical check of the rule any-moment-can-be-restored.check-signs-in looks at, and why it exists.
---

# any-moment-can-be-restored.check-signs-in

The restore check confirms that a test sign-in works.

## What it checks

The check signs in with an account made for it, against the restored database. A rehearsal with a wrong key makes it fail.

## Why

The rows can all be there and the app still not be able to use them: a missing right, another key.
