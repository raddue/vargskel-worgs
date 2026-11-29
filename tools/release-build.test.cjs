const assert = require('node:assert/strict');
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const os = require('node:os');
const path = require('node:path');
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'worgs-release-'));
try {
  execFileSync(process.execPath, ['tools/release-build.cjs', out]);
  for (const f of ['index.html','intel.html','campaign.html','hangar/index.html','sw.js','assets/favicon.png']) assert.ok(fs.existsSync(path.join(out,f)), f);
  for (const f of ['AGENTS.md','docs/plans','skills','previews/combined-arms']) assert.ok(!fs.existsSync(path.join(out,f)), f);
  assert.match(fs.readFileSync(path.join(out,'intel.html'),'utf8'), /intel-overview\.css/);
  const sw=fs.readFileSync(path.join(out,'sw.js'),'utf8');
  assert.match(sw, /new Request\(f,\s*\{cache:\s*['"]reload['"]\}\)/, 'precache must bypass stale HTTP cache');
  for(const f of ['./', 'hangar/', 'hangar/select.js', 'intel-overview.css']) assert.ok(sw.includes(`"${f}"`), `offline cache misses ${f}`);
  assert.ok(fs.existsSync(path.join(out,'docs/guides/averna-omniscient-overlord.html')), 'linked player guide must be published');
  assert.ok(!fs.readFileSync(path.join(out,'index.html'),'utf8').includes('previews/site-v2/'));
  for(const f of ['pilots.html','mechbay.html','pilot.html','mech.html']) assert.match(fs.readFileSync(path.join(out,f),'utf8'), /legacy-hangar\.js/, `${f} should forward to Hangar`);
  console.log('Release build checks OK');
} finally { fs.rmSync(out,{recursive:true,force:true}); }
