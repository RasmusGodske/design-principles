---
type: lookup-reference
title: 'Data View: rules'
description: 'Every rule of data view as one checkable statement with its stable key.'
---

# Data View — rules

## Rules

- `data-view.handler-is-one-line`: A presentation calls exactly one data view and presents its result, with no condition.
- `data-view.no-actor-inspection`: A data view only passes the actor on and never reads the actor's role or relationships.
- `data-view.no-permission-checks-in-templates`: A template renders what arrived and contains no role or permission check.
- `data-view.data-views-reach-entities-through-on-behalf`: A data view reaches every entity, its own included, only through on-behalf services.
- `data-view.data-views-do-not-nest`: A data view never calls another data view.
- `data-view.one-data-view-per-view`: Each view has exactly one data view, returning one view shape, named as a pair.
- `data-view.views-named-for-what-they-are`: A view is named for what it is (list, overview, expenses) and not for where it is shown.
- `data-view.view-per-view-not-per-entity`: A data view serves one view, not one entity, so each view has its own shape.
- `data-view.sections-are-views`: Each section of a page is its own view with its own address.
- `data-view.section-fetches-only-its-own`: Looking at one section never fetches another section's data.
- `data-view.shared-frame-built-once`: A frame shared by sections (header, tab bar) is built once by one small builder that only asks on-behalf services.
- `data-view.inputs-match-the-view`: A data view takes the actor and what its view is about: a subject for one record, a payload for a query.
- `data-view.viewing-and-editing-separate`: An edit form is its own view with its own data view, separate from the view that shows the record.
- `data-view.other-entities-asked-with-filters`: A slice of another entity is asked of that entity's owner as a filter on its on-behalf service.
- `data-view.embed-never-edit`: An on-behalf service's answer goes into the view shape as it arrived, with nothing removed or changed.
- `data-view.actor-facts-come-as-data`: A fact about who is looking is returned by the on-behalf service as data that a template uses for wording only, never to hide anything.
- `data-view.actions-come-from-on-behalf`: The actions of a view are the action lists the on-behalf services returned, arranged but never invented by the data view.
- `data-view.absent-is-not-rendered`: A part or section that did not come back is not rendered, whatever a second list says.
- `data-view.decide-now-fetch-later`: A section shown before its data loads has its cheap "may this actor see it" answer fetched immediately.
- `data-view.lists-fetch-in-batches`: A list view asks an on-behalf service once for the whole page of rows, never once per row.
- `data-view.refusal-look-is-presentation`: The presentation decides only how a refusal looks, never whether to refuse.

## Retired

None yet.
