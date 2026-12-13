---
type: binding-rule
title: data-minimization.fixtures-scrubbed — Laravel
description: A sketch of the check for data-minimization.fixtures-scrubbed in Laravel; adapt names and paths to the project.
---

# data-minimization.fixtures-scrubbed — Laravel

A test that scans the fixture directory; the same shape works in any stack.

```php
it('has no personal data in committed fixtures', function () {
    $patterns = [
        'email' => '/[A-Za-z0-9._%+-]+@(?!example\.(com|org|net))[A-Za-z0-9.-]+\.[a-z]{2,}/',
        'phone' => '/\+\d{8,}/',
        'token' => '/\b(?:sk|pk|tok)_[A-Za-z0-9]{16,}\b/',
    ];

    $hits = [];
    foreach (File::allFiles(base_path('tests/Fixtures')) as $file) {
        foreach ($patterns as $name => $regex) {
            if (preg_match($regex, $file->getContents())) {
                $hits[] = "{$file->getRelativePathname()} ($name)";
            }
        }
    }

    expect($hits)->toBeEmpty();
});
```

Make the recording command call the scrubber, so the scan is a safety net and not the process.