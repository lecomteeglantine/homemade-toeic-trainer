import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
// Suppress initial DOM rendering; exercise the data API and static integration.
const context={window:{},document:{readyState:'loading',addEventListener(){}}};
vm.runInNewContext(read('toeic-videos.js'),context);
const lib=context.window.HTVideoLibrary;
assert.equal(lib.version,3);assert.equal(lib.videoCount,36);
assert.equal(new Set(lib.videos.map(v=>v.id)).size,lib.videoCount);
let clips=0;
for(const v of lib.videos){
 assert.match(v.id,/^[A-Za-z0-9_-]{11}$/);assert(['FR','EN'].includes(v.lang));assert(v.title.length>5);assert.match(v.title,/TOEIC/i);assert.doesNotMatch(v.title,/IELTS|TOEFL/i);
 for(const c of v.clips){assert(Number.isInteger(c.t)&&c.t>=0);assert(c.label.length>=10);assert(c.keys.length>0);clips++}
}
for(let n=1;n<=7;n++)assert(lib.matches(['part'+n]).length>0,'Missing Part '+n);
for(const k of ['prepositions-time','prepositions-place','phrasal','past-perfect','present-perfect','contrast','questions','tags','wordforms','conditionals','look-forward','lease','exam','diagnostic','synonyms'])assert(lib.matches([k]).length>0,'Missing '+k);
assert.equal(lib.matches(['unverified-topic']).length,0);
assert.equal(clips,281);
for(const k of ['part3','part4','part6','gerund','modal-form','modal-capacity','modal-advice','past-simple','past-continuous','future-other','present-perfect-continuous','cause','result','false-friends','eventually','attend','agenda','applicant','invoice','warehouse','salary','hr','finance','logistics','meetings','production','marketing'])assert(lib.matches([k]).length>0,'Missing new topic '+k);
assert(lib.matches(['eventually']).every(x=>x.clips.every(c=>c.keys.includes('eventually'))));
assert(lib.matches(['invoice']).every(x=>x.clips.every(c=>c.keys.includes('invoice'))));
assert.equal(lib.matches(['actual']).length,0);
for(const k of ['accents','sound-traps','numbers-context','mini-dialogues','relative','countable','ed-ing','double-negation','library','subjunctive','causative-active','inversion'])assert(lib.matches([k]).length>0,'Missing new topic '+k);
assert.equal(lib.matches(['weak-forms']).length,0);
assert.equal(lib.matches(['word-stress']).length,0);
assert(read('toeic-videos.js').includes('ht-video-accents'));
assert(read('toeic-videos.js').includes('#panel h2'));
const p=read('index.html'); assert(p.includes('lyon1-library.js'));assert(p.includes('toeic-videos.js?v=20261218-3'));
for(const f of ['part6-text.html','part7-reading.html','phrasal-verb-city.html','zombie-prepositions-survival.html','grammar-time-machine.html','modal-galaxy-explorer.html','corporate-mysteries.html','successful-toeic-kingdom.html','diagnostic-toeic.html','prononciation-ecoute.html','survival-island-listening.html'])assert(read(f).includes('toeic-videos.js?v=20261218-3'),f);
assert(read('guided-toeic.html').includes('toeic-videos.js?v=20261218-3'));assert(read('adaptive-revision.html').includes('toeic-videos.js?v=20261218-3'));assert(read('sw.js').includes('"./toeic-videos.js"'));
assert(read('sw.js').includes('"/toeic-videos.js"'));
const release=JSON.parse(read('release.json'));assert.equal(release.release,52);assert.equal(release.videoLibrary.transcriptVerified,lib.videoCount);assert.equal(release.videoLibrary.clips,clips);assert.equal(release.videoLibrary.version,lib.version);
console.log('PASS: '+lib.videoCount+' distinct videos; '+clips+' contextual clips; 7/7 Parts; 14 integrated pages; cache and release metadata verified.');
