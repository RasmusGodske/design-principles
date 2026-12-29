---
type: lookup-reference
title: 'url-paths-are-a-tree.only-access-segments-under-area in Rust'
description: 'Let the folder of route files mirror the URL tree, and check that only the declared access folders and files sit under the area.'
status: written
---

# url-paths-are-a-tree.only-access-segments-under-area in Rust

## Approaches

### Check the folder tree against the declared list

**When to pick it.** The routes live in code, and you can lay the files out as the URL tree. Then the folder listing is the list of segments, and a check of a directory is a check of the URL structure. It runs in milliseconds, with no application boot and no parser.

**Trade-offs.** It only works if the file layout is the URL layout and stays so. It checks what is declared, not that every route's final path comes out as expected (the group files set the prefixes; see the next page). A runtime check over the registered routes sees real paths but needs the application to start.

**Sketch.**

```js
const AREA_FILES = ['public.rs', 'dev.rs', 'mod.rs'];            // the public and local-tools segments
const ACCESS_FOLDERS = ['auth', 'app', 'adm', 'mobile'];         // signed-out, signed-in, administration, app

for (const entry of readdirSync('src/routes/web')) {
  const isFolder = statSync(`src/routes/web/${entry}`).isDirectory();
  if (!(isFolder ? ACCESS_FOLDERS : AREA_FILES).includes(entry))
    problems.push(`src/routes/web/${entry}: only access segments sit under the area, not a feature`);
}
for (const folder of ACCESS_FOLDERS)
  if (!existsSync(`src/routes/web/${folder}/mod.rs`))
    problems.push(`src/routes/web/${folder}: an access segment has its group file`);
```

## Pitfalls

- Check that every declared entry exists too, not only that nothing else does; otherwise deleting a folder silently moves its routes elsewhere.
- Keep the declared list in one place, and make adding to it a visible change in review: a new access segment is a design decision (see the rule about segments being warranted).
- The check never sees what the group file prefixes the folder with. A folder named `adm` that mounts under `/app` passes. If that matters, add a check that the prefix a group file sets equals its folder name.
