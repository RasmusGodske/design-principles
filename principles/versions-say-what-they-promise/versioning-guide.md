---
type: concept-explainer
title: Versioning guide
description: How to meet the rules of the versions-say-what-they-promise principle - calendar versions with a per-day counter counted from tags, one release at a time, the version compiled in and shown beside the short commit hash, the limits of app stores, and semantic versions for what others depend on.
---

# Versioning guide

How to meet the [rules](README.md). The rules fix the scheme (semantic for what others depend on, calendar for a deployed app); how the pipeline sets it, how it is shown and what the stores need are recommendations.

## Calendar versions for apps

A deployed app has no dependants who must judge whether an upgrade breaks them: there is one running copy per environment, or users who update whether they like it or not. What a person asks about an app is *when*, not *how compatible*. A calendar version answers that:

```text
YYYY.MM.DD.N      2026.12.14.3   the third build of 14 December 2026
```

`N` is a counter for that day, starting at 1. It makes the version unique when several builds happen on one day, and it only goes up within the day, so the whole sequence only goes up.

- **Count from the tags.** The pipeline lists the tags that already exist for today, takes the highest `N`, and uses the next number. Nothing is stored in a file, so nothing can be edited by hand or fall out of step with the history.
- **Run releases one at a time.** Two builds that run together would read the same highest `N`. Make the pipeline run one release at a time (a concurrency group, a lock), and let the push of the tag fail if it already exists: a second guard that turns a collision into a failed build instead of a duplicate version.
- **Compile the version in.** The build writes the version into the artifact (a constant generated at build time, a build argument, a resource), so the running app reads it from itself and not from the environment around it.
- **Show it beside the short commit hash.** `2026.12.14.3 (a1b2c3d)`: the version for people, the hash as the proof of where it came from. Put the pair in the logs when the app starts, on every error report, and in the version endpoint's answer.

## Mobile app stores

Stores want numbers in their own shapes. The one version above has to be translated, and the translation has to keep going up.

- **The display version** takes at most three numbers. Use the date: `2026.12.14`. It is what people see in the store.
- **The build number** is a plain integer that must increase with every upload. Pack the date and the counter without dots: year (two digits), month, day, counter (two digits), so the third build of 14 December 2026 becomes `26121403`. One store caps the number near 2.1 billion, so leave out hours and minutes; a two-digit counter allows 99 builds a day.
- Keep the full version, with the counter, in the app's own logs and error reports; the store numbers are a view of it.

## Semantic versions: for what others depend on

A semantic version (`major.minor.patch`) is a promise to the people who depend on the code, which is why it is the rule for a library or package and not for an app: a patch changes nothing they use, a minor adds, a major may break. The pipeline sets it as it sets any version: from the kinds of change since the last tag, or from a change note that proposes the level, never from a number a person types in a file. Each version is a tag; the number never goes down; a withdrawn release is replaced by a higher one.

An app that already uses `1.2.3`-style numbers meets the other rules (the pipeline sets the number from a tag it creates, the tag or commit is recorded, the app reports it, it only goes up) but not rule 6: the number promises compatibility to nobody. Move it to a calendar version at the next release; to keep the numbers rising, the first calendar version is higher than the old number in every comparison the stores or the tooling make (a year is larger than any old major).

## An example

[A release pipeline in GitHub Actions](examples/github-actions/README.md): the next calendar version from the tags, one release at a time, the version compiled in.
