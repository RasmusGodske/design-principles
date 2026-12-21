# Coverage: how a repository says how it follows the principles

Like an audit form. A repository that follows these principles keeps a folder at its root, `design-principle-coverage/`: one markdown file per rule, named by the rule's key, in one folder per principle (or flat, see below).

```
design-principle-coverage/
  sources.json                                   the families adopted, and the checks, review lenses and Claude rules the files may name
  deep-modules/
    deep-modules.public-surface-only.md
    deep-modules.one-obvious-place.md
  acting-on-behalf/
    ...
```

A file:

```markdown
---
status: checked            # checked | review | not-yet | not-applicable
check: module-boundaries   # the check that covers it (status checked)
version: 1.2.0             # the principle version this was last looked at against
---

Every module publishes through `public/`; the `module-boundaries` architecture test fails the build on an
import of anything else. Two legacy modules are on the test's baseline, which only shrinks.
```

| `status` | Names | The body says |
|---|---|---|
| `checked` | `check:` the name of the check that fails when the rule is broken | how the check covers it, and what it does not |
| `review` | `lens:` the review lens, or `claude_rule:` the Claude rule, that makes a reviewer look | what the reviewer asks |
| `not-yet` | nothing | **why not yet**, and what would close it |
| `not-applicable` | nothing | **why** the rule does not apply here |

`sources.json` is the list of names a coverage file may use. Each name is a small keyed object: where it lives (`files`, one key per file, no lists), where its baseline of old breaches lives (`baseline`, optional), and free text for people (`note`, optional):

```json
{
  "checks": {
    "module-boundaries": {
      "files": { "test": "tests/Architecture/ModuleBoundariesTest.php", "config": "ci/architecture.yml" },
      "baseline": "tests/Architecture/module-boundaries-baseline.json"
    }
  },
  "lenses": { "structure": { "files": { "checklist": ".claude/review/structure.md" } } },
  "claude_rules": { "services": { "files": { "rule": ".claude/rules/services.md" }, "note": "the first page of it only" } }
}
```

The earlier forms (a path, a list of paths, `{ "path": ..., "note": ... }`) are still read, with one warning; write them in the form above.

**A rule that applies only in some projects.** A rule may carry an `Applies when:` line in the principle's `rules.md` (`design-principles show <key>` prints it). A project the condition does not describe marks the rule `not-applicable` and says so in the reason, for example "no frontend built from component packages". The line is a hint, not a gate: the CLI never skips a rule for you, and the file is still needed.

**Old code that still breaks a rule.** The four statuses stay. A `checked` or `review` file may carry `legacy: <name>`, where `<name>` is an entry of `sources.json` (the check or lens the file names, for example `legacy: module-boundaries`): the rule holds for new code and is guarded, and old code still breaks it, the known breaches listed in that entry's `baseline`. It tells "all good" apart from "guarded, old breaches remain". The CLI opens the baseline: it fails when the name is not an entry, the entry has no `baseline`, or the file is missing, and it warns when the baseline is empty, so `legacy:` can go. A baseline is empty when the file holds nothing, an empty JSON list or object, or only comments. The summary counts the files with a non-empty baseline (`2 with legacy breaches, baselined`), and `coverage --review` shows it. On `review` it means the same: a reviewer holds new code to the rule, and the known old breaches are the ones the baseline lists. It is not allowed on `not-yet`: a rule nobody guards has no baseline to point at. A prose reason for old breaches goes in the file's body or the entry's `note`.

**A lens may name one point.** `lens: structure#3` says point 3 of that lens file; the CLI checks that the file has a numbered item `3.` (`- 3.` and `**3.**` count). A point may carry a label before its number, like `structure#DM17` for an item `- **DM17.** ...`. Write it without a space before the `#` (`structure#3`): the frontmatter reads ` #` as the start of a comment. The point numbers live in your lens file, so renumbering it fails the check instead of silently pointing at another point.

A file may name several sources: `check: [module-boundaries, import-lint]`, or a block list under `lens:`. A check that is one step over several files lists them under their own keys in `files`; the `note` says what it covers when the source is one case in a mixed file (`"no-secrets": { "files": { "config": ".gitleaks.toml" }, "note": "one rule of the scanner; the rest is unrelated" }`).

Every file named in `files` must exist; each name in a file must be in `sources.json`.

A check or lens that has no file of its own (a compiler flag, a scanner run by a CI step) still needs one file in `sources.json`: point at the file that configures it (a config file, the workflow step's file) and say what it covers in the `note`.

**A lens point cites a rule; it does not restate it.** Review documentation mostly refers elsewhere and adds only what to look at in this repository: a lens point is a label, a rule key and where to look (`- **DM17.** \`deep-modules.public-surface-only\`: look at the imports of the modules folder`). The words of the rule come from the installed version: `design-principles lens structure` (a name in `sources.json`, or a path) prints the lens with each cited rule's statement under its point, and fails on a cited key that is not a rule of the installed version or is retired. The review agent reads that output.

**Rule keys are file names.** `deep-modules.public-surface-only` becomes `design-principle-coverage/deep-modules/deep-modules.public-surface-only.md`, so a repository's own checks over file names (a banned-word scan, a naming lint) see the key. A key can contain a word that check bans (a rule about legacy code has `legacy` in its key); exclude `design-principle-coverage/` from such a scan rather than rename the file, because the file name must be the key. The folder is named after the principle, and a lint that treats a folder of that name as something of its own (an agreements folder, say) would take it for one. Either exclude `design-principle-coverage/` from that lint, or keep the files flat: a file may sit directly in `design-principle-coverage/` instead of in its principle's folder (`design-principle-coverage/working-agreements.module-agreement-has-checks.md`), and `coverage init --flat` writes them that way. A rule has one file, in one place. To move existing files from one layout to the other, run `design-principles coverage move --flat` (or `--folders`): it prints the `git mv` and `rmdir` commands and changes nothing itself. Other loose files in the folder (a README, a dotfile) are ignored; a loose `.md` file whose name looks like a rule key (`word.word`) is read as a rule file, so a mistyped key fails.

## Families: which principles a repository follows

The principles come in families (`code`, `ux`, `shared`, `operations`; the map is `principles/README.md`). A repository says which it adopts with `families` in `design-principle-coverage/sources.json`:

```json
{ "families": ["code", "shared"], "checks": {}, "lenses": {}, "claude_rules": {} }
```

- **`shared` is always adopted**, whether listed or not: it holds what applies to any repository.
- **A repository that says nothing adopts `code`, `ux` and `shared`**, which is every principle there was before the families. Naming `operations` asks for no rule today: the family holds no principle yet.
- **Only the adopted families count.** `coverage init` writes a file for their rules only; `coverage`, `--strict`, the upgrade to-do, `--review` and `whatsnew` cover them only. A name that is not a family, or a `families` that is not a list of names, fails the check.
- **Files of a family that is not adopted** are not checked and not asked for; the check warns once, naming the principles, so they can be deleted (or the family adopted). A key never changes with the family, so adopting a family later needs no rename.
- `coverage init --families code,shared` writes that line into a `sources.json` it creates; an existing `sources.json` is never changed.

## Starting

`npx @rasmusgodske/design-principles coverage init` writes a `not-yet` file for every rule of the adopted families that has none (version of the installed principle, a placeholder reason) and a `sources.json` naming the families if there is none (`code`, `ux` and `shared`, or what `--families` says). It never overwrites a file, so it is also how a new version's new rules get their files. The check passes at once, with one warning per file whose reason is still the placeholder; replace each with the truth. `coverage --help` prints the commands.

## What the CLI checks

`npx @rasmusgodske/design-principles coverage` fails when:

- an installed rule has no file;
- a file names a key that is not a rule of the installed version (or is retired);
- a file is in the wrong principle's folder, has no valid `status`, or has no `version`;
- a `checked` file has no `check`, or a `review` file has neither `lens` nor `claude_rule`;
- a named check, lens or Claude rule is not in `sources.json`, or its file does not exist;
- a `not-yet` or `not-applicable` file gives no reason;
- a file claims a version newer than the installed principle.

It does not fail on a file last looked at against an *older* version when its rule asks nothing new. The upgrade to-do lists only the rules that need a look: those whose text changed, those that are new, and those a change file names in `touches:` (a rule whose meaning a change moved without moving its text, for example a rewritten guide); `--strict` fails on those and on nothing else. The files of every other rule are counted, not listed (`--all` lists them): nothing is asked of them, and `design-principles coverage bump` prints the `sed` commands that move their `version:` to the installed one and touch nothing else (it changes no file itself, like `coverage move`). A change file lists such keys as `touches: [principle.rule-key, ...]` in its frontmatter; `whatsnew` shows them under the change, and the structure check refuses a key that is not a rule of that principle. `design-principles whatsnew` shows the change files that explain the difference, and `design-principles show <key>` the rule and how to check it.

`design-principles refs` finds where the repository refers to each key *outside* `design-principle-coverage/` (in Claude rules, checks, docs, comments in code) and fails on a reference to a key that no longer exists or is retired. The coverage files are checked by `coverage`, so a repository that points at rules only through them gets "no rule keys referred to" from `refs`: that is not a failure. Put a key where a person will read it next to the thing it concerns, such as the comment on a check or the line in a Claude rule that states the rule; that is what `refs` finds, and what makes a key in a failing test or a review comment one search away from its guide.

The review agent of a repository focuses on the rules marked `review`: `design-principles coverage --review` lists them with their lens, the statement and the version.

The statuses are spelled `not-yet` and `not-applicable`. The spelling with a space (`not yet`, `not applicable`) is still read, with a warning, and will stop being read in a later version.
