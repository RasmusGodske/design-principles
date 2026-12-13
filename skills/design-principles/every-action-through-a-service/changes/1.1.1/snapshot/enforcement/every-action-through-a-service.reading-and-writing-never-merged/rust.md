---
type: lookup-reference
title: 'every-action-through-a-service.reading-and-writing-never-merged in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# every-action-through-a-service.reading-and-writing-never-merged in Rust

A text check: files named `*_query` contain no write statement and no import of a creation, update or deletion service; a writing service file exports no function returning a list of records.
