---
type: lookup-reference
title: How Working Agreements Work
description: 'The exact shape of a working agreement and of the root index that links them, what counts as an agreement, and how an agreement differs from a design principle, a rule and a README. Open when you need the format, or are unsure whether something belongs in an agreement.'
---

# How Working Agreements Work

> Read the [README](./README.md) first for why agreements exist and the one rule for where they live.

## What an agreement is, and is not

An agreement answers **who decides**. It is one of:

- a *boundary*: "this kind of change is fine for an agent to make alone" (a look change);
- a *gate*: "this kind of change is not the agent's to decide: do these checks, then ask this person" (a change to how prices are calculated);
- a *hand-off*: "this step is a person's" (merging).

It is **not**:

- a design principle (how code should be shaped, in any repository);
- a coding rule that a linter or reviewer checks in the diff (those live in the rules layers of the repository);
- a module's README (what the module hides and its public surface), though it sits beside it.

A test: if the sentence names a person, a role, or a check that ends in asking someone, it belongs here. If it says how to write the code, it belongs in a principle or a rule.

## The shape of one agreement

A markdown file in a `working-agreements/` folder, with frontmatter (`type: binding-rule`, a `title`, a `description`) and this body:

```markdown
# <What the agreement is about>

**Read when:** <one line: the work in front of you that makes this apply>. <Optionally: and not otherwise.>

<One short paragraph: what is agreed, and why.>

## What an agent decides alone
- ...

## Say it in the pull request
- <allowed, but stated plainly so the reviewer and the owner see it>

## Ask first
- <run it by <a person or role> before doing it>

## Checks before changing this part   (a module agreement always has this)
1. <A concrete check: where to look, what to look for.>
2. ...
```

- The **Read when** line is the first line after the title. It matches the line in the index.
- Every rule is at one of **three levels**: *decided alone*, *say it in the pull request*, or *ask first*. The last two are the two levels of an agreement; the first is what needs no mention. Short lists, in the words of the work, never "use your judgement". A section with nothing in it is left out.
- **Checks before changing this part** is mandatory in a module agreement: concrete, in order, each one something a person could verify was done.

## How to ask a person

The principle does not say *how* to ask: not every project has the same tools. **Each repository's root agreements say how to ask a person**, in one agreement, and every other agreement's "run by a person" points at it. That agreement also says what asking does not mean: asking is not stopping. If the question does not block the work, the agent carries on with the parts that do not depend on the answer and comes back when it is answered; whether it blocks is the agent's own judgement, and it says which it chose.

## The root index

`working-agreements/README.md` (`type: index`) has one list. **Every agreement in the repository is on it**, root-level and module-level, one line each, in this shape:

```markdown
- [Scope of changes](./scope-of-changes.md): read always, before you change anything.
- [Changing how prices are calculated](../services/pricing/working-agreements/changing-calculation.md): read when you change how a price or an invoice total is calculated or what a stored quote holds.
```

The text after the colon starts with **read when** or **read always**. That is the contract with the reader: they open the ones whose words match their work, and skip the rest.

## A module's index

A module's `README.md` (its index) has a short **Working agreements** section that lists, with a read-when line each, **every agreement inside that module and inside its nested sub-modules**. A reader of one module's README then sees all the agreements underneath it without searching. The root index also lists them. In a module `billing` with a sub-module `pricing` holding an agreement, `pricing/README.md`, `billing/README.md` and the root index all link it.

```markdown
## Working agreements
- [Changing how prices are calculated](./working-agreements/changing-how-prices-are-calculated.md): read when you change how a price is calculated; not otherwise.
```

## Keeping it true

The repository's lint check for agreements, run with its other documentation checks and in its CI, fails when:

- an agreement file is outside both kinds of place (a module folder's `working-agreements/` or the root `working-agreements/`);
- an agreement is not linked from the root index, or from the README of every module that contains it;
- a link in an index does not say when to read it;
- an agreement does not open with its own **Read when** line.
