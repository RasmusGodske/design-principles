---
type: index
title: Watched Dependencies — enforcement
description: How each rule of Watched Dependencies can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Watched Dependencies — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically
- `watched-dependencies.pinned-exactly`: a script or the update tool's own check lists every dependency reference that is not a lock-file entry, a digest or a commit.
- `watched-dependencies.updates-proposed-on-schedule`: a check that the update bot's configuration exists, covers every kind of dependency present, and sets a schedule and grouping.
- `watched-dependencies.new-versions-wait`: the update bot's age setting is present and not shorter than 14 days; security fixes are exempt in its configuration.
- `watched-dependencies.known-vulnerability-fails-the-build`: a vulnerability scanner over the lock files and images, run in the pipeline with a failing exit code.
- `watched-dependencies.scan-runs-on-schedule`: the pipeline definition has a timer trigger for the scan.
- `watched-dependencies.stale-updates-flagged`: the scheduled run queries open update proposals and fails or reports past an age limit.
- `watched-dependencies.exception-has-reason-and-end-date`: a check over the ignore lists that each entry has a reason and a date.
- `watched-dependencies.expired-exception-fails-the-build`: the same check fails an entry whose date is before today.
- `watched-dependencies.direct-dependency-has-record`: a check that compares the record list with the manifest, in both directions.

## Needs review

- `watched-dependencies.system-packages-pinned-or-minimal`: a reviewer reads each image definition for unpinned or unneeded packages.
- `watched-dependencies.updates-taken-promptly`: a reviewer looks at the age of open update proposals and at how major ones arrive.

## Not worth enforcing

(none)
