import fs from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), 'public');
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else files.push(path.relative(root, p).split(path.sep).join('/'));
  }
})(root);

fs.writeFileSync(path.join(process.cwd(), 'lib', 'site-manifest.json'), JSON.stringify(files.sort()));
console.log('[site-manifest]', files.length, 'files');
