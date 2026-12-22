---
type: lookup-reference
title: Documentation Placement — rules
description: Every rule of Documentation Placement, each as one statement with its stable key.
---

# Documentation Placement — rules

## Rules
- `documentation-placement.altitude-by-knowledge`: Each piece of knowledge is written at the altitude it belongs to: behavior, intent and constraints in a README, a local why in a doc-comment.
- `documentation-placement.no-restating-the-code`: A document does not restate what a single class and its doc-comment already say.
- `documentation-placement.describes-code-then-beside-it`: A document that describes one cohesive code area lives beside that code.
- `documentation-placement.cross-cutting-central`: A document that explains a concept not tied to one code location lives in a central docs tree.
- `documentation-placement.one-canonical-home`: A concept has one canonical document per audience and kind, and any other copy is a pointer to it.
- `documentation-placement.elevated-doc-enumerates-locations`: A document elevated for scattered code names every location it covers.
- `documentation-placement.elevated-doc-marked`: An elevated document is marked as elevated because the code is scattered.
- `documentation-placement.audience-tree-states-audience`: A documentation tree written for a distinct audience states at its root who it is for and who it is not for.
- `documentation-placement.contract-and-reference-split`: Knowledge needed by both a person and an automated consumer is split into a machine-readable contract file and a human reference file.
- `documentation-placement.crosswalk-for-business-audience`: A document elevated for a business audience carries a table mapping code terms to domain terms.
- `documentation-placement.docs-folder-has-several-files`: A docs directory holds more than one file.
- `documentation-placement.docs-folder-has-index`: Every docs directory has an index naming its scope and listing its files.
- `documentation-placement.readme-only-for-concept`: A directory gets its own README only when it is a domain concept worth explaining or carries a non-obvious constraint.
- `documentation-placement.index-named-readme`: Index documents are named README.md, except inside the subtree of a tool that forces another name.
- `documentation-placement.numbering-only-for-sequences`: Files carry numeric prefixes only for a genuinely sequential, dependency-ordered process stated in the directory index.
- `documentation-placement.templates-single-source`: A reusable template exists in one canonical home and is not copied.
- `documentation-placement.self-evident-code-undocumented`: Self-evident code gets no doc-comment.
- `documentation-placement.generated-docs-marked`: A generated document is marked "generated, do not hand-edit".
- `documentation-placement.generated-docs-kept-apart`: Generated documents are kept apart from hand-written ones.
- `documentation-placement.no-volatile-state`: A document states no counts, present lists, exact signatures or "for now" facts that the code already holds, unless a script checks them against the code or they record how things were on a given date.
- `documentation-placement.no-process-identifiers`: A durable document contains no sprint number, phase label or task identifier.
- `documentation-placement.working-docs-outside-durable-trees`: In-flight working documents live in a dedicated working-document area, outside the durable trees.

## Retired

None yet.
