---
type: binding-rule
title: data-minimization.no-committed-secrets — Laravel
description: A sketch of the check for data-minimization.no-committed-secrets in Laravel; adapt names and paths to the project.
---

# data-minimization.no-committed-secrets — Laravel

Not framework-specific: run a scanner in CI and as a local hook.

```yaml
# .github/workflows/secrets.yml (step)
- uses: actions/checkout@v4
  with: { fetch-depth: 0 }
- name: Scan for secrets
  run: |
    curl -sSL https://github.com/gitleaks/gitleaks/releases/latest/download/gitleaks_linux_x64.tar.gz | tar xz
    ./gitleaks detect --source . --redact --exit-code 1
```

Commit a `.gitleaks.toml` with an allowlist for the fake tokens used in tests, each with a comment saying why. Pin the version in a real pipeline.