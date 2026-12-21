---
description: A link may carry one note, a "read when" line; index nodes are `README.md` files, as documentation placement says.
bump: major
---

## What changed

`discoverable-knowledge.link-adds-no-gloss` said a link carries no hand-written "read this when" gloss, while working agreements asked every link to carry a read-when line. The rule now says what it always meant: a link carries no hand-written copy of the target's description; the one note it may carry is a "read when" line, which is about the reader's work, not about the target. The guides also name index nodes as `README.md` files, with another name only inside a tool's own subtree, as documentation placement says. The key stays.

## Why

Two principles contradicted each other; a project could not satisfy both. Documentation placement and working agreements settled it.

## How to migrate

Rename each `index.md` that serves as a directory's index node, outside a tool's own subtree, to `README.md`, and update the links to it so the trail goes through the `README.md`. A project that deleted its read-when lines to satisfy the old wording may bring them back.

## How to enforce

A reviewer still looks for text beside a link that copies or paraphrases the target's description; a read-when line is allowed.
