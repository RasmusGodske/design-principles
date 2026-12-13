---
type: binding-rule
title: config-and-record.authorable-without-database — Python
description: A sketch of the check for config-and-record.authorable-without-database in Python; adapt names and paths to the project.
---

# config-and-record.authorable-without-database — Python

Run the authoring tests with sockets disabled so a stray database call fails.

```python
# pytest -p no:cacheprovider --disable-socket tests/authoring   (pytest-socket plugin)
def test_template_graph_validates_without_database():
    graph = ReportTemplateGraph.of(
        ReportTemplate(key="quarterly-summary", group_by="region", columns=["net-revenue", "order-count"]),
        Column(key="net-revenue"), Column(key="order-count"), Column(key="region"),
    )
    assert graph.validate() == []
```