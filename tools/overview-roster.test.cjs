const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const host={innerHTML:'',querySelectorAll:()=>[]},box={window:{},document:{getElementById:id=>id==='pilot-front-grid'?host:null},ResizeObserver:class{observe(){}}};
vm.createContext(box);vm.runInContext(fs.readFileSync('campaign.js','utf8'),box);vm.runInContext(fs.readFileSync('previews/site-v2/home-roster.js','utf8'),box);
for(const p of box.window.CAMPAIGN.pilots)assert.ok(host.innerHTML.includes(`pilot=${p.id}`),p.id);
assert.equal((host.innerHTML.match(/class="pilot-front-card"/g)||[]).length,6);
assert.ok(!host.innerHTML.includes('pilot-front-mech'));
console.log('Overview roster checks OK');
