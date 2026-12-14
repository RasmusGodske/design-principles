# Coverage: how a repository says how it follows the principles

Like an audit form. A repository that follows these principles keeps a folder at its root, `design-principle-coverage/`: one markdown file per rule, named by the rule's key, in one folder per principle (or flat, see below).

```
design-principle-coverage/
  sources.json                                   the checks, review lenses and Claude rules the files may name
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

`sources.json` is the list of names a coverage file may use, each with the path of the file that defines it:

```json
{
  "checks": { "module-boundaries": "tests/Architecture/ModuleBoundariesTest.php" },
  "lenses": { "structure": ".claude/review/structure.md" },
  "claude_rules": { "services": ".claude/rules/services.md" }
}
```

**A rule that applies only in some projects.** A rule may carry an `Applies when:` line in the principle's `rules.md` (`design-principles show <key>` prints it). A project the condition does not describe marks the rule `not-applicable` and says so in the reason, for example "no frontend built from component packages". The line is a hint, not a gate: the CLI never skips a rule for you, and the file is still needed.

**Old code that still breaks a rule.** The four statuses stay. A `checked` or `review` file may carry `legacy: <where>`, for example `legacy: baseline in module-boundaries`: the rule holds for new code and is guarded, and old code still breaks it, the known breaches listed in the baseline named there. It tells "all good" apart from "guarded, old breaches remain". The summary counts them (`2 with legacy breaches, baselined`), and `coverage --review` shows it. On `review` it means the same: a reviewer holds new code to the rule, and the known old breaches are the ones the file names. The CLI does not open what `<where>` names; it is for the reader, and a file that names a baseline should name one that exists. Remove the line when the baseline is empty. It is not allowed on `not-yet`: a rule nobody guards has no baseline to point at.

**A lens may name one point.** `lens: structure#3` says point 3 of that lens file; the CLI checks that the file has a numbered item `3.` (`- 3.` and `**3.**` count). A point may carry a label before its number, like `structure#DM17` for an item `- **DM17.** ...`. Write it without a space before the `#` (`structure#3`): the frontmatter reads ` #` as the start of a comment. The point numbers live in your lens file, so renumbering it fails the check instead of silently pointing at another point.

A file may name several sources: `check: [module-boundaries, import-lint]`, or a block list under `lens:`. A `sources.json` entry is a path, a list of paths (a check that is one step over several files), or an object with a `note` for people, when the source is one case in a mixed file:

```json
{
  "checks": {
    "module-boundaries": "tests/Architecture/ModuleBoundariesTest.php",
    "import-lint": ["lint/imports.json", "ci/lint.yml"],
    "no-secrets": { "path": ".gitleaks.toml", "note": "one rule of the scanner; the rest is unrelated" }
  }
}
```

Every path must exist; each name in a file must be in `sources.json`.

A check or lens that has no file of its own (a compiler flag, a scanner run by a CI step) still needs one path in `sources.json`: point at the file that configures it (a config file, the workflow step's file) and say what it covers in the `note`.

**Rule keys are file names.** `deep-modules.public-surface-only` becomes `design-principle-coverage/deep-modules/deep-modules.public-surface-only.md`, so a repository's own checks over file names (a banned-word scan, a naming lint) see the key. A key can contain a word that check bans (a rule about legacy code has `legacy` in its key); exclude `design-principle-coverage/` from such a scan rather than rename the file, because the file name must be the key. The folder is named after the principle, and a lint that treats a folder of that name as something of its own (an agreements folder, say) would take it for one. Either exclude `design-principle-coverage/` from that lint, or keep the files flat: a file may sit directly in `design-principle-coverage/` instead of in its principle's folder (`design-principle-coverage/working-agreements.module-agreement-has-checks.md`), and `coverage init --flat` writes them that way. A rule has one file, in one place. To move existing files from one layout to the other, run `design-principles coverage move --flat` (or `--folders`): it prints the `git mv` and `rmdir` commands and changes nothing itself. Other loose files in the folder (a README, a dotfile) are ignored; a loose `.md` file whose name looks like a rule key (`word.word`) is read as a rule file, so a mistyped key fails.

## Starting

`npx @rasmusgodske/design-principles coverage init` writes a `not-yet` file for every rule that has none (version of the installed principle, a placeholder reason) and an empty `sources.json` if there is none. It never overwrites a file, so it is also how a new version's new rules get their files. The check passes at once, with one warning per file whose reason is still the placeholder; replace each with the truth. `coverage --help` prints the commands.

## What the CLI checks

`npx @rasmusgodske/design-principles coverage` fails when:

- an installed rule has no file;
- a file names a key that is not a rule of the installed version (or is retired);
- a file is in the wrong principle's folder, has no valid `status`, or has no `version`;
- a `checked` file has no `check`, or a `review` file has neither `lens` nor `claude_rule`;
- a named check, lens or Claude rule is not in `sources.json`, or its file does not exist;
- a `not-yet` or `not-applicable` file gives no reason;
- a file claims a version newer than the installed principle.

It does not fail on a file last looked at against an *older* version: it lists those, as the to-do list of an upgrade (`--strict` makes them fail). The list says which of those rules changed their text (or are new) since the file's version, and only counts the rest per principle (`--all` lists them): for those the principle changed around the rule (an enforcement page, a guide, a Retired heading), and `whatsnew --major` says whether one of them is a major worth reading. A rule whose text is the same can still have changed meaning through a guide; a major's change file says so. `design-principles whatsnew` shows the change files that explain the difference, and `design-principles show <key>` the rule and how to check it.

`design-principles refs` finds where the repository refers to each key *outside* `design-principle-coverage/` (in Claude rules, checks, docs, comments in code) and fails on a reference to a key that no longer exists or is retired. The coverage files are checked by `coverage`, so a repository that points at rules only through them gets "no rule keys referred to" from `refs`: that is not a failure. Put a key where a person will read it next to the thing it concerns, such as the comment on a check or the line in a Claude rule that states the rule; that is what `refs` finds, and what makes a key in a failing test or a review comment one search away from its guide.

The review agent of a repository focuses on the rules marked `review`: `design-principles coverage --review` lists them with their lens, the statement and the version.

The statuses are spelled `not-yet` and `not-applicable`. The spelling with a space (`not yet`, `not applicable`) is still read, with a warning, and will stop being read in a later version.
