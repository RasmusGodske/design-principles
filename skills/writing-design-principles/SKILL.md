---
name: writing-design-principles
description: How to add or change a design principle in this repository without breaking it — the structure of a principle (principle, framework examples, enforcement), how to word a rule and give it a stable key, when a change is a patch, minor or major, the change file, and the final pass that keeps every project's words out of the text. Read BEFORE touching anything under principles/, and before reviewing a change to it.
---

# Writing design principles

These principles are the one source for many projects in many stacks. A change here reaches all of them, so a change is judged on three things: would a stranger understand it, does it name nothing of the project it came from, and can a project adopt it mechanically (a key, a version, a way to check it).

Everything below is checked by CI where it can be (`npm run check`); the rest is what you and the review agent answer.

## Where a principle goes: its family

Principles live in a family folder, `principles/<family>/<principle>/`: `code`, `ux`, `shared` or `operations`. A project adopts the families that apply to it and always gets `shared`, so the family decides who is asked about a new rule. A key names the principle only, so the family never shows in a key and moving a principle between families changes none.

Pick the family by what the principle is *about*, taking the first that fits:

1. It holds for a repository of any kind, one with no application code (a deployment or documentation repository): **shared**.
2. It is about how an application is hosted, run, recovered, reached or isolated: **operations**.
3. It is about what a person sees and does at a screen: **ux**.
4. Otherwise it shapes the code of an application: **code**.

A principle that is more than one is written for the first family that fits, and may name a principle of another. A new family is a decision of the repository's owner, not part of a change to one principle. Moving a principle to another family is a change of its folder only: it carries no change file when no file's content changes, but every relative link that now crosses a family must be fixed (`npm run check` finds them), and a changed link is a change to the text: patch.

## The three parts of a principle

```
principles/<family>/<principle>/
  README.md                       the principle itself: free of any project and any tech stack, easy to read
  <other pages>.md                deeper pages, read on demand; same rule
  examples/                       neutral worked examples (pseudocode), flat files
  examples/<framework>/           the same thing in one framework: Laravel, Vue, FastAPI, Rust ...
  rules.md                        every rule as one statement with its stable key
  enforcement/index.md            the rules sorted: easy to check mechanically / needs review / not worth enforcing
  enforcement/<rule-key>/README.md      what the rule checks, and why (short)
  enforcement/<rule-key>/<stack>.md     one suggestion per stack: how to check it there
  changes/<version>/change.md     what changed in that version
  changes/<version>/snapshot/     a full copy of the principle (without changes/) at that version
```

A new principle also gets its row in the tables of its family's index, `principles/<family>/README.md` (the table of principles, which lens when, how they relate); `principles/README.md` is only the map of the families and changes when a family does. `skills/design-principles/SKILL.md` is only the entry point that points there; the standalone skill is built from both at every release (`scripts/build-skill.mjs`), and CI refuses a build whose links do not resolve inside it.

- **The principle** names no framework, no tool, no company, no product, and no path or word from the project it was written for. Its examples use invented, ordinary things (cars, invoices, orders, a library).
- **Outside sources may be linked**, in a closing "Where this comes from" section: the established research and guidance the principle restates (usability heuristics, findings on perception, a platform's published guidelines). The principle never depends on them: it reads and holds without the links, and never rests on one company's product or way of working.
- **Framework code lives only in `examples/<framework>/` and in `enforcement/`.** Never in the principle's own pages. If a rule needs a Laravel word to be understood, the rule is not yet stated generally enough.
- **Enforcement is a suggestion, never an implementation.** Show the shape of a check in that stack (a PHPStan rule, a Pest architecture test, an ESLint selector, a custom check script for Rust), in a sketch of a few lines, in the shape of the next section. Agents read these when a project adopts or upgrades, not daily. No tool in this repository runs them.
- **The root of a principle is always the newest snapshot.** The version folders are the history; the root is what you read.

## Enforcement pages

An enforcement page is for a reader or an agent from another project, who should leave with the "oh, I could do that" moment: a check they can build in their own stack in an afternoon, and what the first run will teach them. It is never a copy of a project's real check, and never uses a project's names. Where a rule has a check, its folder `enforcement/<key>/` holds:

- **`README.md`, stack-free, in this order.** The idea (**What it checks**, **Why**: what to inspect, and why it is worth a check); **A breach, and the known exceptions** (what a breach looks like, and the cases that are allowed to pass, for example paths an external protocol fixes); **The baseline** (existing breaches are listed once, a new one fails, and a fixed entry left in the list fails too, so the list only shrinks and never grows in a pull request); **Proving the check works** (a small invented example that must fail, and one that must pass).
- **One file per stack, `<stack>.md`**, with a `status` in its frontmatter. The layout is one file per stack, holding every approach for that stack; there is no folder per approach.
  - `status: written`: a check was really built and proven in that stack. It has `## Approaches` with one `### <name of the approach>` for each way to enforce the rule there (for Laravel, say, a Pest architecture test, a PHPStan rule, or a test over the route list), and each approach says **When to pick it.**, its **Trade-offs.** and shows a short **Sketch.** in a code block (about 20 lines, at most 30, with invented names); then `## Pitfalls`, what was learned the hard way (text matching gives false alarms, so parse instead: PHPStan for PHP, `syn` for Rust).
  - `status: carried-by-readme`: the rule is enforced the same way in every stack (a file-name check over known folders, say), so the README holds the whole check, including the fix when it is mechanical, and the stack file only says `## In this stack`: where the folders are and what the names are. The role-folder suffix rule is the model.
  - `status: not-written-yet`: an honest stub, for every stack where nothing has been built and proven. `## The idea` says in a few sentences how one would check it there, and `## Not written yet` says that nothing was built and the idea is untested. A stub has no code: a snippet would pretend to be a guide.

Write a full page only from a check that really exists and has been seen failing: read it, distil the lesson, and leave the names behind. A rule with a written or carried page needs the three extra README sections above; `structure` refuses a page missing a section, a written approach without trade-offs or a sketch, and a stub with code. `design-principles show <key>` marks the stubs as the idea only.

## Rules and their keys

`rules.md` lists every rule of the principle as one clear statement, with a short key beside it:

```
## Rules
- `deep-modules.public-surface-only`: A module is reached only through what it publishes; nothing outside imports its inside.

## Retired
- `deep-modules.old-rule`: retired: replaced by a stricter rule; kept so the key is never reused.
```

- **One rule, one statement, one sentence** a reviewer could answer yes or no to. If you need "and", it is two rules.
- **A key is `<principle>.<short-name>`**: lowercase words joined with hyphens, the principle's folder name first. It says what the rule is about, not where it came from.
- **A rule that applies only when something holds** may carry one indented line under it: `  Applies when: <the condition, stated generally>`. Add it only when an adopter hit the rule where it did not apply, never in a sweep over every rule. A project the condition does not describe marks the rule not-applicable. Adding, changing or removing the line asks nothing new of a project that already covers the rule, so it is a text-only change; one that narrows where the rule applies is a major (when in doubt, major).
- **A key never changes and is never reused.** Reword the statement freely; the key stays. A rule that is dropped moves to `## Retired` with the reason; its key stays taken forever.
- **The prose never uses keys.** Only `rules.md`, enforcement pages, change files, a project's coverage files and the CLI do. CI fails a key written in a principle page.
- **Every live rule is sorted in `enforcement/index.md`**, once, under one of the three headings. Rules under "easy to check mechanically" and "needs review" get a folder `enforcement/<key>/` with a short `README.md` and a file per stack, written from a proven check or an honest stub (see Enforcement pages). A rule that is not worth enforcing says why, in one line, in the index.

## Wording a rule

- Say what must be true, in the present tense, about the code or the design. "A service's name says what it provides", not "you should try to name services well".
- A rule is judged against code, so it names something a person can point at.
- State it generally first; the example comes after and in a framework folder if it needs a framework.
- Do not copy a rule from a project's own wording. Rewrite it for a stranger who has seen no codebase.

## Changing a principle: the change file

A change to a principle carries `changes/next/change.md`. When it is written, run `npm run release:apply` and commit the result: the script turns `next` into the version folder, writes the snapshot, and bumps the package and the plugin, so the release is part of the pull request (compared with `origin/main`; run it once, and undo it before running it again). CI (`structure`) refuses versions that are not the ones the keys require; after the merge, `release.yml` only tags, publishes and releases the version that is on `main`. **Never pick a version number, never edit a released `changes/<version>/` or a snapshot, never edit `package.json`'s or the plugin's version by hand.**

```
---
description: One line saying what changed, for someone choosing whether to read on.
bump: patch        # only for a change to the text alone: patch or major (see below)
# touches: [rule.key]        # optional: rule keys whose meaning this change moved though their text did not (a guide rewritten, say)
---

## What changed
## Why
## How to migrate
## How to enforce
```

- **What changed** and **Why** are for a reader deciding whether it matters to them. **How to migrate** is what a project that follows the older version does, in order. **How to enforce** says which rules (by key) are new or changed in how they are checked.
- **The version is decided from the keys, mechanically:** a new rule key is a minor bump; a key removed or renamed (moved to Retired) is a major bump; a new principle starts at 1.0.0. `npm run release:apply` computes this, and CI refuses a lower `bump` than the keys require.
- **A change to the text alone cannot be judged from the keys.** You propose `patch` (wording, a clearer example, a fix that changes nothing a project must do) or `major` (the text now asks something different of the code, though no key changed). The review agent confirms it. When in doubt, it is major: a project must hear about it.
- **`touches:`** lists rules of this principle that the change affects without changing their statement. A project's upgrade to-do asks about a rule only when its statement changed, it is new, or a change file names it here, so a rule whose meaning moved and is not named is never looked at again. Leave the line out when none did; do not list a rule just because the principle changed around it.
- **Minor** is for added keys only; you do not need to write it, the script knows.

## The final pass (do it before you open the pull request)

The core must stay agnostic, and nothing can list the words to look for: a list of forbidden words would itself name what it hides. So you do the pass, on every file you changed:

1. Read each changed file once more as a stranger who has never seen the project the change came from.
2. Look for any **word, name, path, product term, person, company, internal date or decision** that came from that project. Replace it with a plain, invented example, or delete it.
3. Look for a **framework, language or tool name** outside `examples/<framework>/` and `enforcement/`.
4. Ask of every example: would someone who has seen none of the project's code understand it?
5. Check the change file the same way: its description and migration steps name no project either.

Then run `npm run check` and open the pull request. The review agent repeats the pass with no knowledge of any project; if it finds something you missed, fix it.

## Checks

```
npm run check        # the agnostic gate, links, and the structure: keys, enforcement, versions, snapshots
node cli/bin.mjs --help
```
