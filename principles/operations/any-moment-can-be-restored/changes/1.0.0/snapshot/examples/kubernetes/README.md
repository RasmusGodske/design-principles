---
type: how-to-guide
title: Any Moment Can Be Restored, with PostgreSQL on Kubernetes
description: How shipping every change off-site and restoring to a chosen moment are declared with the CloudNativePG operator, with the new database beside the old one, and what went wrong when it was tried on real servers.
---

# Any Moment Can Be Restored, with PostgreSQL on Kubernetes

With CloudNativePG, an operator that runs PostgreSQL, and its Barman Cloud plugin for the off-site copy. Shipping and restoring to a chosen moment were tried this way on real servers with invented data; the names here are a library's.

## Shipping every change

A full copy every night, and the write-ahead log all the time, to a bucket at another provider:

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata: { name: library-1 }
spec:
  instances: 3
  storage: { size: 50Gi }
  postgresql:
    parameters:
      archive_timeout: 60s        # send the log at least once a minute, also when little happens
  plugins:
    - name: barman-cloud.cloudnative-pg.io
      isWALArchiver: true
      parameters: { barmanObjectName: offsite, serverName: library-1 }
```

The nightly full copy is a `ScheduledBackup`. The key to the bucket may add and read, never delete; the bucket's own rules remove what is older than the window.

## Restoring beside the damaged one

A new cluster with the next number, filled from the off-site copy of the old one:

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata: { name: library-2 }
spec:
  instances: 3
  storage: { size: 50Gi }
  bootstrap:
    recovery:
      source: before
      recoveryTarget: { targetTime: "<the day> 14:19:30+00:00" }
  externalClusters:
    - name: before
      plugin: { name: barman-cloud.cloudnative-pg.io, parameters: { barmanObjectName: offsite, serverName: library-1 } }
  plugins:
    - name: barman-cloud.cloudnative-pg.io
      isWALArchiver: true
      parameters: { barmanObjectName: offsite, serverName: library-2 }
```

The application reaches its database through one address of its own. After the restore check has passed, that address is pointed at `library-2`. `library-1` stays.

## What trying it taught

- **Give the new database its own name in the off-site copy** (`serverName`), or the two write over each other's log.
- **Write the time with its time zone.** Without one it is read as UTC.
- **Build the new database while the old one is still open** when the damage allows it. Only the swap then needs the app to stand still: minutes and not the length of the restore.
- **What waits for the restored version must be able to tell that it is there.** A script that waited for the wrong name kept the app closed for as long as nobody looked.
- **A rehearsal fails the first times, for reasons only running it shows**: a machine that dies while it runs, a user without the right to read. That is what it is for.
- The off-site copy is a minute behind at most, and only when the whole cluster is lost does that minute matter.
