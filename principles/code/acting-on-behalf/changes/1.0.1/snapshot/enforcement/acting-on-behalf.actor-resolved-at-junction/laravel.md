---
type: lookup-reference
title: 'acting-on-behalf.actor-resolved-at-junction in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# acting-on-behalf.actor-resolved-at-junction in Laravel

Two checks: an architecture test that confines the readers, and a feature test over the route list.

```php
arch('only the authentication middleware reads who is asking')
    ->expect('App')
    ->not->toUse(['Illuminate\Support\Facades\Auth'])
    ->ignoring('App\Http\Middleware\ResolveActor');

it('resolves the actor on every signed-in route', function () {
    foreach (Route::getRoutes() as $route) {
        if (str_starts_with($route->uri(), 'members')) {
            expect($route->gatherMiddleware())->toContain(ResolveActor::class);
        }
    }
});
```
