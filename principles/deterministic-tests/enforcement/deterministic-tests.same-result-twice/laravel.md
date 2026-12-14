---
type: how-to-guide
title: deterministic-tests.same-result-twice — Laravel sketch
description: How a check for deterministic-tests.same-result-twice can be shaped with Laravel tooling.
---

# deterministic-tests.same-result-twice — Laravel sketch

A suggestion for the shape of the check, not an implementation.

```bash
vendor/bin/pest --log-junit=run1.xml && vendor/bin/pest --log-junit=run2.xml
# compare name, status and assertions per test case, ignoring the time attribute
diff <(xmllint --xpath '//testcase/@*[name()!="time"]' run1.xml) \
     <(xmllint --xpath '//testcase/@*[name()!="time"]' run2.xml)
```
