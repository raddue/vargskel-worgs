/* Overview roster links directly to each pilot in Hangar. */
(function(){
 const host=document.getElementById('pilot-front-grid'),C=window.CAMPAIGN;
 if(!host||!C)return;
 const tagline=document.getElementById('hero-tagline');
 if(tagline)tagline.textContent='Contracts, crew records, and deployments.';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 host.innerHTML=C.pilots.map(p=>{
  const thumb=p.img?.replace(/\.png$/,'-thumb.webp'),callsign=p.name.match(/[“"]([^”"]+)[”"]/)?.[1]||p.name;
  return `<a class="pilot-front-card" href="previews/hangar-v2/?pilot=${esc(p.id)}" aria-label="Open ${esc(p.name)} in Barracks"><img src="${esc(thumb||'assets/unit-patch.webp')}" alt="" width="480" height="480" loading="lazy"><span class="pilot-front-name">${esc(callsign)}</span><svg class="pilot-card-outline" aria-hidden="true"><polygon/></svg></a>`;
 }).join('');
 const observer=new ResizeObserver(entries=>entries.forEach(({target})=>{const w=target.clientWidth,h=target.clientHeight,svg=target.querySelector('.pilot-card-outline');svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.querySelector('polygon').setAttribute('points',`16.5,1 ${w-1},1 ${w-1},${h-16.5} ${w-16.5},${h-1} 1,${h-1} 1,16.5`)}));
 host.querySelectorAll('.pilot-front-card').forEach(e=>observer.observe(e));
})();
