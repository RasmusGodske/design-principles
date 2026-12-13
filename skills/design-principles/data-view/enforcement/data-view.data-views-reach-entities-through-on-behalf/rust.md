---
type: lookup-reference
title: 'data-view.data-views-reach-entities-through-on-behalf in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# data-view.data-views-reach-entities-through-on-behalf in Rust

A dependency rule over the module graph (a text check on imports): a data-view file may import from `on_behalf` and `data` folders of any module, never from `base`, `entity` or `db`.
