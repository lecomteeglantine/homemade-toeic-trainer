/* V45 — shared reading-lab accessibility and last-workshop navigation. */
(function(global){
 "use strict";
 const KEY="l1toeic.v1";
 function readRoot(storage){try{const raw=storage.getItem(KEY);const obj=raw?JSON.parse(raw):{};return obj&&typeof obj==="object"&&!Array.isArray(obj)?obj:null;}catch(e){return null;}}
 function patchRoot(storage,patch){const root=readRoot(storage);if(!root)return false;try{storage.setItem(KEY,JSON.stringify({...root,...patch}));return true;}catch(e){return false;}}
 function normalise(value){const s=value&&typeof value==="object"?value:{};return {text:["normal","large","xlarge"].includes(s.text)?s.text:"normal",contrast:s.contrast===true,dys:s.dys===true,motion:s.motion===true,focus:s.focus===true};}
 function mount(doc,storage,part){
  const root=doc.documentElement,details=doc.getElementById("readingA11y"),status=doc.getElementById("readingA11yStatus");
  if(!details||![6,7].includes(part))return;
  root.dataset.readingLab=String(part);
  let state=normalise(readRoot(storage)?.a11y);
  function reflect(){
   root.dataset.text=state.text;for(const [key,value] of Object.entries({contrast:state.contrast,dys:state.dys,motion:state.motion,focus:state.focus})){if(value)root.dataset[key]=key==="contrast"?"high":key==="motion"?"reduced":"on";else delete root.dataset[key];}
   const size=details.querySelector("[data-reading-text]");size.value=state.text;
   details.querySelectorAll("[data-reading-toggle]").forEach(b=>b.checked=state[b.dataset.readingToggle]);
  }
  function update(key,value){
   const current=readRoot(storage),old=current?.a11y&&typeof current.a11y==="object"?current.a11y:{};
   state=normalise({...state,[key]:value});reflect();
   const saved=current&&patchRoot(storage,{a11y:{...old,...state}});
   status.textContent=saved?"Réglages enregistrés sur cet appareil.":"Réglages appliqués à cette page ; stockage indisponible.";
  }
  details.querySelector("[data-reading-text]").addEventListener("change",e=>update("text",e.target.value));
  details.querySelectorAll("[data-reading-toggle]").forEach(b=>b.addEventListener("change",()=>update(b.dataset.readingToggle,b.checked)));
  reflect();patchRoot(storage,{lastView:"part"+part,lastPart:part});
  global.addEventListener("storage",e=>{if(e.key===KEY){state=normalise(readRoot(storage)?.a11y);reflect();}});
 }
 global.HTReadingAccess={normalise,readRoot,patchRoot,mount};
 if(global.document){const part=Number(document.documentElement.dataset.readingLab);try{mount(document,global.localStorage,part);}catch(e){/* the lab remains available with its default styling */}}
})(typeof window!=="undefined"?window:globalThis);
