---
type: binding-rule
title: GitHub Actions example for Versions Say What They Promise
description: A release workflow that takes the next calendar version from the git tags, runs one release at a time, tags the commit, and hands the version to the build.
---

# GitHub Actions example for Versions Say What They Promise

The next version of a deployed app is the date plus a per-day counter read from the tags (rule 6; a library would compute `major.minor.patch` from its change notes instead). Releases run one at a time, and pushing a tag that already exists fails the run.

```yaml
name: release

on:
  push:
    branches: [main]

concurrency:
  group: release          # one release at a time, never cancelled halfway
  cancel-in-progress: false

permissions:
  contents: write         # to push the tag

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@<full commit hash of the release you use>
        with:
          fetch-depth: 0  # all tags are needed to count today's builds

      - name: Next version, from the tags
        id: version
        run: |
          today=$(date -u +%Y.%m.%d)
          last=$(git tag --list "v${today}.*" | sed "s/^v${today}\.//" | sort -n | tail -1)
          version="${today}.$(( ${last:-0} + 1 ))"
          echo "version=${version}" >> "$GITHUB_OUTPUT"
          echo "short=$(git rev-parse --short HEAD)" >> "$GITHUB_OUTPUT"

      - name: Reserve the version by tagging (fails when the tag exists)
        run: |
          git tag -a "v${{ steps.version.outputs.version }}" -m "Release ${{ steps.version.outputs.version }}"
          git push origin "v${{ steps.version.outputs.version }}"

      - name: Build with the version compiled in
        run: ./build --version "${{ steps.version.outputs.version }}" --commit "${{ steps.version.outputs.short }}"
```

- The version is never in a file in the repository; the tag is the record, and `git tag --list` is the history.
- The tag is pushed before the build, so the version is reserved: a build that fails leaves its tag and its number is never given to another build. A failed build is a build with a version, so the sequence only goes up.
- The build step is a placeholder: whatever compiles the version into the artifact belongs there.
- Pin the action by commit, as the principle on [watched dependencies](../../../../shared/watched-dependencies/README.md) asks.
