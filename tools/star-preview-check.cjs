const assert = require('node:assert/strict');
const fs = require('node:fs');
const page = fs.readFileSync('previews/site-v2/intel.html', 'utf8');
const view = fs.readFileSync('previews/site-v2/star-view.js', 'utf8');
assert.match(page, /previews\/site-v2\/star-view\.js/);
assert.match(view, /data-view="SYSTEM"/);
assert.match(view, /star\.pos/);
assert.match(view, /s\.star\.pos\[0\]\s*-=/, 'star must sit farther from known bodies');
console.log('Star preview check OK');
