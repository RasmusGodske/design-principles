---
type: binding-rule
title: Lens - correctness and scope
description: Checklist for whether a change does what its pull request says and nothing else; runs on every change.
triggers:
  - "**"
---

# Lens: correctness and scope

1. The pull request's description says what the change was asked to do; the diff does that.
2. Nothing was lost: no rule, example, link target or enforcement page was deleted or weakened without the description saying so.
3. No behaviour of the tooling changed unsaid.
4. Links and references in changed files resolve; a moved page left no dangling reference.
5. A rule's meaning did not change while its wording was described as a clean-up.
