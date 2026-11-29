(()=>{
 const page=location.pathname.split('/').pop();
 const mode=page.startsWith('mech')?'mech':'pilot';
 const fragment=location.hash.slice(1),parts=fragment.split('/');
 let id=parts[0]||new URLSearchParams(location.search).get(mode)||(mode==='pilot'?'daemon':'averna');
 if(mode==='pilot'&&id==='frisky')id='daemon';
 const target=new URL('hangar/',location.href);
 target.searchParams.set(mode,id);
 if(parts.length>1)target.hash=parts.slice(1).join('/');
 location.replace(target.href);
})();
