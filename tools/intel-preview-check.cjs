const assert = require('node:assert/strict');
const fs = require('node:fs');
const page = fs.readFileSync('previews/site-v2/intel.html', 'utf8');
assert.ok(page.indexOf('id="holomap"') < page.indexOf('id="briefing-title"'), 'map must precede briefing');
for (const id of ['tab-map', 'tab-relations', 'tab-personnel']) {
  assert.match(page, new RegExp(`<section[^>]*id="${id}"(?![^>]*hidden)[^>]*>`), `${id} must be visible`);
}
assert.ok(!page.includes('role="tablist"'), 'overview navigation is not a tablist');
assert.ok(!page.includes('Explore the theater. Know the people. Stay ahead of the mission.'));
assert.match(page, /CAMPAIGN\.ops\[0\]\?\.outcome/, 'briefing must use campaign data');
assert.ok(!page.includes('UI.situation().html'), 'briefing must not render stale first-drop readout');
const css = fs.readFileSync('previews/site-v2/intel-overview.css', 'utf8');
assert.match(css, /#faction-list tr\s*\{[^}]*display\s*:\s*grid/);
assert.match(css, /#people-list\s+\.p-face\s*\{[^}]*aspect-ratio\s*:\s*1/);
assert.ok(!page.includes('preview-links.js?v=2'), 'offline cache must match script URL');
assert.match(page, /tab-personnel" tabindex="-1"/);
console.log('Intel preview structure OK');
