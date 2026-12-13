---
type: binding-rule
title: FastAPI framework examples for Deep Modules
description: How the deep-modules roles map onto a FastAPI application - app/modules/, a package's __init__.py as the public surface, routers as entry points, and import-linter to keep the boundary.
---

# FastAPI framework examples for Deep Modules

The [Deep Modules](../../README.md) convention names **roles**. These examples say what each role is called in a FastAPI application written in Python, and how to keep the boundary honest.

## Role → Python

| Role (neutral name) | Python / FastAPI |
|---|---|
| Modules root | `app/modules/` |
| Module | a package (`__init__.py`) with a `README.md` |
| Public surface | the `public/` subpackage; what `__init__.py` re-exports is what the module promises |
| Internal services | `services/` |
| Persistence | `models/` (SQLAlchemy or SQLModel classes) |
| Entry points | `routers/` (`APIRouter` objects), `cli/`, `jobs/`, `listeners/` |
| Data classes | Pydantic models in `data/` (domain), `data/payloads/` (an action's input), `data/views/` (what a data view returns) |
| Sub-modules and families | `modules/` inside the module |
| Wiring | dependency functions (`Depends`) in the module's `dependencies.py`, only when a binding earns it |

```
app/modules/billing/
├── __init__.py
├── README.md
├── public/
│   ├── services/
│   └── data/
├── services/
├── models/
├── routers/
└── modules/
```

## Visibility

Python has no package-private visibility: a leading underscore is a hint, not a wall. The boundary is therefore the `public/` directory, and a check carries it.

## Checks

`import-linter` contracts per module: a `forbidden` contract from every other module to `app.modules.billing.services`, `models`, `routers` and `data` (the inside), with `public` allowed; a `layers` contract for the support groups; a `forbidden` contract from `app.modules.support.*` to any domain. Run it in CI with `lint-imports`. See the deep-modules enforcement guides for each rule's `python.md`.
