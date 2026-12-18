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
assert.equal(lib.version,1);assert.equal(lib.videoCount,11);
assert.equal(new Set(lib.videos.map(v=>v.id)).size,lib.videoCount);
let clips=0;
for(const v of lib.videos){
 assert.match(v.id,/^[A-Za-z0-9_-]{11}$/);assert(['FR','EN'].includes(v.lang));assert(v.title.length>5);
 for(const c of v.clips){assert(Number.isInteger(c.t)&&c.t>=0);assert(c.label.length>=10);assert(c.keys.length>0);clips++}
}
for(let n=1;n<=7;n++)assert(lib.matches(['part'+n]).length>0,'Missing Part '+n);
for(const k of ['prepositions-time','prepositions-place','phrasal','past-perfect','present-perfect','contrast','questions','tags','wordforms','conditionals','look-forward','lease','exam','diagnostic','synonyms'])assert(lib.matches([k]).length>0,'Missing '+k);
assert.equal(lib.matches(['unverified-topic']).length,0);
const p=read('index.html'); assert(p.includes('lyon1-library.js'));assert(p.includes('toeic-videos.js?v=20261218-1'));
for(const f of ['part6-text.html','part7-reading.html','phrasal-verb-city.html','zombie-prepositions-survival.html','grammar-time-machine.html','modal-galaxy-explorer.html','corporate-mysteries.html','successful-toeic-kingdom.html','diagnostic-toeic.html'])assert(read(f).includes('toeic-videos.js?v=20261218-1'),f);
assert(read('sw.js').includes('"./toeic-videos.js"'));
assert(read('sw.js').includes('"/toeic-videos.js"'));
const release=JSON.parse(read('release.json'));assert.equal(release.release,34);assert.equal(release.videoLibrary.transcriptVerified,lib.videoCount);
console.log('PASS: '+lib.videoCount+' distinct videos; '+clips+' contextual clips; 7/7 Parts; 10 integrated pages; cache and release metadata verified.');
