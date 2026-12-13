---
type: lookup-reference
title: 'Data View: rules'
description: 'Every rule of data view as one checkable statement with its stable key.'
---

# Data View — rules

## Rules

- `data-view.handler-is-one-line`: A presentation calls exactly one data view and presents the result, with no condition and no other call.
- `data-view.no-actor-inspection`: A data view passes the actor to on-behalf services and never reads the actor's role or relationships itself.
- `data-view.no-permission-checks-in-templates`: A template renders what arrived and contains no role or permission check.
- `data-view.data-views-reach-entities-through-on-behalf`: A data view reaches every entity, its own included, only through that entity's on-behalf services.
- `data-view.data-views-do-not-nest`: A data view never calls another data view.
- `data-view.one-data-view-per-view`: Each view has exactly one data view that returns exactly one view shape, named as a pair.
- `data-view.views-named-for-what-they-are`: A view is named for what it is (list, overview, expenses) and not for where it is shown.
- `data-view.view-per-view-not-per-entity`: A data view serves one view, not one entity, so each view has its own shape.
- `data-view.sections-are-views`: Each section of a page is its own view with its own address, and looking at one section never fetches another section's data.
- `data-view.shared-frame-built-once`: A frame shared by sections (header, tab bar) is built once by one small builder that only asks on-behalf services.
- `data-view.inputs-match-the-view`: A data view takes the actor, a subject when the view is about one record, and a payload when it has a query.
- `data-view.viewing-and-editing-separate`: An edit form is its own view with its own data view, separate from the view that shows the record.
- `data-view.other-entities-asked-with-filters`: A slice of another entity is asked of that entity's owner as a filter, and a filter that does not exist is added to the owner's on-behalf service.
- `data-view.embed-never-edit`: An on-behalf service's answer goes into the view shape as it arrived, and the data view never removes or changes anything inside it.
- `data-view.actor-facts-come-as-data`: A fact about who is looking, such as "the actor is the person themself", is returned by the on-behalf service as data, and a template may choose words by it but never hide anything by it.
- `data-view.actions-come-from-on-behalf`: The actions of a view are the action lists the on-behalf services returned, arranged but never invented by the data view.
- `data-view.absent-is-not-rendered`: A part or section that did not come back is not rendered, and no second list decides which sections exist.
- `data-view.decide-now-fetch-later`: When a section must be shown before its data loads, the cheap "may this actor see it" answer is fetched immediately and only the contents are deferred.
- `data-view.lists-fetch-in-batches`: A list view asks an on-behalf service once for the whole page of rows, never once per row.
- `data-view.refusal-look-is-presentation`: Whether to refuse is decided by the on-behalf service, and only how the refusal looks is decided by the presentation.

## Retired
