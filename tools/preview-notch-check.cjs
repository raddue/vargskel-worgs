const assert = require('node:assert/strict');
const fs = require('node:fs');
for (const file of ['previews/hangar-v2/select.css', 'previews/site-v2/hangar-site.css']) {
  const polygons = [...fs.readFileSync(file, 'utf8').matchAll(/clip-path:polygon\(([^)]*(?:\)[^)]*)?)\)/g)].map(m => m[1]);
  assert.ok(polygons.length, file);
  for (const polygon of polygons) assert.ok(polygon.startsWith('18px 0') || polygon.startsWith('16px 0'), `${file}: ${polygon}`);
}
for (const file of ['previews/hangar-v2/select.js', 'previews/site-v2/home-roster.js']) {
  assert.match(fs.readFileSync(file, 'utf8'), /18\.5,1 \$\{w-1\},1|16\.5,1 \$\{w-1\},1/, file);
}
console.log('Preview notch checks OK');
