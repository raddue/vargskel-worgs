const fs = require('node:fs');
const path = require('node:path');
const out = process.argv[2];
if (!out) throw new Error('Usage: node tools/release-build.cjs OUTPUT');
if (fs.existsSync(out) && fs.readdirSync(out).length) throw new Error('Output must be empty');
fs.mkdirSync(out, {recursive:true});
const copy = (src, dest=src) => fs.cpSync(src, path.join(out,dest), {recursive:true,filter:p=>!(/\.md$/i.test(p) && (p.startsWith('assets/') || p.startsWith('vendor/')))});
for (const f of ['assets','vendor','theme.css','style.css','campaign.js','detail.js','archive.js','catalogue.js','loadout.js','holomap-view.js','holomap3d.js','holomap-loading.js','offline.js','sw.js','manifest.webmanifest','compact.js','palette.js','theme.js']) copy(f);
for (const f of ['index.html','intel.html','campaign.html','pilot.html','pilots.html','mech.html','mechbay.html','loadout.html','solstice-rain.html','vargskel-brothers.html','hangar-site.css','home-roster.js','intel-overview.css','star-view.js','preview-links.js']) copy('previews/site-v2/'+f,f);
copy('previews/hangar-v2','hangar');
copy('docs/guides/averna-omniscient-overlord.html');
{
 const p=path.join(out,'home-roster.js');
 fs.writeFileSync(p,fs.readFileSync(p,'utf8').replaceAll('previews/hangar-v2/','hangar/'));
}
copy('tools/legacy-hangar.js','legacy-hangar.js');
for (const f of ['index.html','intel.html','campaign.html','pilot.html','pilots.html','mech.html','mechbay.html','loadout.html','solstice-rain.html','vargskel-brothers.html']) {
 const p=path.join(out,f);
 let s=fs.readFileSync(p,'utf8').replace('<base href="../../">','').replaceAll('previews/site-v2/','').replaceAll('previews/hangar-v2/','hangar/').replace(/<script src="preview-cache\.js"><\/script>/g,'');
 fs.writeFileSync(p,s);
}
for (const f of ['pilots.html','mechbay.html','pilot.html','mech.html']) {
 fs.writeFileSync(path.join(out,f),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vargskel Worgs | Hangar</title></head><body><p>Opening the Hangar. <a href="hangar/">Continue to the Hangar</a>.</p><script src="legacy-hangar.js"></script></body></html>');
}
{
 const p=path.join(out,'hangar/index.html');
 let s=fs.readFileSync(p,'utf8').replaceAll('../../','../').replaceAll('../site-v2/','../').replace('<script src="../preview-cache.js"></script>','');
 fs.writeFileSync(p,s);
}
{
 const p=path.join(out,'hangar/select.js');
 let s=fs.readFileSync(p,'utf8').replaceAll("'../../'","'../'").replaceAll('../site-v2/','../');
 fs.writeFileSync(p,s);
}
{
 const p=path.join(out,'hangar/select-records.js');
 let s=fs.readFileSync(p,'utf8').replaceAll('../../assets/','../assets/');
 s=s.replace("UI.mechDossier(m.id)));", "UI.mechDossier(m.id))).replace(/href=\"(?!#|https?:|mailto:)([^\"]+)\"/g,'href=\"../$1\"');");
 fs.writeFileSync(p,s);
}
{
 const p=path.join(out,'preview-links.js');
 let s=fs.readFileSync(p,'utf8').replaceAll('previews/hangar-v2/','hangar/').replaceAll('previews/site-v2/','');
 fs.writeFileSync(p,s);
}
{
 const p=path.join(out,'sw.js');
 let s=fs.readFileSync(p,'utf8').replace('vw-offline-v5','vw-offline-release-v1').replace('const PAGES = [','const PAGES = [\n  "./",').replace('c.addAll(FILES)','c.addAll(FILES.map(f => new Request(f, {cache:"reload"})))').replace('  "docs/guides/averna-omniscient-overlord.html",','  "hangar/",\n  "hangar/index.html",\n  "vargskel-brothers.html",\n  "docs/guides/averna-omniscient-overlord.html",').replace('const CODE = [','const CODE = [\n  "hangar/select.js",\n  "hangar/select.css",\n  "hangar/select-records.js",\n  "hangar-site.css",\n  "home-roster.js",\n  "intel-overview.css",\n  "star-view.js",\n  "preview-links.js",\n  "legacy-hangar.js",');
 const vm=require('node:vm'),box={window:{}};vm.runInNewContext(fs.readFileSync('campaign.js','utf8'),box);
 const art=[...box.window.CAMPAIGN.pilots,...box.window.CAMPAIGN.mechs].map(x=>x.img).filter(Boolean);
 s=s.replace('const FILES = [].concat(PAGES, CODE, MARKS, FONTS, THUMBS);',`const FILES = [].concat(PAGES, CODE, MARKS, FONTS, THUMBS, ${JSON.stringify(art)});`);
 s=s.replace('}).catch(() => caches.match(req))','}).catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" && new URL(req.url).pathname.endsWith("/hangar/") ? caches.match(req, {ignoreSearch:true}) : undefined)))');
 fs.writeFileSync(p,s);
}
console.log('Release artifact built:',out);
