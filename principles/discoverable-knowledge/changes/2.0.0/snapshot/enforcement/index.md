---
type: index
title: Discoverable Knowledge — enforcement
description: How each rule of Discoverable Knowledge can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Discoverable Knowledge — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `discoverable-knowledge.reachable-from-root`: a script walks the link graph from the root and lists documents it never reaches.
- `discoverable-knowledge.index-lists-every-child`: a script compares each directory's files with the links of its index.
- `discoverable-knowledge.trail-is-descend-only`: a script rejects links from an index that skip a level.
- `discoverable-knowledge.frontmatter-required`: a script parses the frontmatter of each governed file.
- `discoverable-knowledge.title-matches-heading`: a script compares the title with the first heading.
- `discoverable-knowledge.type-from-vocabulary`: a script warns on a type outside the list.

## Needs review

- `discoverable-knowledge.description-answers-a-question`: ask whether a reader could decide to open the document from the description alone.
- `discoverable-knowledge.link-adds-no-gloss`: ask whether the text beside a link copies or paraphrases the target's description (a "read when" line is the one allowed note).
- `discoverable-knowledge.lateral-links-say-why`: ask what the sentence next to a lateral link tells the reader about the relationship.
- `discoverable-knowledge.index-routes-only`: ask whether anyone would open the index for its own content.
- `discoverable-knowledge.one-pointer-to-ecosystem`: ask whether the trail says the ecosystem exists and how it is discovered.
- `discoverable-knowledge.durable-trail-excludes-working-docs`: ask whether a link from the trail points into a working-document area.
- `discoverable-knowledge.trail-independent-of-tooling`: ask whether any trail document points into tool configuration as its source of truth.

## Not worth enforcing

- `discoverable-knowledge.sibling-depth-even`: a matter of judgement, and the checks for missing and incomplete indexes already catch the cases that strand a reader.
