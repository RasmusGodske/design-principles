# design-principles

A set of design principles for writing maintainable, testable, decoupled code — packaged as a skill for coding agents (Claude Code and anything else that reads `SKILL.md`-style skill directories).

The principles are **lenses**, not procedures: each one is a way of looking at a design or a diff. They are language- and framework-agnostic; stack-specific mechanics (directory names, wiring, enforcement tools) live in **framework examples** (`examples/<stack>/`) beside the principle they show.

| Principle | One-line |
|---|---|
| Deep Modules | Hide a lot of behaviour behind a small interface, with an explicit public surface. |
| Pure Core, Persistent Shell | Business logic transforms data into data; persistence is a caller decision at the edge. |
| Detachable Domain | Each domain owns its entities and exposes them only through a data-shaped service. |
| Config and Record | Every entity is portable authored config or a context-bound row — and its identity is modelled accordingly. |
| Data Minimization | Durable records hold references, not copies of personal data; privacy mechanisms fail closed. |
| Framework and Implementation | The framework holds only the invariant shape; implementations own the semantics; promote on evidence. |
| Single Chokepoint per Fact | One place in the code creates, changes, or deletes each piece of data. |
| Acting on Behalf | Every request an actor makes passes one thin on-behalf service that decides what they may see and do. |
| Data View | Every view of the data is built by one data view from on-behalf services' answers; pages, APIs and tools only present it. |
| Every Action Through a Service | A module's services are the actions it exposes; each is named after what it provides — entity services, on-behalf services and action services. |
| URL Paths Are a Tree | Areas and access segments first, each prefix one access level and one set of middleware; then plain REST resources. |
| Explicit Names | A variable is named after its declared type and a method starts with its action, so one line read on its own says what happens. |
| Explicit Events | A side effect follows an explicit event a person or an agent triggers, never a watcher. |
| Concept Families | Every new way of doing something starts a family or joins one; name the family and its members, and write them down together. |
| Safe Deletion | Delete only when nothing depends on it; refuse while something live uses it, archive when only history refers to it. |
| Retire, Don't Erase | Don't drop columns or tables in a migration — retire them; back up data before changing it. Always keep a way back. |
| Testing | A test's location says what it covers; its cost is declared inside it. |
| Deterministic Tests | A test gives the same answer every run; clock, randomness and network are controlled by default. |
| Versions Say What They Promise | A version says what it promises and leads to the exact code: semantic for what others depend on, calendar for a deployed app, set by the pipeline. |
| Self-Describing Secrets | Anyone who finds a secret can understand it, find where it is used and replace it: one home by the cost of losing it, a name that says what it is, notes, a list without values, a scanner. |
| Nothing Fails Silently | A failure in production reaches you before a user does, with context, and every alert is worth acting on: errors tracked, new ones announced once, known ones dated, an outside check, scheduled jobs watched or decided. |
| Personal Data Has a Purpose | Every piece of personal data is kept for a written reason and time, in a place a register names, checked against the database, with written deletion and export plans. |
| Protected Sensitive Data | Hash what is only compared, encrypt what must be read back, decide it for every column, and keep the key rotatable, away from the data and recoverable. |
| Watched Dependencies | Nothing you depend on goes unwatched: pinned exactly, updated on a schedule after a waiting period, scanned on every build and on a timer. |
| Component Packages | Visual components live in pure packages, each a folder with an explicit public surface; what talks to the server stays in a thin connected layer. |
| Page Purpose | Every page states who comes, the one job and the reasons in order; how easy each thing is to find and do follows that order. |
| Group by Meaning | What belongs together is seen together, every section is named for what it holds, and groups go no more than two deep. |
| Every State Is Designed | Loading, empty, blocked, failed and crowded are designed on purpose, and each tells the reader what is going on and what to do next. |
| Every Action Answers | While an action runs it shows it is running; when it ends the person sees what happened, where they did it. |
| Mistakes Are Hard to Make | Make the right value easy and the wrong one hard; the effort to confirm grows with the damage. |
| Shells and Page Layouts | Every page is one shell that stays and one page layout, both picked from the project's own list with a guide for each. |
| Decide Once | A choice the next page will face too is made once, written down under a stable key, and followed everywhere; every page points to the UX decisions it rests on. |
| Same Thing, Same Way | Pages use the shared components; anything new says why; the same act has the same name, and a page's actions the same place, everywhere. |
| Working Agreements | What an agent decides alone and what it runs by a person, written next to the code it governs. |
| Documentation Placement | Docs live at the altitude that matches them. |
| Discoverable Knowledge | Every document reachable from a known root; every reference self-describing. |

## Why

Most of the cost of software is paid after it is written: reading it, changing it, extending it, and reviewing someone else's change to it. These principles exist to keep that cost low, and they do it by making the writing of code **mechanical** — most decisions are already made before the first line is typed:

- **Where things go is a rule, not a judgment call.** A module has a fixed shape with a small public surface; a class has one obvious home; a test lives beside what it tests; a doc lives at the altitude of what it describes. "Where does this belong?" is answered by looking it up, not by discussing it.
- **What to create is a rule, too.** When something is a data class, when it is a model, when it earns a service, when a group of code earns a module, when a framework/implementation split is justified — each has an explicit criterion, and most of the criteria are *earn it first*: don't add structure until the code shows it needs it.
- **One way to change a fact, one owner per entity.** Each piece of data has a single place that writes it and a single domain that owns it, so a change stays local and a bug has one place to be.
- **Review gets cheap.** When everyone — every developer and every agent — is judging a diff against the same lenses, review is checking a design against shared rules instead of relitigating taste.
- **Review can pick its depth.** Because the structure is predictable, a reviewer can choose the level they want to look at instead of reading everything. For one module the public surface is what matters, so they review only `public/` and trust that nothing else is reachable from outside; for a riskier module they go one level down and read the internal service behind that surface. Without an agreed structure you cannot make that choice — you do not know what shape the implementer followed, so the only safe review is the whole diff. When the boundary is enforced (only a module's published surface may be imported), what sits behind the surface is the module's own concern, and a reviewer can decide, explicitly, whether to look at it.

The result is a **shared language between developers and coding agents**. The principles are written as lenses with diagnostic questions and red flags, so a human can apply them in a design conversation and an agent can apply them mid-task, and both reach the same conclusion for the same reason.

### Why this matters for coding agents

Coding agents are very good at producing code that works right now and noticeably worse at producing code that is still easy to build on six months and fifty features later. Left to their defaults they optimize locally: the nearest working shape, another helper, a second code path that writes the same table, a model reached from wherever it was convenient. None of it is wrong in the moment; all of it compounds. The long-term result is a codebase where each new change is a little harder than the last, until the agent (and the humans) hit a wall where nothing can be added without first untangling what is already there.

These principles do not make that wall disappear. What they do is move it: by giving the agent explicit rules about shape, ownership, purity, identity, and placement — rules it can check rather than intuit — a much larger amount of code can be written before the codebase stops being easy to extend. And because the rules are the same ones humans review against, the code the agent produces stays legible to the people who will maintain it.

Start at [`principles/README.md`](principles/README.md) — the map of the families (`code`, `ux`, `shared` and `operations`), each with an index that tells an agent (or a human) which lens applies when. A repository adopts the families that apply to it, and always `shared`; one that says nothing adopts `code`, `ux` and `shared`. The principles are what this repository is for; the skill, the npm package, the command line and the plugin are ways to hand them out.

## The package and the command line

Every release publishes the same files as an npm package, `@rasmusgodske/design-principles`, and as a new version of the plugin (the same version number). Inside a code repository the installed package is the version that counts; the plugin is for places with no repository, such as a chat.

```sh
npm install --save-dev @rasmusgodske/design-principles
npx design-principles list                    # every principle with its version and rule keys
npx design-principles show deep-modules.public-surface-only    # a rule by key: the statement, how it is checked
npx design-principles show deep-modules --enforcement          # a principle, or one rule's enforcement guides in full
npx design-principles whatsnew                # the change files newer than what the repository last looked at
npx design-principles whatsnew --latest       # ... against the newest published version
npx design-principles whatsnew --major        # majors first; leaves out patches that touch no rule text
npx design-principles coverage init           # a not-yet file for every rule of the adopted families that has none, to start from
npx design-principles coverage                # check design-principle-coverage/ (the format: docs/coverage-format.md)
npx design-principles refs                    # where the repository refers to each key; fails on one that no longer exists
```

It never writes code and never changes a file that exists; `coverage init` only adds the coverage files that are missing, and `coverage move` and `coverage bump` print commands for you to run. Claude rules, checks and docs in a repository refer to rules by key; `node_modules/@rasmusgodske/design-principles` is never committed and never edited.

A package manager with a release-age cooldown (npm's `min-release-age`, pnpm's `minimumReleaseAge`) will not install a version until it is that old, so `whatsnew --latest` can show a release that `npm install` still refuses. Install it by hand with the cooldown off (`npm install --min-release-age=0 @rasmusgodske/design-principles@<version>`) when you want it sooner. A repository with an age gate can exempt this one package, so an upgrade does not wait: add `min-release-age-exclude[]=@rasmusgodske/design-principles` to its `.npmrc` (npm 11.21 or newer).

### Coverage: how a repository says how it follows the principles

A repository keeps `design-principle-coverage/`: one markdown file per rule, named by the rule's key (so the key is also a file name, and a word check over file names sees it), each with a status (`checked`, `review`, `not-yet` or `not-applicable`), what covers it and the principle version it was last looked at against, and a `sources.json` that names the checks and review lenses the files point at. `coverage init` writes the files to start from; [`docs/coverage-format.md`](docs/coverage-format.md) is the whole format.

### Each principle has three parts, in a family folder

```
<family>/<principle>/README.md              the principle: free of any project and any tech stack
<family>/<principle>/examples/<framework>/  the same thing in Laravel, Vue, FastAPI ... like docs show it in Vue and React
<family>/<principle>/rules.md               every rule as one statement with a stable key  (`deep-modules.public-surface-only`)
<family>/<principle>/enforcement/           how to check each rule per stack: suggestions, never implementations
<family>/<principle>/changes/<version>/     change.md and a full snapshot of the principle at that version
```

Each principle has its own version; the package has one release version for the whole set. Versions are decided mechanically from the keys: a new principle starts at 1.0.0, a new rule key is a minor bump, a removed or renamed key is major; a change to the text alone proposes patch or major in its change file and the review confirms it.

### Changing a principle

Read [the writing guide](skills/writing-design-principles/SKILL.md) first (it is also a skill of the plugin). A change is a pull request: it carries `changes/next/change.md`, `npm run check` and `npm test` pass, and the review ([REVIEW.md](REVIEW.md)) is read. You then run `npm run release:apply` and commit what it writes (version folder, snapshot, the package and plugin versions), so the release is part of the pull request and `structure` checks it. When it merges, `release.yml` tags, publishes to npm and releases the version on `main`. Nobody picks a number.

## Install


The repo is a Claude Code plugin marketplace containing one plugin. In Claude Code:

```
/plugin marketplace add RasmusGodske/design-principles
/plugin install design-principles@design-principles
```

The skill then loads automatically when a task matches its description, or on demand as `/design-principles:design-principles`. Update with `/plugin marketplace update design-principles`.

**Without the plugin system** (other agents, or a plain skills directory): every release attaches the standalone skill, `design-principles.skill`, to its [GitHub release](https://github.com/RasmusGodske/design-principles/releases). It is a zip with `SKILL.md` at the top and the principles beside it as reference files; unzip it into a skills folder.

```sh
mkdir -p ~/.claude/skills/design-principles
unzip design-principles.skill -d ~/.claude/skills/design-principles
```

To build it yourself: `node scripts/build-skill.mjs` writes `dist/design-principles.skill` (a build output, never committed).

## Layout

```
principles/
  README.md                                the map of the families; how to pick one; how framework examples work
  <family>/README.md                       the family's index: its principles, which lens when, how they relate
                                           families: code, ux, shared, operations
  <family>/<principle>/README.md           the principle (stack-agnostic)
  <family>/<principle>/rules.md            its rules, each with a stable key
  <family>/<principle>/*.md                deeper sub-docs, read on demand
  <family>/<principle>/examples/           worked examples in neutral pseudocode
  <family>/<principle>/examples/<stack>/   the real names / wiring / enforcement for one stack
  <family>/<principle>/enforcement/        how each rule can be checked
  <family>/<principle>/changes/<version>/  what changed, with a frozen snapshot of the principle at that version
skills/design-principles/SKILL.md  the plugin's skill: when to load the principles, pointing into principles/
skills/writing-design-principles/  the guide for changing a principle
```

Framework examples today: `laravel` (for `deep-modules`, `testing`, `retire-dont-erase`, `deterministic-tests`, `every-action-through-a-service`, `url-paths-are-a-tree` and `explicit-events`), `nestjs` (for `deep-modules` and `testing`), `rust` and `fastapi` (for `deep-modules`) and `vue` (for `explicit-events`, `component-packages`, `shells-and-page-layouts` and `decide-once`). To add a stack, copy the shape of an existing `examples/<stack>/` folder; keep everything else agnostic — `./check.sh` fails if a principle doc names a language, framework, tool, or project. Terms specific to the codebase you extracted principles from can go in a gitignored `check.local` (one regex per line) so the gate keeps catching them without committing the names.

## Credits

The **Deep Modules** principle is rooted in John Ousterhout's *A Philosophy of Software Design*, and the initial inspiration for it here came from [Matt Pocock](https://www.aihero.dev/) — his writing on deep modules and AI-assisted coding is where this collection started.

## License

MIT — see [LICENSE](LICENSE).
