---
type: lookup-reference
title: 'data-view.no-permission-checks-in-templates in TypeScript'
description: 'A suggested shape for checking this rule in TypeScript.'
---

# data-view.no-permission-checks-in-templates in TypeScript

An ESLint `no-restricted-syntax` entry over the components folder, selecting member access on the actor or its role (for example `MemberExpression[property.name=/^(role|isAdmin|permissions?)$/]`), reported with a message pointing at the on-behalf service.
