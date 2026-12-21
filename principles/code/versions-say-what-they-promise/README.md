---
type: concept-explainer
title: Versions Say What They Promise
description: Why a version must say what it promises and lead to the exact code - semantic versions for what others depend on, calendar versions for a deployed app nobody depends on, one version per build set by the pipeline, a tag or commit behind it, the running app reporting it, versions only going up. Open when setting up releases, adding a build pipeline, publishing a library, or chasing "which version is this?" in a bug report.
---

# Versions Say What They Promise

> **A version says what it promises, and anyone can get from it to the exact code. For something others depend on, the number promises compatibility; for a deployed app, it says when it was built. Either way, a running app can tell you its version.**

Start with a story. A customer reports a bug. Support asks which version they have, and the customer does not know. The error report says "latest". The team looks at the code on the main branch, which has moved on three times since. The bug is not there, so it is closed as "cannot reproduce". Next week it is back.

Everything that follows from a bug report (reproducing it, knowing whether a fix shipped, deciding whom to tell) starts with one question, *which build is this?*, and it must have a certain answer that does not depend on anyone's memory. And a number that is only a label wastes the one thing a version can say: what a reader may expect from it.

## The rules

### Every version, whatever it is for

1. **Every build gets exactly one version, set by the pipeline, never typed by hand.** A version typed by a person is a version someone forgets to change, changes twice, or copies wrong. The pipeline that builds the release decides the number, and the number is part of what it builds.
2. **Each version leads back to its exact code**: a tag or a commit. From "version X" you reach the same files that were built, in one step, and from the code you reach the version.
3. **The running app can tell you its version.** At least in its logs, in its error reports, and through a version endpoint, so a person can always find out, whatever the app looks like. Showing it on screen (the login page, the user menu) is a good option, not a requirement; an app with no screen has no use for it.
4. **Versions only ever go up.** Each new version is higher than every earlier one, so two releases never collide and "newer" always has an answer.

### The scheme follows who depends on the thing

5. **Something others depend on uses semantic versioning.** A library, a package, a tool other projects build on: its version is `major.minor.patch`, and the number is a promise to those who depend on it. A patch changes nothing they use, a minor adds something, a major may break them. They decide from the number whether an upgrade is safe to take.
6. **A deployed app that nothing depends on uses calendar versioning**: `YYYY.MM.DD.N`, the date of the build and a counter `N` for that day, starting at 1. Nobody decides whether to take an upgrade of an app by its number, so a compatibility promise would say nothing. What a person asks about an app is *when*; the calendar version answers that, and still only goes up.

A thing that both runs and is depended on (a platform others write plugins for) is a library in the sense of rule 5: the promise is what its dependants need. Rule 3 still applies to the running part.

The format of the number beyond this, the tooling, and the details are choices, covered in [the versioning guide](versioning-guide.md).

## What counts as "the running app"

Whatever runs and can be asked: a web service, a command-line tool, a mobile app, a background worker. A library has no running copy of its own; rule 3 is for the application that uses it, which can report the versions of what it ships with.

## Red flags

- A version in a file that a person edits before each release.
- A release with no tag, or a tag nobody can map to a build.
- A bug report that says "latest".
- Two builds that carry the same version.
- A library whose major never changes though dependants break, or an app whose `2.0` means nothing to anyone.
- A version that is known to the pipeline but not to the running app: nobody can read it from the thing that is actually running.

**Don't overdo it:**

- **A version is not a marketing name.** A product may have friendly names for its releases; the version is the one that never lies.
- **No dashboard needed.** Rule 3 is met when a person can find out. A line in the logs and an endpoint already do.
- **One counter per kind of build.** A service and a mobile app of one product may carry separate versions; each follows the rules by itself.

## What this lens does not decide

- The tooling that sets the version, the tag format or the endpoint path.
- How a semantic change is judged, beyond the promise each number makes.
- Whether a release is announced, by whom, or whether the version is shown to customers.
