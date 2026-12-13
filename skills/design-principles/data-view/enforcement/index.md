---
type: lookup-reference
title: 'Data View: enforcement'
description: 'How each rule of data view can be enforced: what is easy to check mechanically, what needs a reviewer, what is not worth enforcing.'
---

# Data View — enforcement

These are suggestions, never implementations: the shape of a check, in the stacks that have a guide. A project picks what fits and writes its own.

## Easy to check mechanically

- `data-view.handler-is-one-line`: handlers contain one call and no branching.
- `data-view.no-actor-inspection`: a search for member access on the actor inside data views.
- `data-view.no-permission-checks-in-templates`: a search of templates for role, permission and actor access.
- `data-view.data-views-reach-entities-through-on-behalf`: data views import no base services, models or database access.
- `data-view.data-views-do-not-nest`: data views do not import data views.
- `data-view.one-data-view-per-view`: every data view has a matching view shape and the reverse.

## Needs review

- `data-view.section-fetches-only-its-own`: a reviewer checks the request for one section reads only that section's view.
- `data-view.views-named-for-what-they-are`: a reviewer reads the name for place words such as page, screen or tool.
- `data-view.view-per-view-not-per-entity`: a reviewer looks for one big entity shape shared by several views.
- `data-view.sections-are-views`: a reviewer checks each section has its own address and its own data view.
- `data-view.shared-frame-built-once`: a reviewer checks the frame has one builder and it decides nothing itself.
- `data-view.inputs-match-the-view`: a reviewer checks the arguments match what the view is about.
- `data-view.viewing-and-editing-separate`: a reviewer checks the show view offers Edit as an action and does not turn into a form.
- `data-view.other-entities-asked-with-filters`: a reviewer checks slicing happens in the owner's on-behalf service.
- `data-view.embed-never-edit`: a reviewer compares each answer with what the view contains.
- `data-view.actor-facts-come-as-data`: a reviewer checks wording depends on returned facts and nothing is hidden by them.
- `data-view.actions-come-from-on-behalf`: a reviewer checks no action is added or enabled by the data view.
- `data-view.absent-is-not-rendered`: a reviewer checks sections and tabs follow from returned data.
- `data-view.decide-now-fetch-later`: a reviewer checks whether a section exists is never itself deferred.
- `data-view.lists-fetch-in-batches`: a reviewer checks for per-row calls in list views, or a test counts queries.
- `data-view.refusal-look-is-presentation`: a reviewer checks presentations never decide to refuse.

## Not worth enforcing
