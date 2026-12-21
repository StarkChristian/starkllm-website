// Shared by tools/make-headers.mjs and tools/deploy-check.mjs: finds every inline script a browser would run (classic,
// module and speculation rules; JSON data blocks are not run and need no hash) in the built HTML pages.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const RUN_TYPES = new Set(['', 'text/javascript', 'application/javascript', 'module', 'speculationrules']);

export function htmlFiles(root) {
  const out = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { if (e.name !== 'node_modules' && !e.name.startsWith('.')) walk(p); } else if (e.name.endsWith('.html')) out.push(p);
    }
  };
  walk(root);
  return out;
}

/** Map of 'sha256-…' -> first page that has it. Also reports inline event handlers (onclick=…), which a CSP blocks. */
export function inlineScripts(root) {
  const hashes = new Map();
  const handlers = [];
  for (const file of htmlFiles(root)) {
    const html = fs.readFileSync(file, 'utf8');
    for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
      const attrs = m[1];
      if (/\ssrc\s*=/i.test(attrs)) continue;
      const type = ((attrs.match(/\stype\s*=\s*["']?([^"'\s>]+)/i) || [])[1] || '').toLowerCase();
      if (!RUN_TYPES.has(type)) continue;
      // the browser's HTML parser turns CRLF and lone CR into LF before it hashes the script text
      const text = m[2].replace(/\r\n?/g, '\n');
      const h = 'sha256-' + crypto.createHash('sha256').update(text, 'utf8').digest('base64');
      if (!hashes.has(h)) hashes.set(h, path.relative(root, file));
    }
    // attributes like onclick="…" / onload='…' inside tags (not inside script bodies)
    const tagsOnly = html.replace(/<script\b[\s\S]*?<\/script\s*>/gi, '').replace(/<style\b[\s\S]*?<\/style\s*>/gi, '');
    for (const m of tagsOnly.matchAll(/<[a-z][^>]*\s(on[a-z]+)\s*=/gi)) handlers.push(`${path.relative(root, file)}: ${m[1]}`);
  }
  return { hashes, handlers };
}
