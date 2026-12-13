// A small reader for the frontmatter these files use: flat `key: value` lines and `- item` lists.
// No dependencies, on purpose: the checks and the CLI must run from a bare checkout.

export function splitFrontmatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
  if (!match) return { data: {}, body: text, hasFrontmatter: false };
  return { data: parseBlock(match[1]), body: match[2], hasFrontmatter: true };
}

function unquote(value) {
  const v = value.trim();
  if (v.length >= 2 && ((v[0] === '"' && v.at(-1) === '"') || (v[0] === "'" && v.at(-1) === "'"))) {
    const inner = v.slice(1, -1);
    return v[0] === "'" ? inner.replace(/''/g, "'") : inner.replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
  return v;
}

function parseBlock(block) {
  const data = {};
  let listKey = null;
  for (const raw of block.split(/\r?\n/)) {
    if (/^\s*(#.*)?$/.test(raw)) continue;
    const item = /^\s+-\s+(.*)$/.exec(raw);
    if (item && listKey) {
      data[listKey].push(unquote(item[1]));
      continue;
    }
    const pair = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(raw);
    if (!pair) continue;
    const [, key, value] = pair;
    if (value === '') {
      data[key] = [];
      listKey = key;
    } else {
      listKey = null;
      const inline = /^\[(.*)\]$/.exec(value.trim());
      data[key] = inline ? inline[1].split(',').map((s) => unquote(s)).filter((s) => s !== '') : unquote(value);
    }
  }
  return data;
}
