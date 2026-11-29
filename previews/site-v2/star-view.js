/* Preview-only presentation; the star and system positions remain schematic. */
(()=>{
 const view=UI.holoView, scene=view.scene;
 view.scene=(id,opts)=>{
  const s=scene(id,opts);
  if(id==='SYSTEM'&&s.star){
   s.star.pos[0]-=5;
   s.reach[s.reach.length-1].p=[...s.star.pos];
   s.radius=Math.max(s.radius,Math.hypot(s.star.pos[0],s.star.pos[2])+s.star.r);
   s.camera.target=[(s.star.pos[0]+Math.max(...s.bodies.map(b=>b.pos[0])))/2,0,0];
   s.star.visualRadius=.38;
   s.star.systemRings=s.bodies.filter(b=>!UI.L[b.id].parent).map(b=>Math.hypot(b.pos[0]-s.star.pos[0],b.pos[2]-s.star.pos[2]));
   s.aria='Cressidium system. The primary star and known bodies are shown schematically. Select a body to explore.';
  }
  return s;
 };
 const locator=document.getElementById('holo-locator');
 new MutationObserver(()=>{
  const label=locator.querySelector('span.loc-star');
  if(!label)return;
  const button=document.createElement('button');
  button.type='button';button.className='loc-star';button.dataset.view='SYSTEM';
  button.textContent='STAR';button.setAttribute('aria-label','View the Cressidium star system');
  label.replaceWith(button);
 }).observe(locator,{childList:true,subtree:true});
 locator.addEventListener('click',e=>{
  if(e.target.closest('[data-view="SYSTEM"]')&&!UI.holo3d?.active())UI.fitLevel('SYSTEM');
 });
})();
