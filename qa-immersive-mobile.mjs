/* Real headless Chromium responsive smoke test, if the runner has a browser. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import {spawn,spawnSync} from "node:child_process";
import http from "node:http";
import {fileURLToPath} from "node:url";
const root=path.dirname(fileURLToPath(import.meta.url));
const chrome=["google-chrome","google-chrome-stable","chromium","chromium-browser"].find(n=>{const r=spawnSync(n,["--version"],{encoding:"utf8",timeout:3000});return r.status===0});
if(!chrome){console.log("IMMERSIVE MOBILE QA SKIPPED: no runnable Chromium on this runner.");process.exit(0)}
const dir=fs.mkdtempSync(path.join(os.tmpdir(),"toeic-immersive-"));
const server=http.createServer((req,res)=>{const file=path.resolve(root,"."+new URL(req.url,"http://127.0.0.1").pathname);if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404).end();return}
const type={".html":"text/html; charset=utf-8",".js":"application/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".jpg":"image/jpeg",".webp":"image/webp"}[path.extname(file)]||"application/octet-stream";res.setHeader("Content-Type",type);fs.createReadStream(file).pipe(res)});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const child=spawn(chrome,["--headless=new","--no-sandbox","--disable-gpu","--disable-dev-shm-usage","--remote-debugging-port=0","--user-data-dir="+dir,"about:blank"],{stdio:"ignore"});
let socket;const delay=ms=>new Promise(r=>setTimeout(r,ms));
try{
 const portfile=path.join(dir,"DevToolsActivePort");for(let i=0;i<100&&!fs.existsSync(portfile);i++)await delay(100);
 assert.ok(fs.existsSync(portfile),"Chromium did not start");const port=fs.readFileSync(portfile,"utf8").split("\n")[0];
 const pages=await (await fetch("http://127.0.0.1:"+port+"/json/list")).json(),page=pages.find(x=>x.type==="page");assert.ok(page);
 socket=new WebSocket(page.webSocketDebuggerUrl);await new Promise((resolve,reject)=>{socket.addEventListener("open",resolve,{once:true});socket.addEventListener("error",reject,{once:true})});
 let id=0;const pending=new Map();socket.addEventListener("message",e=>{const x=JSON.parse(e.data);if(x.id&&pending.has(x.id)){const r=pending.get(x.id);pending.delete(x.id);x.error?r.reject(Error(x.error.message)):r.resolve(x.result)}});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});socket.send(JSON.stringify({id:n,method,params}))});
 const evaluate=async expression=>{let r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text+" "+r.result.description);return r.result.value};
 const width=async w=>await send("Emulation.setDeviceMetricsOverride",{width:w,height:844,deviceScaleFactor:2,mobile:true});
 const fits=async label=>{let m=await evaluate("({width:innerWidth,scroll:document.documentElement.scrollWidth})");assert.ok(m.scroll<=m.width+1,label+": "+JSON.stringify(m));return m.width};
 const waitFor=async expression=>{for(let i=0;i<100;i++){if(await evaluate(expression))return;await delay(100)}throw Error("Timed out: "+expression)};

 const games=["corporate-mysteries","detective-game","escape-game-toeic","grammar-time-machine","modal-galaxy-explorer","phrasal-verb-city","successful-toeic-kingdom","survival-island-listening","zombie-prepositions-survival"];
 await width(360);
 for(const game of games){
  await send("Page.navigate",{url:"http://127.0.0.1:"+server.address().port+"/"+game+".html"});
  await waitFor("!![...document.querySelectorAll('.ht-side-launch')].find(x=>x.getBoundingClientRect().width>0)");
  await evaluate("[...document.querySelectorAll('.ht-side-launch')].find(x=>x.getBoundingClientRect().width>0).click()");
  await waitFor("!!document.querySelector('.ht-side-dialog[open]')");
  assert.ok(await evaluate("document.querySelector('.ht-side-dialog').scrollWidth<=document.querySelector('.ht-side-dialog').clientWidth+1"),game+" briefing width");
  await evaluate("document.querySelector('.ht-side-dialog .ht-side-primary').click()");
  await waitFor("!!document.querySelector('.ht-side-option')");
  if(game==="corporate-mysteries"||game==="survival-island-listening"){
   assert.ok(await evaluate("document.querySelector('.ht-side-dialog .ht-side-primary').disabled"));
   await evaluate("[...document.querySelectorAll('.ht-side-radio button')].find(b=>b.textContent.includes('transcript')).click()");
  }
  await evaluate("document.querySelector('.ht-side-option').click();document.querySelector('.ht-side-dialog .ht-side-primary').click()");
  assert.ok(await evaluate("!!document.querySelector('.ht-side-story')"),game+" branch");
  await evaluate("document.querySelector('.ht-side-dialog .ht-side-primary').click()");
  if(game==="survival-island-listening"){
   await evaluate("[...document.querySelectorAll('.ht-side-radio button')].find(b=>b.textContent.includes('transcript')).click();document.querySelector('.ht-side-option:last-child').click()");
  }else{
   await evaluate("(()=>{const input=document.querySelector('.ht-side-input');input.value='incorrect';input.dispatchEvent(new Event('input',{bubbles:true}))})()");
  }
  await evaluate("document.querySelector('.ht-side-dialog .ht-side-primary').click();document.querySelector('.ht-side-dialog .ht-side-primary').click()");
  await waitFor("!!document.querySelector('.ht-side-sequence')");
  assert.ok(await evaluate("document.querySelector('.ht-side-dialog .ht-side-primary').disabled"));
  await evaluate("document.querySelector('.ht-side-option').click();[...document.querySelectorAll('.ht-side-secondary')].find(b=>b.textContent.includes('Undo')).click()");
  assert.ok(await evaluate("document.querySelector('.ht-side-option').disabled===false"));
  await evaluate("[...document.querySelectorAll('.ht-side-option')].forEach(b=>b.click());document.querySelector('.ht-side-dialog .ht-side-primary').click();document.querySelector('.ht-side-dialog .ht-side-primary').click()");
  await waitFor("!!document.querySelector('.ht-side-result')");
  assert.ok(await evaluate(`!!document.querySelector('.ht-side-revision[href*="competency="]')`),game+" targeted review");
  assert.ok(await evaluate("document.querySelector('.ht-side-dialog').scrollWidth<=document.querySelector('.ht-side-dialog').clientWidth+1"),game+" result width");
  assert.ok(await evaluate("JSON.parse(localStorage.getItem('htoeic_error_attempts_v1')).attempts.some(a=>a.id.startsWith('side-"+game+"-')&&a.items.length===3&&a.items.every(x=>!x[7]))"),game+" evidence");
  for(const w of [390,430]){await width(w);await waitFor("innerWidth==="+w);assert.ok(await evaluate("document.querySelector('.ht-side-dialog').scrollWidth<=document.querySelector('.ht-side-dialog').clientWidth+1"),game+" result width "+w)}
  await evaluate("document.querySelector('.ht-side-close').click()");await waitFor("!document.querySelector('.ht-side-dialog[open]')");await width(360);
 }
 console.log("IMMERSIVE MOBILE QA PASS: nine actual game interfaces, branching, assisted radio, typed answer, undo and ordering, targeted revision, recorded evidence, and 360/390/430 CSS px.");
}finally{socket?.close();child.kill();server.close();try{fs.rmSync(dir,{recursive:true,force:true})}catch{}}
