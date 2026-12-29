---
type: concept-explainer
title: Don't Trust Your Host
description: Whoever runs the machines, or gets into them, does not get the data with them - disks, copies and traffic are encrypted, each end of a connection proves who it is, being on the inside is no permission, and what the host can still read is written down. Open when choosing where a system runs, when setting up its disks, backups or network, or when somebody says that a network is private and therefore safe.
---

# Don't Trust Your Host

> **Whoever has the machines does not thereby have the data.**

Start with a story. A dental clinic keeps its patients' records on a rented server. One night a disk in it fails, and the hosting company puts in a new one before the morning. That is good service. The old disk goes into a box, and the box is sold. The disk was not quite dead, and whoever bought it can read the names of nine hundred patients.

Nobody broke in. Nobody at the hosting company was curious. The records were simply lying there, readable for whoever held the thing they lay on.

A system runs on machines, networks and storage that belong to somebody else, and even its own are touched by many hands: a disk that is replaced, a backup in a rented store, a cable shared with other customers, a colleague's account that is stolen. This principle does not say that the host is dishonest. It says that the data does not depend on the host being careful.

## When it applies

Every system that holds something not everybody may read. How far it goes follows the [stakes](../known-stakes/README.md): the stakes file gets one more line, *from whom is the data kept?* "From nobody, it is all on our website" is an answer too, and then little of this is needed.

## The rules

### Decided first

1. **The stakes say from whom the data is kept.** From whoever finds a disk? From somebody who has stolen a colleague's account at the host? From the host itself? Each costs more than the one before.

### What lies still

2. **Every disk that holds the system's data is encrypted.** Also the disk of the machine itself, where logs and copies of secrets end up.
3. **A copy is encrypted before it leaves the system.** A backup lives longer, and in more places, than what it was taken from.
4. **The key lies apart from what it opens.** A key beside the lock is no lock.

### What moves

5. **Everything sent between two machines is encrypted, on a private network too.** "Private" says who should be on it, and not who is.
6. **Each end of a connection proves who it is.** Encrypted talk with the wrong one is a secret told to a stranger.
7. **Coming from the inside is never the only reason to be let in.** A closed network is a good extra door. It is not a name.

### What is left

8. **What the host can still read is written down.** There is always something; see below.

## Where the key lies

This is the hard part, and most of what the encryption is worth is decided here.

What the system opens while it runs is the easy case. The disks of its services and its backups have keys in the [store of secrets](../every-secret-has-its-place/README.md), outside the host, and the system fetches them.

**A machine's own disk must be opened when it starts, often at night with nobody there.** So the key must come from somewhere by itself:

| The key comes from | Keeps the data from | The price |
|---|---|---|
| the machine's own number | whoever finds or buys the disk | nearly nothing. Whoever has the machine too can open it |
| a chip in the machine that only gives it to the right software | also whoever takes the machine and starts something else on it | the machine must have one. Rented ones often do not |
| a small service somewhere else, asked at every start | also whoever copies the whole machine, once the service says no | when that service is away, no machine can start. It is one more thing to keep running |
| a person who types it | nearly everybody | no machine starts until that person is awake |

There is no right answer for all. A key that keeps out more also keeps the system down on more mornings.

## What encryption does not do

**A running machine has its keys in its memory, and whoever runs the machine can read its memory.** So nothing here keeps a host out that is determined to look. It keeps the data from a lost disk, a copied volume, a leaked backup, somebody listening on the network, and from curiosity. That is nearly everything that really happens.

Where the data must be kept from the host itself, the choices are other ones: machines of your own, machines whose memory is encrypted by the processor, or data that is encrypted before it ever reaches the server. Say honestly which of these you have, and do not let "it is encrypted" stand for more than it is.

## An example

```
the clinic's records
  kept from        whoever finds a disk or a backup, or listens on the network
  not kept from    the host itself, if it reads a running machine
  disks            encrypted; the keys are in the clinic's own store
  machine disks    encrypted; the key comes from the machine's number
  backups          encrypted before they are sent; the key is in the store, and printed in the safe
  traffic          encrypted between all machines; the database shows a certificate
  decided by       Marta, in March
```

Six lines and a name. The second line is the one people leave out.

## Red flags

- "It is a private network."
- "The host encrypts the disks." With whose key?
- The key to the backup lies in the same store as the backup.
- A setting that turns off the check of a certificate, "only for the inside".
- A service without a sign-in, because only our own machines can reach it.
- "It is encrypted", and nobody can say against whom.
- Everything is encrypted, and nobody has tried to open a backup with the key that lies in the safe.

**Don't overdo it:**

- **Two programs on the same machine may talk in the clear.** Whoever can listen there can read their memory too.
- **Encrypt once, low down, where it can be done for everything.** A tunnel between all the machines is one thing to look after, and nobody can forget it. The same thing done by hand in each service is forgotten in one of them.
- **A lost key is lost data.** Do not begin before the key has a safe second place.

## How it relates

- [Known Stakes](../known-stakes/README.md) holds the answer that this principle reads.
- [Every Secret Has Its Place](../every-secret-has-its-place/README.md) says where the keys lie, and that a person can find them again.
- [Any Moment Can Be Restored](../any-moment-can-be-restored/README.md) and [Anything Can Be Rebuilt](../anything-can-be-rebuilt/README.md) prove that the keys are there on the day: practise with an encrypted backup, on machines that have never seen the key.
- [Failures Stay Contained](../failures-stay-contained/README.md) keeps one system from another. This one keeps all of them from what they stand on.
- [Protected Sensitive Data](../../code/protected-sensitive-data/README.md) goes on inside the application. An encrypted disk is open to everybody who gets into the running database; an encrypted column is not.

## What this lens does not decide

- Which host to choose, and in which country.
- Which tool encrypts.
- From whom the data must be kept. A person decides that, and the law has a word in it.
