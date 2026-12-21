---
type: concept-explainer
title: Watched Dependencies
description: Why nothing you depend on may go unwatched — libraries, base images, pipeline steps and pinned tools — and how exact pins, scheduled updates with a waiting period, a scan that fails the build, expiring exceptions and a record per direct dependency keep it so. Open when adding a dependency, changing a pipeline, writing a container image, or setting up update tooling.
---

# Watched Dependencies

> **Nothing you depend on goes unwatched. Safety comes from checks that keep running, not from a look you took once when you added it.**

A dependency is anything you did not write that ends up running your code: code libraries, container base images and the system packages in them, the steps of the pipeline that builds and ships you (whatever runs your automation), and tools pinned in the repository. Each is code someone else can change, and some day someone will: a fix, a new owner, a hijacked account, a vulnerability found in a version you have used for years.

Start with a story. A library is checked carefully on the day it is added, and passes. Two years later a weakness is found in the version still in use. Nobody pushed a change for a month, so nothing ran, so nothing failed. The weakness sat in production until a customer's security team found it. The care taken on day one was real, and it protected nothing on day seven hundred.

So the rules below are not about choosing dependencies well; they are about keeping a standing watch over the ones you have.

## The rules, in the order a dependency lives

### 1. Know exactly what you run

**Everything is pinned to one exact version.** A library by a lock file; an image or a pipeline step by a digest or a commit, never by a name that can move (a tag, a branch, "latest", a range). What was tested is then what runs, and a change in a dependency shows up as a change in your repository, where it can be reviewed and reverted.

System packages installed on top of a base image are pinned, or kept to the few the image cannot do without. A base image is a dependency like any other: it follows the same rules, and needs no rule of its own for being rebuilt.

### 2. Updates come to you

**A bot proposes updates on a schedule, grouped**, for every kind of dependency above. Nobody has to remember to look; the proposals arrive as ordinary change requests with the tests running on them, grouped so that a week's small updates are one review and not twenty.

### 3. Take them in promptly

**An update is taken in or answered promptly, never left waiting.** A proposal that sits for months turns the next update into a large one, and a security fix into a scramble.

Recommended, not required: small updates merge themselves when the checks are green; a major update arrives ready for the maintainer to review (prepared by an agent, say, with what changed and what was done to adapt), never as a bare "please upgrade". A stricter project may require a person's approval for every update, as long as it happens.

### 4. Let new versions age

**A new version waits 14 days before it is taken in; a security fix does not wait.** Most hijacked or broken releases are found and withdrawn within days, so waiting is cheap protection. A fix for a known vulnerability is the reason to hurry, and comes at once.

### 5. Fail the build on a known vulnerability

**A known vulnerability in a dependency fails the build.** A warning nobody reads is not a watch. The same scan runs **on a schedule**, so that a vulnerability published tomorrow is caught even when nobody pushes; and the same run **flags update proposals left open too long**.

### 6. Exceptions expire

Sometimes a finding cannot be fixed yet. **An exception carries a reason and an end date**; past the date, **the build fails again**. There are no silent ignores: an ignore without a reason is a decision nobody can review, and one without an end date is permanent by accident.

### 7. Know why each one is there

**Every direct dependency has a record of why it is there and that it was checked before it was added.** The principle does not prescribe the format; a short entry per dependency works: why it is needed, what it is used for, the alternatives considered, whether it is maintained, how much of it is used, its license, past vulnerabilities, and its footprint (what it pulls in). A check that the records and the real list of direct dependencies match, in both directions, keeps the records honest. Only direct dependencies need a record; what they pull in is watched by the rules above.

## Red flags

- A reference by a name that can move: a tag, a branch, `latest`, a version range.
- A dependency nobody can say why it was added.
- A scan that runs only when someone pushes.
- An ignore list with no reasons, or no dates.
- Update proposals open for months.
- "We checked it when we added it."

**Don't overdo it:**

- **Waiting is not stalling.** The 14 days start when the version is published, and the proposal is then taken in at once; a version aged for 14 days and then left for a month is rule 3 broken.
- **The record is for direct dependencies.** A record per transitive package is unreadable, and the scan already covers them.
- **An exception is not a way out.** If the end date is extended every time it passes, the dependency is the problem.

## What this lens does not decide

- Which bot, scanner or registry to use, or which ecosystem; the enforcement guides show the shape per stack.
- Whether updates merge by themselves or by a person; the principle only asks that it happens promptly.
- How to choose a dependency in the first place; the record only says that you did.
