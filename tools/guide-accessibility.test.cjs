const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('docs/guides/averna-omniscient-overlord.html','utf8');
for(const match of html.matchAll(/<div class="tbl"[^>]*>/g)) assert.match(match[0],/tabindex="0"[^>]*role="region"[^>]*aria-label="[^"]+"/);
assert.match(html,/\.shell \.nav a\s*\{[^}]*min-height:\s*44px/);
console.log('Guide accessibility checks OK');
