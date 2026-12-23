---
type: lookup-reference
title: shells-and-page-layouts.variants-are-fixed
description: What a mechanical check of the rule shells-and-page-layouts.variants-are-fixed looks at, and why it exists.
---

# shells-and-page-layouts.variants-are-fixed

A page layout has a few fixed variants.

## What it checks

The page layout takes its variant as one of a few named choices, and a page that asks for another one fails to build. There is no way around it: no free text for the arrangement, no switches that together make variants nobody named. Whether they are still few is for the reviewer of a new variant.

## Why

Every open setting is a variant nobody decided. Four switches make sixteen page layouts, and nobody has looked at most of them.
