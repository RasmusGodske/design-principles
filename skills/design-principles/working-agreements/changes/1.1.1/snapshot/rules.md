---
type: lookup-reference
title: Working Agreements — rules
description: Every rule of Working Agreements, each as one statement with its stable key.
---

# Working Agreements — rules

## Rules
- `working-agreements.placed-in-known-folder`: An agreement file lives in the root agreements directory or in a module's agreements folder.
- `working-agreements.deepest-folder-placement`: An agreement lives in the deepest folder that contains all the code it governs.
- `working-agreements.root-index-lists-all`: The root agreements index links every agreement in the repository.
- `working-agreements.module-index-lists-all-below`: A module's own index links every agreement inside the module and its nested sub-modules.
- `working-agreements.link-says-when`: Every link to an agreement says when to read it, starting with "read when" or "read always".
- `working-agreements.opens-with-read-when`: Each agreement opens with its own read-when line, in the same words as every link to it.
- `working-agreements.module-agreement-has-checks`: A module's agreement has a section of numbered checks to run before changing that part.
- `working-agreements.rule-has-level`: Each rule in an agreement sits under the heading for asking first or the heading for saying it in the pull request.
- `working-agreements.root-says-how-to-ask`: The root agreements contain one agreement saying how to ask a person and that asking is not stopping.
- `working-agreements.is-an-agreement`: An agreement says who decides, not how code should be written.
- `working-agreements.not-duplicated-across-siblings`: An agreement that governs two sibling modules lives once, in their nearest common parent.
- `working-agreements.traces-to-person-decision`: An agreement traces to a person's decision that the pull request names.
- `working-agreements.agreement-change-says-so`: A pull request that adds or changes an agreement says so in its description.
- `working-agreements.agreement-change-waits-for-owner`: A pull request that adds or changes an agreement waits for the owner's decision.
- `working-agreements.pull-request-states-task-and-checks`: A pull request says what it was asked to do and which agreements applied, with what was checked and asked.
- `working-agreements.deleted-with-its-code`: When the code an agreement governs is deleted, the agreement and every index link to it are deleted too.

## Retired

None yet.
