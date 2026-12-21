---
type: how-to-guide
title: Creating and Updating a Working Agreement
description: 'The steps to add, change, move or retire a working agreement, how to decide where it lives, how to write its read-when so it is opened only when it applies, and what a review that finds a missing agreement does. Open when you add or change an agreement, or a review shows that a collaboration rule was only in someone''s head.'
---

# Creating and Updating a Working Agreement

> Read [How working agreements work](./how-they-work.md) for the shape; this page is the procedure.

## When to write one

Write an agreement when a person says "an agent should have asked me", or when a review catches a change that was nobody's to decide alone and no agreement said so. The person's sentence is the agreement's first draft. Do not write one for a coding rule (that is a rule or a principle) or for something that applies to everything and everyone ("write good code").

## Create

1. **Name what it governs.** The code, or the whole repository.
2. **Place it** by the one rule: the deepest folder that contains all the code it governs. A module: that module's `working-agreements/`. Everything or nothing in particular: the root `working-agreements/`. Two sibling modules: their nearest common parent, once.
3. **Write the Read when line first.** If you cannot say in one line when it applies, it is two agreements, or not an agreement. Be specific enough that a builder working elsewhere skips it.
4. **Write the body** in the shape of [how they work](./how-they-work.md): what is decided alone, what is run by whom, and for a module the numbered checks.
5. **Link it from the root index and from the README of its module and of every module above it**, with the same read-when, in one line each.
6. **Run the repository's docs lint.** The agreement check fails on a misplaced agreement, a missing index link, a link without its read-when, and a file without its own.

## Who decides an agreement

**Agents may write and propose agreements, but a pull request that adds or changes an agreement always waits for the owner's decision, and says so** in its description. Nothing an agent writes here takes effect until the owner merges it.

## Update

- A change to when it applies changes **every** read-when line: in the file, in the root index and in each module index that lists it.
- A check that no longer holds is deleted, not left to mislead. A check that was missed in a real case is added, with the smallest wording that would have caught it.
- A person's decision that changes an agreement is written into it in the same change.

## Move or retire

- When the code an agreement governs moves, the agreement moves with it, and its index links (the root's and its modules') are updated. When it widens to cover a sibling module, it moves up to the nearest common parent.
- When the code is deleted, its agreements are deleted. Every index link goes in the same change, or the lint fails.

## When a review finds a gap

The review does not carry the rule; the repository does. Add or change the agreement at the place above, rerun the review on the commit the person reviewed, and confirm it now raises what they raised and stays quiet on what they were happy with.
