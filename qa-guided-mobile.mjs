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
if(!chrome){console.log("MOBILE QA SKIPPED: no runnable Chromium on this runner.");process.exit(0)}
const dir=fs.mkdtempSync(path.join(os.tmpdir(),"toeic-mobile-"));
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
 await width(390);await send("Page.navigate",{url:"http://127.0.0.1:"+server.address().port+"/guided-toeic.html"});await waitFor("!!document.querySelector('#app button')");assert.equal(await fits("start"),390);
 await evaluate("document.querySelector('#app button').click()");await waitFor("!!document.querySelector('#app img')?.naturalWidth");await fits("photograph");
 await evaluate("document.querySelector('.option').click()");await waitFor("!!document.querySelector('#feedback-title')");await fits("feedback");
 await send("Page.reload");await waitFor("!!document.querySelector('#feedback-title')");await fits("reload");
 await evaluate(`(()=>{const next=()=>[...document.querySelectorAll('button')].find(x=>/Question suivante|Voir mon bilan/.test(x.textContent));next().click();for(let i=1;i<200;i++){document.querySelector('.option').click();next().click()}return document.querySelectorAll('.skill-card').length})()`).then(n=>assert.equal(n,11));
 for(const w of [360,390,430]){await width(w);await waitFor("innerWidth==="+w);assert.equal(await fits("result "+w),w)}
 assert.ok(await evaluate("!!document.querySelector('.skill-card a[href*=\"youtube.com\"]')"));
 await send("Page.navigate",{url:"http://127.0.0.1:"+server.address().port+"/adaptive-revision.html"});await waitFor("!!document.querySelector('#adaptive-app .tiles')");await width(390);await waitFor("innerWidth===390");await fits("adaptive home");
 assert.ok(await evaluate("document.querySelector('#adaptive-app').textContent.includes('Diagnostic importé')"));
 await evaluate(`[...document.querySelectorAll('.tiles article')].find(x=>x.querySelector('h3')?.textContent==='Nature des mots et syntaxe').querySelector('button').click()`);await fits("adaptive lesson");
 await evaluate(`[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Commencer le mini-test')).click()`);await waitFor("!!document.querySelector('.choices button')");await fits("adaptive question");await evaluate("document.querySelector('.choices button').click()");await send("Page.reload");await waitFor("!!document.querySelector('.choices button')");assert.ok(await evaluate("document.querySelector('#adaptive-app h2').textContent.includes('2/5')"));
 await evaluate(`(()=>{for(let i=1;i<5;i++)document.querySelector('.choices button').click();return document.querySelectorAll('#adaptive-app article').length})()`).then(n=>assert.equal(n,5));
 for(const w of [360,390,430]){await width(w);await waitFor("innerWidth==="+w);assert.equal(await fits("adaptive correction "+w),w)}
 await send("Page.navigate",{url:"http://127.0.0.1:"+server.address().port+"/exam-toeic.html"});await waitFor("!!document.querySelector('#app button')");await width(390);await waitFor("innerWidth===390");await fits("exam intro");
 // Seed a genuine exam state, avoiding reliance on installed OS voice packs.
 await evaluate(`(()=>{const s=HTExam.begin(HTExam.blank());localStorage.setItem(HTExam.key,JSON.stringify(s));return true})()`);await send("Page.reload");await waitFor("!!document.querySelector('#app img')?.naturalWidth");await fits("exam photo");
 assert.ok(await evaluate("!document.querySelector('.hint,.correct,.incorrect,.panel') && [...document.querySelectorAll('.option')].every(b=>/^[ABCD]\\.$/.test(b.textContent))"));
 await evaluate("document.querySelector('.option').click()");assert.ok(await evaluate("!!document.querySelector('.selected') && !document.querySelector('.correct,.incorrect')"));
 await send("Page.reload");await waitFor("!!document.querySelector('.selected')");await fits("exam resumed");
 await evaluate(`(()=>{let s=JSON.parse(localStorage.getItem(HTExam.key));if(!HTExam.markPlayed(s,HTExamBank.groups[0].id))throw Error("Audio lock failed");s.playbackGroup=null;localStorage.setItem(HTExam.key,JSON.stringify(s));return true})()`);
 await send("Page.reload");
 await waitFor("document.querySelector('#playback-status')?.textContent.includes('déjà écouté')");
 await evaluate("[...document.querySelectorAll('#app button')].find(b=>b.textContent.startsWith('Reprendre le Listening')).click()");
 await waitFor("document.querySelector('#playback-status')?.textContent.includes('ne sera pas rejoué')");
 assert.ok(await evaluate("JSON.parse(localStorage.getItem(HTExam.key)).played.length===1 && JSON.parse(localStorage.getItem(HTExam.key)).playbackGroup===null"));
 await evaluate(`(()=>{let s=JSON.parse(localStorage.getItem(HTExam.key));s.deadline=Date.now()-1;localStorage.setItem(HTExam.key,JSON.stringify(s));return true})()`);
 await send("Page.reload");
 await waitFor("!!document.querySelector('.number-grid')");
 await fits("exam reading");
 await evaluate("document.querySelector('.option').click()");
 await evaluate("document.querySelector('.number-grid button:last-child').click()");
 await fits("exam multi-document");
 await evaluate(`(()=>{let s=JSON.parse(localStorage.getItem(HTExam.key));s.deadline=Date.now()-1;localStorage.setItem(HTExam.key,JSON.stringify(s));return true})()`);
 await send("Page.reload");
 await waitFor("document.querySelector('#app h2')?.textContent==='Résultats du TOEIC blanc'");
 await evaluate("[...document.querySelectorAll('button')].find(x=>x.textContent==='Part 7').click()");await waitFor("!!document.querySelector('#review details')");await evaluate("document.querySelector('#review details').open=true");
 for(const w of [360,390,430]){await width(w);await waitFor("innerWidth==="+w);assert.equal(await fits("exam correction "+w),w)}
 await send("Page.navigate",{url:"http://127.0.0.1:"+server.address().port+"/adaptive-revision.html"});await waitFor("document.querySelector('#adaptive-app')?.textContent.includes('Reading uniquement')");await fits("exam adaptive import");
 // Form 2 has its own persistent state and works on the same small screens.
 await send("Page.navigate",{url:"http://127.0.0.1:"+server.address().port+"/exam-toeic-2.html"});await waitFor("!!document.querySelector('#app button')");await fits("exam 2 intro");
 assert.ok(await evaluate("HTExam.key==='toeicExamMock_form2_v1' && HTExamBank.questions[0].id==='EXAM2-001' && JSON.parse(localStorage.getItem('toeicExamMock_v1')).phase==='done'"));
 await evaluate(`(()=>{let s=HTExam.begin(HTExam.blank());localStorage.setItem(HTExam.key,JSON.stringify(s));return true})()`);await send("Page.reload");await waitFor("!!document.querySelector('#app img')?.naturalWidth");
 await evaluate("document.querySelector('.option').click()");await send("Page.reload");await waitFor("!!document.querySelector('.selected')");
 await evaluate(`(()=>{let s=JSON.parse(localStorage.getItem(HTExam.key));HTExam.endListening(s);HTExam.reading(s);s.index=199;localStorage.setItem(HTExam.key,JSON.stringify(s));return true})()`);await send("Page.reload");await waitFor("!!document.querySelector('.number-grid')");await fits("exam 2 triple-document");
 await evaluate(`(()=>{let s=JSON.parse(localStorage.getItem(HTExam.key));s.deadline=Date.now()-1;localStorage.setItem(HTExam.key,JSON.stringify(s));return true})()`);await send("Page.reload");await waitFor("document.querySelector('#app h2')?.textContent==='Résultats du TOEIC blanc 2'");
 assert.ok(await evaluate("JSON.parse(localStorage.getItem('toeicExamMock_v1')).phase==='done' && JSON.parse(localStorage.getItem('toeicExamMock_form2_v1')).phase==='done' && JSON.parse(localStorage.getItem('htoeic_error_attempts_v1')).attempts.some(a=>a.id.startsWith('exam2-'))"));
 await evaluate("[...document.querySelectorAll('button')].find(x=>x.textContent==='Part 7').click()");await waitFor("!!document.querySelector('#review details')");
 await evaluate("document.querySelector('#review details:last-child').open=true");for(const w of [360,390,430]){await width(w);await waitFor("innerWidth==="+w);assert.equal(await fits("exam 2 correction "+w),w)}
 await send("Page.navigate",{url:"http://127.0.0.1:"+server.address().port+"/adaptive-revision.html"});await waitFor("JSON.parse(localStorage.getItem('toeicAdaptive_v1'))?.baseline?.stamp?.startsWith('exam2:')");await fits("exam 2 adaptive import");
 console.log("EXAM 2 MOBILE QA PASS: separate state, photo, reload, correction, and responsive layout.");
 console.log("EXAM MOBILE QA PASS: photo, hidden corrections, selection, reload, single-play lock, expiration, Reading navigation, deferred feedback, adaptive import, 360/390/430 CSS px.");
 console.log("ADAPTIVE MOBILE QA PASS: import, lesson, mini-test, reload, correction, 360/390/430 CSS px.");
 console.log("MOBILE QA PASS: real Chromium 360/390/430 CSS px; photo, answer, reload and competency results without horizontal overflow.");
}finally{socket?.close();child.kill();server.close();try{fs.rmSync(dir,{recursive:true,force:true})}catch{}}
