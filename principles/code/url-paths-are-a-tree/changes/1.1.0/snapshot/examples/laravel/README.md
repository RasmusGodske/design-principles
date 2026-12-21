---
type: binding-rule
title: Laravel framework examples for URL Paths Are a Tree
description: The route group barrels, middleware and checks in Laravel spelling.
---

# Laravel framework examples for URL Paths Are a Tree

- **The group barrel** is the one file under `routes/` that nests the groups: area prefix, then access segment, then the files that hold the resources. Each group sets `prefix`, `name` and `middleware` once. Modules contribute route files that the barrel includes inside the right group; they never call `Route::prefix()` or `->middleware()` themselves.
- **Never `withoutMiddleware`** (rule 4). If a route needs to escape a group's middleware, it is in the wrong group.
- **Middleware a module owns** lives in its `Http/` and is *applied* in the barrel only.
- **Named routes everywhere** (rule 9), and the frontend gets generated route helpers (Ziggy or a route generator) instead of strings.
- **Checking it**: a feature test (or an Artisan command run in CI) walks `Route::getRoutes()` and asserts what the principle's "What can be checked" lists: the same middleware set under each prefix, no `withoutMiddleware`, lowercase hyphenated URIs, GET routes that only read, a named route each.
