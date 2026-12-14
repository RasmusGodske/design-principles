---
type: binding-rule
title: A secrets list, neutral example
description: A small invented list of secrets and setup values with the header that fixes the naming order.
---

# A secrets list, neutral example

```
# Naming order: product-service-what-environment, lowercase, hyphens.

shop-payments-signing-key-production:
  what for: signs the payment provider's requests
  where it lives: the vault, entry "payments signing key"; copy in the production pipeline
  used by: the payments service
  secret: yes
  rotate: the vault entry's notes, step 3 onward

shop-payments-account-id-production:
  what for: the payment provider's account number
  where it lives: the payment provider's dashboard
  used by: the payments service
  secret: no
  rotate: not rotated

shop-reports-mail-token-staging:
  what for: lets the reports job send mail
  where it lives: only in the staging pipeline's settings
  used by: the reports job
  secret: yes
  rotate: create a new token on the mail provider's page, replace in the pipeline's settings
```

The first is costly to lose, so it has a home and a copy. The second is a setup value, marked not secret. The third is cheap, so it lives where it is used, with the way to make a new one beside it.
