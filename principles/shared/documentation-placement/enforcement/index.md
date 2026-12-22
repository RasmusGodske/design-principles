---
type: index
title: Documentation Placement — enforcement
description: How each rule of Documentation Placement can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Documentation Placement — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `documentation-placement.generated-docs-kept-apart`: a script finds hand-written files in the generated area and marked documents outside it.
- `documentation-placement.elevated-doc-marked`: a script checks the marker on documents in the elevation area.
- `documentation-placement.docs-folder-has-several-files`: a script counts files in each docs directory.
- `documentation-placement.docs-folder-has-index`: a script checks for an index in each docs directory and that it links every file.
- `documentation-placement.index-named-readme`: a script finds index-like names outside the tool subtrees.
- `documentation-placement.templates-single-source`: a script finds byte-identical markdown files in different places.
- `documentation-placement.generated-docs-marked`: a script checks the marker on documents in the generated area.
- `documentation-placement.no-process-identifiers`: a script searches durable documents for the project's identifier patterns.

## Needs review

- `documentation-placement.self-evident-code-undocumented`: ask of each new doc-comment what a reader would lose without it.
- `documentation-placement.altitude-by-knowledge`: ask whether each new sentence is behavior (a README) or a local why (a doc-comment).
- `documentation-placement.no-restating-the-code`: ask whether deleting the document would lose any knowledge.
- `documentation-placement.describes-code-then-beside-it`: ask what the document primarily describes and where that code lives.
- `documentation-placement.cross-cutting-central`: ask which single code area, if any, owns the concept.
- `documentation-placement.one-canonical-home`: ask whether two documents have the same reader and the same job.
- `documentation-placement.elevated-doc-enumerates-locations`: ask whether the elevated document lists where each part of the flow lives.
- `documentation-placement.audience-tree-states-audience`: ask whether the root of the tree says who should read it.
- `documentation-placement.contract-and-reference-split`: ask whether one file is bent to serve a person and a parser.
- `documentation-placement.crosswalk-for-business-audience`: ask whether a business reader can cross from the code's symbols to the document's words.
- `documentation-placement.readme-only-for-concept`: ask what a newcomer could not infer from the directory name.
- `documentation-placement.numbering-only-for-sequences`: ask whether the steps must be performed in that order.
- `documentation-placement.no-volatile-state`: ask whether a plausible change to the code or process would make the sentence false, and no script would notice.
- `documentation-placement.working-docs-outside-durable-trees`: ask whether a plan, a scratch note or a status file sits in a durable tree.

## Not worth enforcing

(none)
