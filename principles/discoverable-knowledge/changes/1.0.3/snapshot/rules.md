---
type: lookup-reference
title: Discoverable Knowledge — rules
description: Every rule of Discoverable Knowledge, each as one statement with its stable key.
---

# Discoverable Knowledge — rules

## Rules
- `discoverable-knowledge.reachable-from-root`: Every governed document is reachable from the top-level README by following links.
- `discoverable-knowledge.index-lists-every-child`: An index node links every sibling document in its directory and every child index below it.
- `discoverable-knowledge.trail-is-descend-only`: An index node links only documents in its own directory and the indexes of its child directories.
- `discoverable-knowledge.frontmatter-required`: Every governed document opens with frontmatter carrying a type, a title and a description.
- `discoverable-knowledge.title-matches-heading`: A document's first heading equals its frontmatter title.
- `discoverable-knowledge.type-from-vocabulary`: A document's type is one of the project's canonical type list.
- `discoverable-knowledge.description-answers-a-question`: A document's description is one sentence that answers the question the document answers and stands alone.
- `discoverable-knowledge.link-adds-no-gloss`: A link carries no hand-written copy of the target's description; the one note it may carry is a "read when" line.
- `discoverable-knowledge.lateral-links-say-why`: A cross-reference between two content documents carries a sentence saying how they relate.
- `discoverable-knowledge.index-routes-only`: An index node routes the reader onward and holds no content that belongs in a document of its own.
- `discoverable-knowledge.one-pointer-to-ecosystem`: A self-discovering ecosystem is mentioned by one reachable document and not wired file by file.
- `discoverable-knowledge.durable-trail-excludes-working-docs`: Durable knowledge is not left in working documents; it is copied out into a trail document.
- `discoverable-knowledge.trail-independent-of-tooling`: The trail never references or depends on a coding agent's own configuration files.
- `discoverable-knowledge.sibling-depth-even`: Sibling content documents at one level answer the same shape of question at comparable depth.

## Retired

None yet.
