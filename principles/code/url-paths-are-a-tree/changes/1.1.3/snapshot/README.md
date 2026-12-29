---
type: binding-rule
title: URL Paths Are a Tree
description: How to design an application's URL paths as a tree of funnels — areas and access segments first, each prefix one access level with its middleware set once; then plural REST resources, nested only to list or create children; no level mixing fixed words and parameters. Each rule with its reason.
---

# URL Paths Are a Tree

> **An application's paths form a tree of funnels. Every prefix is a junction where behaviour for everything below it is added once (access level, rate limits, resolving who is acting, logging), and nothing under a prefix is an exception to it. The first levels say which area you are in and who may reach it; below that, resources follow plain REST.**

## Why this exists

A path is read far more often than it is written: by the person reviewing a change, by an agent adding a route, by whoever debugs a log line. When the path alone says where a page belongs and who may reach it, all of them can answer without opening code. When it does not, every route is a small investigation, and the one route that quietly skips its protection is never noticed.

It is also secure by default. The decision about who may reach `/members` is made once, carefully, at the junction. Whoever adds bikes next to cars later puts the routes under `/members` and inherits sign-in, rate limits and everything else set there, without having to remember any of it; the safe thing is the easy thing.

It also makes security auditable. Because a prefix's middleware applies to every route under it, checking that the right routes are protected means checking a handful of junctions, not hundreds of routes: if `/members` requires sign-in, every page under it does, and a check can prove it against the registered routes.

The same tree gives behaviour a place to live. Rate limits on everything public, resolving the actor on everything signed in, logging only the public sign-in flow: each is one line at one junction, because the paths were split where the behaviour differs. Without those junctions, every such rule becomes a list of routes and exceptions.

## The rules, and why

1. **Every path starts with its area.** An area is one part of the product with its own frame: the main app, the administration, the mobile app (`/mobile`). An area has one prefix, set once.
   *Why:* the prefix tells you which frame and which part of the product you are in, before reading anything else.

2. **Directly under an area sit only access segments, never features.** For example `/auth` (signing in, public), `/members` (signed in), and in the mobile area `/mobile/auth` and `/mobile/members`. Features such as `/cars` always sit one level further down, inside a protection segment. Truly public content may sit at the area's root.
   *Why:* if `/mobile/sign-in` sits beside `/mobile/cars`, nothing true can be said about `/mobile/*`: one is public, the other is not, so nothing can be added to `/mobile/*` without an exception. With a segment per access level, every prefix can be described in one sentence and given its behaviour in one place.

3. **Every prefix has one access level, and every route under it shares the same middleware, attached once at the prefix and never to a single route.** Each prefix's middleware is set in one place (the routes' group barrel: the one routes file that nests the groups). Modules never set a prefix or apply middleware; they may define it ([directories](../deep-modules/directories.md)). When some routes need behaviour the others under the same prefix must not have, they get their own segment, never an exception.
   *Why:* a route added under `/members` is protected because of where it is, not because someone remembered. And a new rule for a whole part of the product (a rate limit, an audit log, a session enrichment) is added at one junction instead of to a list of routes.

4. **A route never removes what a parent prefix added.** No excluding a parent's middleware for one route or one sub-prefix. A route that must not have it does not belong under that prefix.
   *Why:* the junction's promise ("everything under `/members` requires sign-in") is only worth something if nothing below can opt out. Then a reviewer, human or AI, reads the junction and is done, the same way the exclusion test lets you stop searching once you have looked in the one place something would be.

5. **Resources are plural and follow REST:** `/cars` (list), `/cars/create` (new form), `/cars/{id}` (one), `/cars/{id}/edit` (edit form). Changes use POST, PUT and DELETE, never GET.
   *Why:* everyone already knows this shape, so a path is guessed right before it is looked up. A GET that changes something can be triggered by a link preview, a prefetch or a crawler.

6. **No level mixes fixed words and parameters, except `create`.** Other actions on one record go after its id (`/cars/{id}/archive`); `create` is the one fixed word allowed beside an id, and ids in paths are never free text (a slug gets its own fixed segment first).
   *Why:* `/cars/export` beside `/cars/{id}` makes the router guess whether "export" is an id. The single bounded exception is the convention everyone shares; any other is a collision waiting to happen.

7. **Nest to list or create children, never to address one** (shallow nesting): `/projects/{id}/tasks` and `/projects/{id}/tasks/create`, but `/tasks/{id}` and `/tasks/{id}/edit`. Address a child through its parent only when its id is meaningful only inside the parent (an issue number within a repository).
   *Why:* once you have the task's own id, the project's id adds nothing, and two ids in one path must be checked to belong together, a check that will eventually be forgotten.

8. **Paths are lowercase, words joined with hyphens** (`/forgot-password`).
   *Why:* one spelling per path, so no two routes differ only in case or separator.

9. **Every route has a name, and the interface uses generated route helpers, never written-out paths.**
   *Why:* renaming a path then fails at build time everywhere it is used, instead of leaving broken links behind.

10. **A public API carries its version in the path** (`/api/v1`).
    *Why:* an API can change without breaking the clients built against the old one.

## Example

```
/                         public content
/auth/sign-in             public sign-in flow
/members/cars                 signed in
/members/cars/{id}/edit
/members/projects/{id}/tasks  a project's tasks
/members/tasks/{id}           one task, by its own id
/admin/users              administrators
/mobile/auth/sign-in      mobile, public
/mobile/members/cars          mobile, signed in
/api/v1/cars              public API, version 1
```

## What can be checked

Most rules can be checked against the application's registered routes: every route under a prefix has the same middleware, and none removes a parent's; no level mixes fixed words and parameters except `create`; a path with two parameters is marked as using a scoped id; paths are lowercase with hyphens; GET handlers only read. Whether a scoped id is justified, and whether a new area or protection segment is warranted, is left to review.

## How it relates

- **One obvious place** gives the file tree one place per thing; this gives the URL tree the same property.
- **Deep modules** keeps middleware definitions in modules but their application in the route barrels.
- **Acting on behalf** decides what a signed-in actor may do, and resolves the actor once at a junction; this decides who may reach a path at all.
- [**Nothing Is Exposed by Accident**](../../operations/nothing-is-exposed-by-accident/README.md) is the same thought one level out: which systems can be reached at all, from where, and who is checked before a request gets as far as the application.
