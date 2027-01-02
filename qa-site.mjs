#!/usr/bin/env node
/* Homemade TOEIC Trainer — zero-regression QA v62. No dependencies. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const ROOT=path.dirname(fileURLToPath(import.meta.url));
const SKIP=new Set(['.git','node_modules']);
let errors=[],warnings=[],checks=0;
const err=m=>errors.push(m), warn=m=>warnings.push(m), ok=()=>checks++;
function walk(dir){let out=[];for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(SKIP.has(e.name))continue;const p=path.join(dir,e.name);if(e.isDirectory())out.push(...walk(p));else out.push(p)}return out}
const files=walk(ROOT), rel=p=>path.relative(ROOT,p).replaceAll(path.sep,'/');
// Only deployable HTML pages at repository root are audited as pages.
// Nested HTML files under asset folders (for example images/index.html) are not site routes;
// resolving their relative href/src values as pages creates false missing-asset failures.
const html=files.filter(f=>/\.html?$/i.test(f)&&path.dirname(f)===ROOT), js=files.filter(f=>/\.js$/i.test(f)&&!f.endsWith('qa-site.mjs'));
const nestedHtml=files.filter(f=>/\.html?$/i.test(f)&&path.dirname(f)!==ROOT);
function cleanRef(v){return v.split('#')[0].split('?')[0].trim()}
function localTarget(from,v){v=cleanRef(v);if(!v||v==='#'||/^(?:https?:|mailto:|tel:|data:|blob:|javascript:)/i.test(v)||/[${}<>]/.test(v))return null;let t=v.startsWith('/')?path.join(ROOT,v.replace(/^\/+/,'')):path.resolve(path.dirname(from),v);if(v.endsWith('/'))t=path.join(t,'index.html');return t}
// JS files syntax
for(const f of js){const r=spawnSync(process.execPath,['--check',f],{encoding:'utf8'});if(r.status!==0)err(`${rel(f)}: JavaScript syntax error\n${r.stderr.trim()}`);else ok()}
// HTML: duplicate IDs, inline syntax, static refs
for(const f of html){const t=fs.readFileSync(f,'utf8');const markup=t.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');const ids=[...markup.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map(m=>m[1]);const dup=[...new Set(ids.filter((x,i)=>ids.indexOf(x)!==i))];if(dup.length)err(`${rel(f)}: duplicate id(s): ${dup.join(', ')}`);else ok();
  for(const m of t.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){const attrs=m[1],code=m[2];if(/\bsrc\s*=/i.test(attrs)||/type\s*=\s*["'](?:application\/ld\+json|application\/json)["']/i.test(attrs))continue;try{new Function(code);ok()}catch(e){err(`${rel(f)}: inline script syntax error: ${e.message}`)}}
  const refs=[];for(const m of markup.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi))refs.push(m[1]);
  for(const v of refs){const target=localTarget(f,v);if(!target)continue;if(!fs.existsSync(target)){const ext=path.extname(cleanRef(v)).toLowerCase();if(['.html','.js','.css','.json','.webmanifest','.svg','.png','.jpg','.jpeg','.webp','.mp3','.wav'].includes(ext))err(`${rel(f)}: missing local asset ${v}`)}else ok()}
}
// Nested HTML is not a site route (asset folders may contain examples); still verify its
// markup IDs and inline JavaScript so these files remain covered without resolving routes
// relative to an asset directory.
for(const f of nestedHtml){const t=fs.readFileSync(f,'utf8'),markup=t.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');const ids=[...markup.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map(m=>m[1]),dup=[...new Set(ids.filter((x,i)=>ids.indexOf(x)!==i))];if(dup.length)err(`${rel(f)}: duplicate id(s): ${dup.join(', ')}`);else ok();for(const m of t.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(/\bsrc\s*=/i.test(m[1])||/type\s*=\s*["'](?:application\/ld\+json|application\/json)["']/i.test(m[1]))continue;try{new Function(m[2]);ok()}catch(e){err(`${rel(f)}: inline script syntax error: ${e.message}`)}}}
// Manifest
try{const mf=JSON.parse(fs.readFileSync(path.join(ROOT,'manifest.webmanifest'),'utf8'));if(mf.orientation!=='any')err('manifest.webmanifest: orientation must be any');for(const i of mf.icons||[]){if(!fs.existsSync(path.join(ROOT,i.src)))err(`manifest: missing icon ${i.src}`)}ok()}catch(e){err(`manifest.webmanifest invalid: ${e.message}`)}
// Service worker
try{const sw=fs.readFileSync(path.join(ROOT,'sw.js'),'utf8');if(!/homemade-toeic-v62/.test(sw))err('sw.js: expected cache homemade-toeic-v62');if(!/remediation-core\.js/.test(sw)||!/NETWORK_FIRST/.test(sw)||!/ht-kit\.js/.test(sw)||!/progress-core\.js/.test(sw))err('sw.js: remediation and critical deployment files must use network-first refresh');for(const m of sw.matchAll(/["']\.\/([^"']+)["']/g)){const u=m[1].split(/[?#]/)[0];if(u==='')continue;const f=path.join(ROOT,u);if(!fs.existsSync(f))err(`sw.js: cached file missing from repository: ${u}`)}ok()}catch(e){err(`sw.js check failed: ${e.message}`)}
try{const r=JSON.parse(fs.readFileSync(path.join(ROOT,'release.json'),'utf8'));if(r.release!==62)err(`release.json: expected release 62, found ${r.release}`);if(r.serviceWorkerCache!=='homemade-toeic-v62')err('release.json: service worker cache metadata mismatch');if(r.remediation?.competencies!==35||r.remediation?.targetedQuestionsPerActivity!==5||r.remediation?.dedicatedQuestionsPerCompetency!==30||r.remediation?.newDedicatedQuestions!==700)err('release.json: V60 remediation metadata missing');if(r.progressCore!==1)err('release.json: Progress Core v1 metadata missing');ok()}catch(e){err(`release.json invalid: ${e.message}`)}
try{const pc=fs.readFileSync(path.join(ROOT,'progress-core.js'),'utf8');if(!/global\.HTProgress=api/.test(pc)||!/EVENT_KEY="htoeic_progress_events_v1"/.test(pc))err('progress-core.js: public contract missing');ok()}catch(e){err(`progress-core.js check failed: ${e.message}`)}
const PROGRESS_PAGES=["exam-toeic.html","exam-toeic-2.html",'diagnostic-toeic.html','sauvegarde-progression.html','flashcards.html','constructeur-de-phrases.html','prononciation-ecoute.html','corporate-mysteries.html','successful-toeic-kingdom.html','survival-island-listening.html','zombie-prepositions-survival.html','escape-game-toeic.html','detective-game.html','grammar-time-machine.html','phrasal-verb-city.html','modal-galaxy-explorer.html','part7-reading.html','part6-text.html','system-check.html'];for(const n of PROGRESS_PAGES){const t=path.join(ROOT,n);if(!fs.existsSync(t)){err(`P4: supported page missing ${n}`);continue}const c=fs.readFileSync(t,'utf8');if(!/progress-core\.js/.test(c))err(`P4: ${n} does not load progress-core.js`);else ok()}
// Shared bank: raw structural checks + post-fix quality checks.
try{const sandbox={window:{},document:undefined,Set,Map,Array,String,Object,RegExp};vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(ROOT,'toeic-bank.js'),'utf8'),sandbox,{filename:'toeic-bank.js'});let B=sandbox.window.TOEIC_BANK,Q=B?.QUESTIONS||[],V=B?.VOCAB||[];if(Q.length!==246)err(`toeic-bank: audited exactly 246 source questions; found ${Q.length}. New/removed items require a fresh linguistic audit.`);let ids=new Set();for(const q of Q){if(!q?.id||ids.has(q.id))err(`toeic-bank: missing/duplicate question id ${q?.id}`);ids.add(q.id);if(!q?.stem||!Array.isArray(q.opts)||q.opts.length<2)err(`toeic-bank ${q?.id}: invalid stem/options`);if(!Number.isInteger(q.a)||q.a<0||q.a>=q.opts.length)err(`toeic-bank ${q?.id}: invalid answer index`);if(new Set(q.opts.map(x=>String(x).trim().toLowerCase())).size!==q.opts.length)err(`toeic-bank ${q?.id}: duplicate options`)}ok();
  // Explicit individual feedback is now mandatory for every general-bank question.
  let checkedFeedback=0;for(const q of Q){
    if(q.opts.length!==4||!q.why?.trim()||Object.keys(q.dx||{}).length!==3||q.dx?.[q.a])err('toeic-bank feedback contract: '+q.id);
    for(let i=0;i<4;i++)if(i!==q.a){const detail=q.dx?.[i];if(!detail||typeof detail.note!=='string'||!detail.note.trim()||!['son','repete','fauxami','temps','forme','prepo','type','sens'].includes(detail.t))err('toeic-bank missing individual feedback '+q.id+'/'+i);else checkedFeedback++;}
  }
  if(checkedFeedback!==738)err('expected 738 explicit distractor explanations, found '+checkedFeedback);else ok();
  const legacyIds=["A01-001","A01-003","A03-001","A05-002","B01-001","B05-001","C01-001","C02-001","D03-001","D05-001","D06-001","E04-001","E08-001","E09-001","E10-001","E10-002","E11-001","E11-002","E12-001","E12-002","E13-001","E13-002","E14-001","E14-002","E15-001","E15-002","E16-001","E16-002","E17-001","E17-002","E18-001","E18-002","E18-003","E18-004","E19-001","E19-002","E19-003","E19-004","E20-001","E20-002","E20-003","E20-004","F04-001","F05-001","F06-001","F07-001","F08-001","F09-001","F10-001","F11-001","F12-001","F13-001","F14-001","F15-001","F16-001","F17-001","F18-001","F19-001","F20-001","F21-001","F22-001","F23-001","F24-001","F25-001","F26-001","F27-001","F28-001","F29-001","F30-001","F31-001","F32-001","F33-001","G06-001","G10-001","G11-001","G12-001","G13-001","G14-001","G15-001","G16-001","G17-001","G18-001","G19-001","G20-001","G21-001","G22-001","G23-001","G24-001","G25-001","G26-001","G27-001","G28-001","G29-001","G30-001","G31-001","G32-001","G33-001","G34-001","G35-001","G36-001","G37-001","G38-001","H01-001","H02-001","I08-001","J03-002","C07-001","L08-001","C04-001","B02-001","C03-001","C05-001","C06-001","C08-001","C09-001","P01-001","P02-001","A06-001","D10-001","D11-001","V01-001","V02-001","D12-001","A07-001","A08-001","A09-001","A10-001","C10-001","C11-001","C12-001","P03-001","D13-001","D14-001","D15-001","D16-001","D17-001","D18-001","D19-001","D20-001","D21-001","D22-001","D23-001","D24-001","D25-001","D26-001","D27-001","D28-001","D29-001","D30-001","D31-001","D32-001","D33-001","D34-001","D35-001","D36-001","D37-001","D38-001","D39-001","D40-001","A11-001","A12-001","V03-001","X01-001","X01-002","X02-001","X02-002","X02-003","X03-001","X03-002","X03-003","X04-001","X04-002","X04-003","X05-001","X05-002","X05-003","X05-004","X05-005","X06-001","X06-002","X06-003","X06-004","X06-005","X06-006","X06-007","X06-008","X07-001","X07-002","X07-003","X07-004","X07-005","X07-006","X07-007","X07-008","X07-009","X07-010","X07-011","X07-012","X08-001","X08-002","X08-003","X08-004","X08-005","X08-006","X08-007","X08-008","X08-009","X08-010","X08-011","X08-012","X09-001","X09-002","X09-003","X09-004","X09-005","X09-006","X09-007","X09-008","X09-009","X09-010","X09-011","X09-012"];
  if(JSON.stringify(Q.slice(0,222).map(q=>q.id))!==JSON.stringify(legacyIds))err('General bank: original 222 stable IDs/order changed');else ok();
  const added=Q.filter(q=>/^P5N-/.test(q.id)),addedCounts=[0,0,0,0];added.forEach(q=>addedCounts[q.a]++);
  if(added.length!==24||addedCounts.some(n=>n!==6)||Array.from({length:24},(_,i)=>'P5N-'+String(i+1).padStart(3,'0')).some(id=>!added.some(q=>q.id===id)))err('Part 5: new question IDs or A/B/C/D balance invalid');else ok();
  const practiceHome=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),practiceCode=practiceHome.match(/const PRAC_SETS=\[[\s\S]*?function renderPracMenu\(\)\{/);
  if(!practiceHome.includes('toeic-bank.js?v=20261221-48')||!practiceHome.includes('ht-kit.js?v=20261222-53'))err('Part 5: versioned script URLs missing');else ok();
  if(!practiceCode)err('Part 5: targeted practice menu missing');else{const practiceBox={QUESTIONS:Q};vm.createContext(practiceBox);const pc=vm.runInContext(practiceCode[0].replace('function renderPracMenu(){','')+';({sets:PRAC_SETS,pool:practicePool})',practiceBox);const newSet=pc.sets.find(s=>s.id==='p5-v38');if(!newSet||pc.pool(newSet).length!==24||pc.pool(newSet).some(q=>!q.id.startsWith('P5N-'))||pc.pool(pc.sets.find(s=>s.id==='mix')).length!==246)err('Part 5: targeted and mixed practice pools inconsistent');else ok();}
  const counts=[0,0,0,0];Q.forEach(q=>{if(q.opts?.length===4&&q.a>=0&&q.a<4)counts[q.a]++});const mx=Math.max(...counts),mn=Math.min(...counts);if(mx-mn>Q.length*.18)warn(`toeic-bank source answer positions are biased ${counts.join('/')}; source bank must stay balanced.`);
  vm.runInContext(fs.readFileSync(path.join(ROOT,'toeic-bank-fixes.js'),'utf8'),sandbox,{filename:'toeic-bank-fixes.js'});B=sandbox.window.TOEIC_BANK;Q=B.QUESTIONS;V=B.VOCAB;const stemSeen=new Set();for(const q of Q){const k=String(q.stem).trim().toLowerCase().replace(/\s+/g,' ')+'|'+String(q.opts[q.a]).trim().toLowerCase();if(stemSeen.has(k))err(`toeic-bank post-fix: exact duplicate remains: ${q.id}`);stemSeen.add(k)}if(JSON.stringify(Q).includes('asster'))err('toeic-bank post-fix: typo asster remains');
  const qBy=id=>Q.find(q=>q.id===id);
  const expect=(id,test,msg)=>{const q=qBy(id);if(!q||!test(q))err(`toeic-bank linguistic audit ${id}: ${msg}`)};
  expect('C02-001',q=>q.opts[q.a]==='be completed'&&/by every applicant/i.test(q.stem),'must be completed item needs an explicit passive context');
  expect('E10-001',q=>q.opts[q.a]==='make'&&!q.opts.includes('take'),'British-English ambiguity returned: take a decision is valid');
  expect('E10-002',q=>q.opts[q.a]==='take'&&!q.opts.includes('hold'),'take/hold responsibility ambiguity remains');
  expect('E11-001',q=>q.opts[q.a]==='meet'&&!q.opts.includes('reach'),'meet/reach deadline ambiguity remains');
  expect('E11-002',q=>q.opts[q.a]==='reached'&&!q.opts.includes('made'),'reach/make an agreement ambiguity remains');
  expect('E12-001',q=>q.opts[q.a]==='place'&&!q.opts.includes('make'),'place an order item needs one defensible answer');
  expect('E12-002',q=>q.opts[q.a]==='raise','raise awareness collocation missing');
  expect('E13-001',q=>q.opts[q.a]==='conduct'&&!q.opts.includes('do'),'do/conduct a survey ambiguity remains');
  expect('E14-002',q=>q.opts[q.a]==='handle'&&!q.opts.includes('take'),'handle/take complaints ambiguity remains');
  expect('E15-001',q=>q.opts[q.a]==='attend'&&!q.opts.includes('join'),'join/attend a conference ambiguity remains');
  expect('E16-001',q=>q.opts[q.a]==='sign'&&!q.opts.includes('write'),'sign/write a contract ambiguity remains');
  expect('E16-002',q=>q.opts[q.a]==='fill'&&!q.opts.includes('occupy'),'fill/occupy a position ambiguity remains');
  expect('E18-004',q=>q.opts[q.a]==='tight','tight schedule collocation missing');
  expect('E20-002',q=>q.opts[q.a]==='raise'&&!q.opts.includes('gain'),'raise/gain funds ambiguity remains');
  expect('F25-001',q=>q.opts[q.a]==='come up with'&&/from scratch/i.test(q.stem),'come up with item needs creation context');
  expect('F29-001',q=>q.opts[q.a]==='sign up for'&&/reserve a place/i.test(q.stem),'sign up for item needs enrolment context');
  expect('E20-001',q=>q.opts[q.a]==='take'&&!q.opts.includes('do')&&!q.opts.includes('write'),'minutes item must have one defensible answer');
  expect('F08-001',q=>q.opts[q.a]==='fill in','British-preferred fill in a form missing');
  expect('G06-001',q=>/consignment/i.test(q.opts[q.a]),'shipment needs contextual consignment answer');
  expect('G16-001',q=>/meeting will resume/i.test(q.stem),'resume needs verb context');
  expect('G18-001',q=>/complimentary breakfast/i.test(q.stem),'complimentary needs free-of-charge context');
  expect('G19-001',q=>/prompt reply/i.test(q.stem),'prompt needs response-time context');
  expect('G23-001',q=>/brief meeting/i.test(q.stem)&&q.opts[q.a]==='short','brief needs adjective context');
  expect('G26-001',q=>q.opts[q.a]==='unfilled','vacant position must map to an unfilled position');
  expect('G33-001',q=>/new and original/i.test(q.opts[q.a]),'innovative paraphrase must be precise');
  expect('G36-001',q=>/light snacks/i.test(q.opts[q.a]),'refreshments paraphrase must not overstate a full meal');
  expect('C11-001',q=>/Last month/.test(q.stem)&&q.opts[q.a]==='would'&&!q.opts.includes('will'),'reported future needs an explicit past frame');
  expect('V03-001',q=>/compulsory/i.test(q.stem)&&q.opts[q.a]==='required'&&!q.opts.includes('requested'),'required/requested ambiguity needs mandatory context');
  expect('X03-001',q=>/10% discount/.test(q.stem)&&q.opts[q.a]==='will offer','first conditional needs a one-off future context');
  expect('X03-003',q=>/in order ____/.test(q.stem)&&q.opts[q.a]==='to confirm','purpose infinitive item needs an unambiguous in order to frame');
  expect('X05-001',q=>q.opts[q.a]==='hard'&&!q.opts.includes('harder'),'harder is a valid comparative adverb and must not be a distractor');
  expect('X05-005',q=>q.opts[q.a]==='is'&&/Neither option/.test(q.stem),'neither agreement item missing');
  expect('X07-003',q=>q.opts[q.a]==='into'&&/expand ____ the Asian market/i.test(q.stem),'grow/expand operations ambiguity remains');
  expect('X07-004',q=>q.opts[q.a]==='reduce'&&!q.opts.includes('drop'),'drop can be transitive and must not be a distractor');
  expect('X07-008',q=>q.opts[q.a]==='improve','customer satisfaction should use improve');
  expect('X07-010',q=>q.opts[q.a]==='signed'&&!q.opts.includes('made'),'sign/make a contract ambiguity remains');
  expect('X07-011',q=>q.opts[q.a]==='comply'&&/even if they disagree/i.test(q.stem),'comply/agree with regulations ambiguity remains');
  expect('X08-001',q=>q.opts[q.a]==='eligible','duplicate required-to item was not diversified');
  const vk=new Set();for(const v of V){const k=String(v.w||'').trim().toLowerCase();if(vk.has(k))err(`toeic-bank post-fix: duplicate vocab entry ${v.w}`);vk.add(k);if((v.col||[]).some(c=>/TOEIC\s*(EXERCISE|COLLOCATIONS|SUPER|Favorite|Trap|MASTER TABLE|EMAIL EXPRESSIONS)|Match the word|Phrasal VerbMeaning|⚠/i.test(String(c))))err(`toeic-bank post-fix: UI label leaked into collocations for ${v.w}`)}
  const byWord=w=>V.find(v=>String(v.w||'').trim().toLowerCase()===w.toLowerCase());
  const advanced=V.filter(v=>v.t==='Vocabulaire avancé');for(const v of advanced){if(!v.ipa)err(`toeic-bank vocabulary: advanced item missing IPA: ${v.w}`);if(!(v.col||[]).length)err(`toeic-bank vocabulary: advanced item missing collocations: ${v.w}`)}
  if(V.filter(v=>/CV \(UK\) \/ résumé \(US\)/.test(v.w||'')).length!==1)err('toeic-bank vocabulary: CV/résumé duplicates not canonicalised');
  if(V.filter(v=>/purchase order \(PO\)/i.test(v.w||'')).length!==1)err('toeic-bank vocabulary: purchase order duplicates not canonicalised');
  if(V.filter(v=>/enquiry \/ inquiry/i.test(v.w||'')).length!==1)err('toeic-bank vocabulary: enquiry/inquiry duplicates not canonicalised');
  let attendee=byWord('attendee');if(!attendee||attendee.ipa!=='/ə.tenˈdiː/')err('toeic-bank vocabulary: attendee UK IPA must be /ə.tenˈdiː/');
  let recently=byWord('recently');if(recently&&recently.ipa!=='/ˈriː.sənt.li/')err('toeic-bank vocabulary: recently UK IPA must be /ˈriː.sənt.li/');
  let up=byWord('upgrade');if(!up||!/verb \/ʌpˈɡreɪd\//.test(up.ipa||''))err('toeic-bank vocabulary: upgrade noun/verb stress not documented');
  let imp=byWord('import');if(!imp||!/verb \/ɪmˈpɔːt\//.test(imp.ipa||''))err('toeic-bank vocabulary: import noun/verb stress not documented');
  let comp=byWord('compliance');if(!comp||!/ensure compliance/i.test((comp.col||[]).join(' '))||!/compliance/i.test(comp.ex||''))err('toeic-bank vocabulary: compliance entry not linguistically aligned');
  let port=byWord('portfolio');if(!port||/open a bank account/i.test((port.col||[]).join(' '))||!/investment portfolio/i.test((port.col||[]).join(' ')))err('toeic-bank vocabulary: portfolio collocations contain leaked or missing content');
  if(Math.max(...counts)-Math.min(...counts)>1)err(`toeic-bank: source answer positions must be balanced, found ${counts.join('/')}`);
  ok();
}catch(e){err(`toeic-bank QA could not run: ${e.stack||e.message}`)}
// Source consolidation regressions.
{
  const home=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
  if(/300\s*\+\s*pct\s*\*\s*620/.test(home))err('Homepage: legacy /990 score formula returned'); else ok();
  if(/Score TOEIC estimé|score estimé qui progresse|estimer ton score/i.test(home))err('Homepage: stale estimated-score copy returned'); else ok();
  if(!/function estimateScore\(\)\{ return null; \}/.test(home))err('Homepage: compatibility score API is not safely disabled'); else ok();
  const positions=[0,0,0,0];try{const sb={window:{}};vm.createContext(sb);vm.runInContext(fs.readFileSync(path.join(ROOT,'toeic-bank.js'),'utf8'),sb);for(const q of sb.window.TOEIC_BANK.QUESTIONS||[])if(q.opts?.length===4&&Number.isInteger(q.a))positions[q.a]++;if(Math.max(...positions)-Math.min(...positions)>1)err('TOEIC bank: A/B/C/D distribution is not balanced');else ok();}catch(e){err('TOEIC bank: could not validate answer distribution')}
}
// Known high-risk regressions.
function text(name){const f=path.join(ROOT,name);return fs.existsSync(f)?fs.readFileSync(f,'utf8'):''}
// Runtime linguistic layer must mirror the standalone audited patch.
let kit=text('ht-kit.js');if(kit){if(!/sourceConsolidated:true/.test(kit)||!/questionsReviewed:246/.test(kit))err('ht-kit.js: v31 source-bank contract is missing');if(!/v53 — consolidated deployment bridge/.test(kit)||!/progress-core\.js/.test(kit)||!/HT\.RELEASE=62/.test(kit))err('ht-kit.js: v62 release contract is missing');else ok();if(!/ainsi que ce site ont été créés par Eglantine Lecomte, avec l'assistance de ChatGPT/.test(kit))err('ht-kit.js: requested footer credit is missing');else ok();if(!/ht_sw_reloaded_v62/.test(kit))err('ht-kit.js: service-worker reload marker is stale');else ok()}

// Games, diagnostic and shared-tool regression checks.
let kingdom=text('successful-toeic-kingdom.html');if(kingdom){if(/parseInt\s*\([^\n]{0,120}replace\(\/\[\^0-9\]/.test(kingdom))err('Successful Kingdom: old money parser returned');if(!/August/.test(kingdom)||!/December/.test(kingdom))err('Successful Kingdom: month list incomplete');if(!/serviceWorker\.register/.test(kingdom))err('Successful Kingdom: no service worker registration');else ok()}
let modal=text('modal-galaxy-explorer.html');if(modal){const qids=[...modal.matchAll(/"id"\s*:\s*"(?:ability|obligation|prohibition|advice|permission|possibility|deduction|pastmodals)-\d+"/g)];if(qids.length!==112)err(`Modal Galaxy: expected 112 bank questions, found ${qids.length}`);if(!/modalGalaxyExplorer_v2/.test(modal))err('Modal Galaxy: v2 storage missing');if(!/serviceWorker\.register/.test(modal))err('Modal Galaxy: no service worker registration');else ok()}
let diag=text('diagnostic-toeic.html'),diagBank=text('diagnostic-bank.js');
if(diag&&diagBank){
  try{
    const sb={window:{}};vm.createContext(sb);vm.runInContext(diagBank,sb,{filename:'diagnostic-bank.js'});
    const D=sb.window.HTDiagnosticBank,sets=D?.sets||{},blocks=D?.blocks||{};
    if(D?.version!==4)err('Diagnostic: bank version 4 missing');
    const allIds=new Set(),audioRefs=new Set();
    for(const v of ['A','B','C']){
      const Q=sets[v]||[];
      if(Q.length!==24)err(`Diagnostic ${v}: expected 24 questions, found ${Q.length}`);
      const L=Q.filter(q=>q.section==='Listening'),R=Q.filter(q=>q.section==='Reading');
      if(L.length!==12||R.length!==12)err(`Diagnostic ${v}: expected 12 Listening + 12 Reading, found ${L.length} + ${R.length}`);
      for(let p=1;p<=7;p++)if(!Q.some(q=>q.part===p))err(`Diagnostic ${v}: Part ${p} missing`);
      for(const p of [5,6,7])if(Q.filter(q=>q.part===p).length!==4)err(`Diagnostic ${v}: Part ${p} must contain exactly 4 questions`);
      for(const q of Q){
        if(!q.id||allIds.has(q.id))err(`Diagnostic: missing/duplicate id ${q.id}`);allIds.add(q.id);
        if(!Array.isArray(q.options)||q.options.length<2||!Number.isInteger(q.correct)||q.correct<0||q.correct>=q.options.length)err(`Diagnostic ${q.id}: invalid options/correct answer`);
        if(q.section==='Listening'){const src=q.audio||(q.block&&blocks[q.block]?.audio);if(!src)err(`Diagnostic ${q.id}: fixed audio path missing`);else audioRefs.add(src)}
      }
    }
    if(audioRefs.size!==24)err(`Diagnostic: expected 24 unique fixed listening files, found ${audioRefs.size}`);
    for(const src of audioRefs){const p=path.join(ROOT,src);if(!fs.existsSync(p)||fs.statSync(p).size<10000)err(`Diagnostic: missing/empty audio file ${src}`)}
    const checkAudio=path.join(ROOT,'audio/diagnostic-audio-check.mp3');if(!fs.existsSync(checkAudio)||fs.statSync(checkAudio).size<10000)err('Diagnostic: audio check MP3 missing/empty');
    if(!diag.includes('diagnostic-bank.js')||!diag.includes('VERSION=4')||!diag.includes('function chooseVariant()')||!diag.includes('VARIANT_IDS.filter(v=>v!==last)'))err('Diagnostic: v4 variant rotation contract missing');
    if(diag.includes('speechSynthesis')||diag.includes('SpeechSynthesisUtterance'))err('Diagnostic: browser-dependent speech synthesis returned');
    if(!diag.includes('function historyHtml()')||!diag.includes('function recommendation('))err('Diagnostic: history/recommendation layer missing');
    if(/\/\s*990/.test(diag)&&/estimated|estimé/i.test(diag))err('Diagnostic: a homemade /990 estimate returned');
    if(!diag.includes('function autoOpen()')||!diag.includes('validState(db.attempt)')||!diag.includes('render()'))err('Diagnostic: refresh does not automatically resume an in-progress attempt');
    ok();
  }catch(e){err(`Diagnostic v4 QA could not run: ${e.stack||e.message}`)}
}
const gameRules=[
 ['corporate-mysteries.html',/CORP_MYSTERIES_V2/,/serviceWorker\.register/,/preload=["']auto["']/i],
 ['survival-island-listening.html',/HT_SURVIVAL_ISLAND_V1/,/serviceWorker\.register/,/preload=["']auto["']/i],
 ['zombie-prepositions-survival.html',/zombieGrammarSurvival_v2/,/serviceWorker\.register/,/preload=["']auto["']/i],
 ['escape-game-toeic.html',/toeicEscapeGame_v2/,/serviceWorker\.register/,/preload=["']auto["']/i],
 ['detective-game.html',/detectiveAcademy_v2/,/serviceWorker\.register/,/preload=["']auto["']/i],
 ['grammar-time-machine.html',/grammarTimeMachine_v2/,/serviceWorker\.register/,/preload=["']auto["']/i],
 ['phrasal-verb-city.html',/phrasalVerbCity_v2/,/serviceWorker\.register/,/preload=["']auto["']/i]
];
for(const [name,stateRe,swRe,preloadRe] of gameRules){const c=text(name);if(!c){err(`${name}: missing`);continue}if(!stateRe.test(c))err(`${name}: expected audited state schema missing`);if(!swRe.test(c))err(`${name}: service worker registration missing`);if(preloadRe.test(c))err(`${name}: preload=auto returned`);else ok()}
let sentence=text('constructeur-de-phrases.html');if(sentence){if(!/toeicSentenceBuilder_v1/.test(sentence)||!/best/.test(sentence)||!/solved/.test(sentence))err('Sentence Builder: v1 best/solved state contract missing');else ok();if(!/validated=false/.test(sentence)||!/if\(validated\)return/.test(sentence)||!/validated=true/.test(sentence))err('Sentence Builder: anti-farming guard missing; one solved phrase could be counted repeatedly');else ok();if(/\$=id=>document\.getElementById\(id\)/.test(sentence)&&/\$\('#/.test(sentence))err('Sentence Builder: broken selector helper uses getElementById with #-prefixed selectors');else ok()}
let pron=text('prononciation-ecoute.html');if(pron){
  if(pron.includes('setTimeout(()=>say'))err('Pronunciation: autoplay returned');
  if(!pron.includes('train-EE')||!pron.includes('trainee /treɪˈniː/')||pron.includes('Where is the main stress in employee?')||!pron.includes('employee peut notamment être accentué sur PLOY ou EE'))err('Pronunciation: unambiguous trainee stress and employee variants regression');else ok();
  if(pron.includes('Please record the record.')||pron.includes('I will present the present.')||pron.includes('We expect sales to increase after the increase.'))err('Pronunciation: ambiguous noun/verb stress item returned');
  if(!pron.includes('speakItem(current')||!pron.includes('speakerVoice=new Map'))err('Pronunciation: mini-dialogue speaker separation missing');
  if(!pron.includes('Which stress pattern do you hear in record')||!pron.includes('RE-cord (noun)')||!pron.includes('re-CORD (verb)'))err('Pronunciation: stress prompts are not explicit enough');
  if(!pron.includes('weak:[')||!pron.includes('Weak forms & connected speech')||!pron.includes('scoreBoard')||!pron.includes('three fifty'))err('Pronunciation: weak-forms/number-trap/category-score expansion missing');else ok()
}
let backup=text('sauvegarde-progression.html');if(backup){if(!/VERSION=4/.test(backup)||!/HTProgress\.keys/.test(backup))err('Backup: P4 whitelist/version contract missing');if(!backup.includes('#reloadBtn[hidden]{display:none!important}'))err('Backup: reload button hidden until valid restore');if(/for\s*\([^)]*localStorage\.length/.test(backup))err('Backup: whole-origin localStorage export returned');else ok()}
let sys=text('system-check.html');if(sys){if(!/Quality check v62/.test(sys)||!/homemade-toeic-v62/.test(sys)||!/remediation-core\.js/.test(sys)||!/Progression unifiée/.test(sys)||!/TOEIC_Pilot_Part4_Library_Message\.mp3/.test(sys)||!/toeic-part1-professional-kitchen\.webp/.test(sys))err('System Check: V60 remediation, V55 image or V54 pilot-audio checks missing');if(!/__htcheck/.test(sys)||!/freshSeq/.test(sys))err('System Check: cache-busting deployment verification missing');if(/Aucune voix anglaise trouvée/.test(sys))err('System Check: speech synthesis false-negative wording returned');else ok()}

// v30.9 live-dashboard coherence regressions.
{
  const kit309=text('ht-kit.js');
  if(kit309){
    if(!/v30\.9 — dashboard \/ unified-progress coherence hotfix/.test(kit309)) err('Dashboard: v30.9 coherence layer missing'); else ok();
    if(!/last!=="diagnostic"\|\|!btn/.test(kit309)||!/validAttempt\(a\)/.test(kit309)||!/setLast\(""\)/.test(kit309)) err('Dashboard: stale Diagnostic resume guard missing'); else ok();
    if(!/Progression unifiée/.test(kit309)||!/Sentence Builder/.test(kit309)||!/Pronunciation & Listening/.test(kit309)) err('Dashboard: unified Progress Core coverage is incomplete'); else ok();
    if(!/XP d’entraînement/.test(kit309)||!/gamifiée/.test(kit309)) err('Dashboard: XP scope is not explained clearly'); else ok();
  }
}


// v30.10 autonomous-games hardening regressions.
{
  const corp=text('corporate-mysteries.html');
  if(corp){
    if(/\.png\.png["']/i.test(corp)) err('Corporate Mysteries: doubled image extension returned'); else ok();
    if(!/const settings=\{\.\.\.state\.settings\}/.test(corp)||!/state\.settings=\{\.\.\.state\.settings,\.\.\.settings\}/.test(corp)) err('Corporate Mysteries: reset no longer preserves music/volume/contrast preferences'); else ok();
  }
  const grammar=text('grammar-time-machine.html');
  if(grammar){
    if(/audio\.pause\(\);S\.music=false;save\(\);reflectMusic\(\)/.test(grammar)) err('Grammar Time Machine: reset still forces the saved music preference off'); else ok();
    if(!/Music and volume preferences were kept/.test(grammar)) err('Grammar Time Machine: preference-preserving reset marker missing'); else ok();
  }
  const kingdom=text('successful-toeic-kingdom.html');
  if(kingdom){
    if(!/const music=state\.settings\.music/.test(kingdom)||!/state\.settings\.music=music/.test(kingdom)) err('Successful TOEIC Kingdom: reset no longer preserves music preference'); else ok();
  }
  const island=text('survival-island-listening.html');
  if(island){
    if(/The order total comes to sixteen fifty\./.test(island)) err('Survival Island: ambiguous bare “sixteen fifty” amount returned'); else ok();
    if(!/sixteen dollars and fifty cents/.test(island)) err('Survival Island: explicit $16.50 listening wording missing'); else ok();
    if(!/const settings=\{\.\.\.state\.settings\}/.test(island)||!/state\.settings=\{\.\.\.state\.settings,\.\.\.settings\}/.test(island)) err('Survival Island: reset no longer preserves music/accent preferences'); else ok();
  }
  const zombie=text('zombie-prepositions-survival.html');
  if(zombie){
    if(/She hurried ___ the lobby to catch the lift\./.test(zombie)||/The manager walked ___ the office and closed the door\./.test(zombie)) err('Zombie Survival: ambiguous movement prompt returned'); else ok();
    if(!/x\.mode==="zone"\?Q_PER_ZONE:Q_PER_ZONE\*ZONE_KEYS\.length/.test(zombie)) err('Zombie Survival: game-over denominator is not mode-aware'); else ok();
  }
}



// v30.11 remaining-content + dashboard-visual regressions.
{
  const phrasal=text('phrasal-verb-city.html');
  if(phrasal){
    if(/Her family came to ___ her at the airport\.|I['’]ll ___ you at the arrivals gate|Can you ___ me at the departures terminal/.test(phrasal)) err('Phrasal Verb City: separable phrasal verb still places a pronoun after the particle'); else ok();
    if(!/see her off, not \*see off her\*/.test(phrasal)||!/pick them up, not \*pick up them\*/.test(phrasal)||!/drop me off, not \*drop off me\*/.test(phrasal)) err('Phrasal Verb City: pronoun word-order guidance missing'); else ok();
  }
  const kit311=text('ht-kit.js');
  if(kit311){
    if(!/v30\.11 — remaining-content \+ dashboard-visual QA hotfix/.test(kit311)) err('Dashboard: v30.11 visual QA layer marker missing'); else ok();
    if(!/role=\"progressbar\" aria-label=\"Part '\+p\+' accuracy\"/.test(kit311)||!/aria-valuenow=\"'\+pp\+'\"/.test(kit311)||!/display:block;height:100%;width:'\+pp\+'%/.test(kit311)) err('Dashboard: Part skill bars are not visibly/semantically hardened'); else ok();
    if(!/answeredLabel\.textContent=\"questions gamifiées\"/.test(kit311)) err('Dashboard: homepage question counter scope is still ambiguous'); else ok();
  }
}

// v48 Part 7 Reading Lab.
{
  const page=text('part7-reading.html'),bankText=text('part7-bank.js'),home=text('index.html'),sw=text('sw.js'),pc=text('progress-core.js');
  if(!page||!bankText)err('Part 7: page or bank missing');
  else{
    try{
      const sb={window:{}};vm.createContext(sb);vm.runInContext(bankText,sb,{filename:'part7-bank.js'});
      const B=sb.window.HTPart7Bank,packs=B?.packs||[],ids=new Set(),qids=new Set(),levels={single:0,double:0,triple:0};
      if(B?.version!==1)err('Part 7: bank version 1 missing');
      if(packs.length!==19)err(`Part 7: expected 19 packs, found ${packs.length}`);
      let totalQ=0;
      for(const p of packs){
        levels[p.level]=(levels[p.level]||0)+1;
        if(!p.id||ids.has(p.id))err(`Part 7: missing/duplicate pack id ${p.id}`);ids.add(p.id);
        if(!Array.isArray(p.docs)||p.docs.length!==(p.level==='single'?1:p.level==='double'?2:3))err(`Part 7 ${p.id}: document count does not match level`);
        if(!Array.isArray(p.questions)||p.questions.length!==4)err(`Part 7 ${p.id}: expected 4 questions`);
        if(new Set((p.questions||[]).map(q=>q.a)).size!==4)err(`Part 7 ${p.id}: A/B/C/D balance broken`);
        (p.questions||[]).forEach((q,qi)=>{totalQ++;if(!q.id||qids.has(q.id))err(`Part 7: missing/duplicate question id ${q.id}`);qids.add(q.id);if(!Array.isArray(q.opts)||q.opts.length!==4||new Set(q.opts).size!==4||!Number.isInteger(q.a)||q.a<0||q.a>3)err(`Part 7 ${q.id}: invalid answer/options`);if(!q.why?.trim()||!q.dx||Object.keys(q.dx).length!==3||Object.hasOwn(q.dx,q.a)||[0,1,2,3].some(i=>i!==q.a&&!q.dx[i]?.trim()))err(`Part 7 ${q.id}: distractor feedback incomplete`)});
      }
      if(totalQ!==76)err(`Part 7: expected 76 questions, found ${totalQ}`);
      if(levels.single!==8||levels.double!==5||levels.triple!==6)err(`Part 7: level distribution must be 8/5/6, found ${levels.single}/${levels.double}/${levels.triple}`);
      for(const id of ['S1','S2','S3','S4','S5','S6','S7','S8','D1','D2','D3','D4','D5','T1','T2','T3','T4','T5','T6']){if(!ids.has(id)||[1,2,3,4].some(n=>!qids.has(`${id}Q${n}`)))err(`Part 7: stable pack or question ID missing: ${id}`)}
      if(!/19 dossiers originaux, 76 questions/.test(home)||!/19 dossiers<\/span>/.test(page)||!/76 questions<\/span>/.test(page)||!/aria-valuemax="19"/.test(page))err('Part 7: home/page counters stale');else ok();
      if(!/toeicPart7Lab_v1/.test(page)||!/choose\(level\)/.test(page)||!/lastByLevel/.test(page)||!/why-others/.test(page)||!/serviceWorker\.register/.test(page))err('Part 7: session/resume/feedback/service-worker contract incomplete');
      for(const p of packs.filter(p=>/^S[5-8]$/.test(p.id))){const skills=p.questions.map(q=>q.skill);if(!['reference','vocab','insertion'].every(k=>skills.includes(k))||JSON.stringify(p.docs[0].html.match(/\[[1-4]\]/g))!=='["[1]","[2]","[3]","[4]"]')err('Part 7 targeted new single skills or insertion marks missing '+p.id);}

      // Isolated browser-like state test: legacy in-flight session and all four new single passages.
      const source=[...page.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].find(m=>m[2].includes('const BANK=window.HTPart7Bank'))?.[2];
      if(!source)throw Error('Part 7 runner not found');
      const elements=new Map(),storage=new Map(),key='toeicPart7Lab_v1';
      class El{
        constructor(){this.children=[];this.style={};this.dataset={};this.attrs={};this.className='';this.textContent='';this.disabled=false;this.classList={toggle(){},contains(){return false}}}
        set innerHTML(v){this.html=v;this.children=[]}get innerHTML(){return this.html||''}
        appendChild(x){this.children.push(x)}append(...xs){this.children.push(...xs)}setAttribute(k,v){this.attrs[k]=v}focus(){}click(){if(!this.disabled)this.onclick?.()}
      }
      const el=s=>{if(!elements.has(s))elements.set(s,new El());return elements.get(s)};
      const modes=['mixed','single','double','triple'].map(mode=>{const b=new El();b.dataset.mode=mode;return b});
      const doc={querySelector:el,querySelectorAll:s=>s==='[data-mode]'?modes:s==='.opt'?el('#opts').children:[],createElement:()=>new El(),addEventListener(){}};
      const oldCompleted=Object.fromEntries(packs.slice(0,15).map(p=>[p.id,true])),oldPack=packs[0],q0=oldPack.questions[0];
      const saved={version:1,completed:oldCompleted,lastByLevel:{single:oldPack.id},stats:{[q0.skill]:{ok:1,n:1}},history:[],errors:{S1Q2:2},session:{mode:'single',startedAt:1,elapsed:1000,packIndex:0,qIndex:0,packs:[oldPack],answers:[{pack:oldPack.id,id:q0.id,skill:q0.skill,selected:q0.a,correct:q0.a,ok:true}],answeredCurrent:true,selected:q0.a}};
      storage.set(key,JSON.stringify(saved));
      const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v))};
      const runnerWindow={HTPart7Bank:B,scrollTo(){},addEventListener(){}};
      const context=vm.createContext({window:runnerWindow,document:doc,localStorage});
      for(const file of ['profile-core.js','remediation-core.js'])vm.runInContext(text(file),context,{filename:file});
      const api=new Function('window','document','localStorage','matchMedia','setInterval','clearInterval','navigator','confirm',source+';return {state:()=>state,select,next,start,current,makeSession} ')(runnerWindow,doc,localStorage,()=>({matches:true}),()=>1,()=>{},{},()=>true);
      if(el('#packProgress').textContent!=='15 / 19'||el('#resumeBtn').disabled)throw Error('old Part 7 progress or resume lost');
      el('#resumeBtn').click();if(el('#counter').textContent!=='Question 1 / 4'||!el('#opts').children.every(x=>x.disabled))throw Error('legacy exact resume failed');
      api.select(q0.a);if(api.state().session.answers.length!==1)throw Error('duplicate legacy credit');
      api.next();
      for(let i=1;i<4;i++){api.select(api.current().q.a);api.next()}
      if(api.state().history.at(-1).ok!==4||api.state().session!==null||Object.keys(api.state().completed).length!==15)throw Error('legacy session result incorrect');
      const opened=new Set();
      for(let i=0;i<4;i++){
        api.start('single');const pack=api.current().p;if(!/^S[5-8]$/.test(pack.id)||opened.has(pack.id))throw Error('new single passage not prioritised');
        opened.add(pack.id);
        if(new Set(pack.questions.map(q=>q.a)).size!==4)throw Error('runtime answer balance');
        for(let j=0;j<4;j++){api.select(api.current().q.a);if(!el('#feedback').innerHTML.includes('Les autres distracteurs'))throw Error('missing feedback');api.next()}
      }
      el('#menuBtn').click();
      if(opened.size!==4||el('#packProgress').textContent!=='19 / 19'||api.state().history.length!==5||api.state().history.some(r=>r.ok!==4))throw Error('new single completion failed');
      const mixed=api.makeSession('mixed');if(mixed.packs.map(x=>x.level).join(',')!=='single,double,triple'||mixed.packs.reduce((n,p)=>n+p.questions.length,0)!==12)throw Error('mixed session changed');
      ok();
      if(!/part7-reading\.html/.test(home))err('Part 7: homepage card missing');
      if(!/part7-reading\.html/.test(sw)||!sw.includes('part7-bank.js?v=20261221-48')||!page.includes('part7-bank.js?v=20261221-48')||!page.includes('progress-core.js?v=20261221-48'))err('Part 7: service worker cache coverage missing');
      if(!/toeicPart7Lab_v1/.test(pc)||!/Part 7 Reading Lab/.test(pc))err('Part 7: unified progress adapter missing');
      else ok();
    }catch(e){err(`Part 7 QA could not run: ${e.stack||e.message}`)}
  }
}

// v48 Part 6 Text Completion Lab.
{
  const page=text('part6-text.html'),bank=text('part6-bank.js'),runner=text('part6-lab.js'),home=text('index.html'),sw=text('sw.js'),pc=text('progress-core.js');
  try{
    const sb={window:{}};vm.createContext(sb);vm.runInContext(bank,sb);
    const B=sb.window.HTPart6Bank,packs=B?.packs||[],ids=new Set(),qids=new Set(),counts=[0,0,0,0],levels={core:0,standard:0,stretch:0};
    if(B?.version!==1||packs.length!==15)err('Part 6: expected 15 text packs');
    for(const p of packs){
      if(!p.id||ids.has(p.id))err('Part 6: duplicate/missing pack ID');ids.add(p.id);
      if(!p.title||!p.kind||!p.header||!p.body||JSON.stringify([...p.body.matchAll(/\[([1-4])\]/g)].map(m=>Number(m[1])))!=='[1,2,3,4]')err('Part 6: ordered blanks missing '+p.id);
      levels[p.level]=(levels[p.level]||0)+1;
      if(p.questions.length!==4||new Set(p.questions.map(q=>q.skill)).size!==4||!B.skills.every(k=>p.questions.some(q=>q.skill===k)))err('Part 6: four question types required '+p.id);
      for(const q of p.questions){
        if(!q.id||qids.has(q.id))err('Part 6: duplicate/missing question ID');qids.add(q.id);
        if(q.opts.length!==4||new Set(q.opts).size!==4||!Number.isInteger(q.a)||q.a<0||q.a>3||!q.why||[0,1,2,3].some(i=>i!==q.a&&!q.dx[i]))err('Part 6: invalid question or feedback '+q.id);
        counts[q.a]++;
      }
    }
    if(qids.size!==60||counts.some(n=>n!==15)||Object.values(levels).some(n=>n!==5))err('Part 6: 60 questions, balanced 15/15/15/15 and five packs per level required');
    if(!page.includes('part6-bank.js?v=20261221-48')||!page.includes('part6-lab.js?v=20270101-57')||!page.includes('progress-core.js?v=20261221-48')||!sw.includes('part6-bank.js?v=20261221-48')||!sw.includes('part6-lab.js?v=20270101-57')||!sw.includes('progress-core.js?v=20261221-48')||!runner.includes('validSession')||!runner.includes('s.answers.length!==s.index')||!runner.includes('localStorage')||!runner.includes('serviceWorker.register'))err('Part 6 runner: persistence/anti-double-credit/PWA contract missing');
    if(!home.includes('part6-text.html')||!text('diagnostic-toeic.html').includes('href:"part6-text.html"')||!kit.includes('href:"part6-text.html"'))err('Part 6: navigation/recommendation contract missing');
    if(!['part6-bank.js','part6-lab.js','part6-text.html'].every(f=>sw.includes(f))||!pc.includes('toeicPart6Lab_v1')||!text('sauvegarde-progression.html').includes('toeicPart6Lab_v1'))err('Part 6: offline/progress/backup contract missing');
    ok();
  }catch(e){err('Part 6 QA: '+e.message)}
}

const p6Test=spawnSync(process.execPath,[path.join(ROOT,'qa-part6.mjs')],{encoding:'utf8'});if(p6Test.status!==0)err('Part 6 state-flow test failed: '+p6Test.stderr);else ok();

// mobile navigation simplification.
{
  const home=text('index.html');
  if(!/MOBILE_CORE=\["home","diagnostic","practice","dashboard"\]/.test(home)||!/mobileMoreBtn/.test(home)||!/Toutes les rubriques/.test(home))err('Mobile navigation: More drawer missing');else ok();
}

// Lyon 1 library topic popovers — zero-regression guard.
{
  const lib=text('lyon1-library.js'), home=text('index.html'), swlib=text('sw.js');
  if(!lib) err('Lyon 1 library: lyon1-library.js missing');
  else {
    if(!/isbn2ppn/.test(lib)||!/multiwhere/.test(lib)) err('Lyon 1 library: Sudoc holdings lookup missing'); else ok();
    if(!/Disponibilité \/ réservation dans Sherlock/.test(lib)||!/research\.ebsco\.com/.test(lib)) err('Lyon 1 library: Sherlock availability handoff missing'); else ok();
    if(!/BU Sciences Doua/.test(lib)||!/BU Lyon Sud/.test(lib)||!/BU Education Bourg-en-Bresse/.test(lib)) err('Lyon 1 library: multi-campus network list incomplete'); else ok();
    if(!/Grammar Rehab/.test(lib)||!/Streamglish/.test(lib)||!/Vocable/.test(lib)) err('Lyon 1 library: online language resources missing'); else ok();
  }
  if(!/lyon1-library\.js\?v=20261217-2/.test(home)) err('Lyon 1 library: index.html does not load the helper'); else ok();
  if(!/lyon1-library\.js/.test(swlib)) err('Lyon 1 library: service worker does not cache/refresh the helper'); else ok();
}

// Video-library catalog integrity and wiring.
{const vqa=spawnSync(process.execPath,[path.join(ROOT,'qa-videos.mjs')],{encoding:'utf8'});if(vqa.status!==0)err('Video library: '+(vqa.stderr||vqa.stdout).trim());else ok()}
// Listening Parts 1–4: stable source order, visual questions, deployment and progress contract.
{
 const home=text('index.html'),pc=text('progress-core.js'),backup=text('sauvegarde-progression.html');
 try{
  const banks=[...home.matchAll(/const bank=(\{"lessons":.*?\});\n  const byId/g)].map(m=>JSON.parse(m[1]));
  if(banks.length!==2)throw Error('expected two listening banks');
  const counts=[...banks[0].parts.map(p=>p.length),...banks[1].parts.map(p=>p.reduce((n,x)=>n+x.questions.length,0))];
  if(JSON.stringify(counts)!=='[8,27,30,30]')throw Error('wrong counts '+counts);
  const newPart2=banks[0].parts[1].slice(12),p2Balance=[0,0,0];
  if(newPart2.length!==15||newPart2.some(q=>q[1].length!==3||new Set(q[1]).size!==3||q[2]<0||q[2]>2||!Number.isInteger(q[2])||q[3].length!==3||q[3].some(x=>!x)))throw Error('new Part 2 questions or feedback incomplete');
  newPart2.forEach(q=>p2Balance[q[2]]++);if(p2Balance.some(n=>n!==5))throw Error('new Part 2 answer imbalance');
  if(new Set(banks[0].parts[1].map(q=>q[0])).size!==27)throw Error('Part 2 duplicate prompt');
  ok();

  // Run all Part 1–2 response paths in a fake DOM and verify independent stable offsets.
  const runner12=home.match(/\/\/ Listening Parts 1–2: independent practice session[\s\S]*?\n\}\)\(\);/)?.[0];
  if(!runner12)throw Error('Part 1–2 runner not found');
  {
    const els=new Map(),records=[];
    class N{
      constructor(tag){this.tag=tag;this.children=[];this.style={};this.textContent='';this.disabled=false;}
      appendChild(n){this.children.push(n);return n}replaceChildren(){this.children=[]}setAttribute(){}focus(){}addEventListener(k,fn){if(k==='click')this.click=()=>{if(!this.disabled)fn({currentTarget:this})}}
    }
    const get=id=>{if(!els.has(id))els.set(id,new N('div'));return els.get(id)};
    const doc={getElementById:get,createElement:t=>new N(t)};
    new Function('document','Speech','ListeningProgress','FULLMOCK',runner12)(doc,{ok:false},{record:(part,entries)=>records.push({part,entries})},{listening:Array.from({length:6},()=>({image:'test'}))});
    const body=get('p12body');
    function exercise12(part,offset,btn,n){
      get(btn).click();
      for(let step=0;step<n;step++){
        const question=banks[0].parts[part-1][offset+step],options=body.children.filter(x=>x.tag==='div').flatMap(x=>x.children.filter(b=>b.tag==='button'));
        if(options.length!==question[1].length)throw Error('Part 1–2 option count');
        const b=options[question[2]];b.click();b.click();
        const rec=records.at(-1);if(rec.part!==part||rec.entries.length!==1||rec.entries[0].index!==step+offset||!rec.entries[0].ok)throw Error('Part 1–2 stable response offset');
        if(!body.children.some(x=>x.textContent==='Bonne réponse !')||body.children.filter(x=>/^[✓✗]/.test(x.textContent)).length!==question[1].length)throw Error('Part 1–2 feedback');
        const next=body.children.find(x=>x.textContent===(step===n-1?'Voir le résultat':'Question suivante'));if(!next)throw Error('session length incorrect');next.click();
      }
      if(!body.children.some(x=>x.textContent==='Résultat : '+n+' / '+n))throw Error('Part 1–2 score mismatch');
    }
    exercise12(1,0,'p12start1',8);exercise12(2,0,'p12start2',12);exercise12(2,12,'p12extra2',15);
    if(records.length!==35)throw Error('duplicate or missed Part 1–2 credit');
    ok();
  }
  const visual=banks[1].parts.flat().filter(p=>p.graphic);if(visual.length!==4||visual.some(p=>!p.questions.some(q=>/Look at/.test(q[0]))||p.questions.some(q=>q[1].length!==4||q[3].length!==4)))throw Error('visual pack or feedback contract');
  const balance=[0,0,0,0];visual.forEach(p=>p.questions.forEach(q=>balance[q[2]]++));if(balance.some(n=>n!==3))throw Error('visual answer imbalance');
  const additions=banks[1].parts.flatMap(p=>p.slice(6,8)),newBalance=[0,0,0,0];
  if(additions.length!==4||additions.some(p=>p.questions.length!==3||p.questions.some(q=>q[1].length!==4||new Set(q[1]).size!==4||q[3].length!==4||q[3].some(x=>!x)||!Number.isInteger(q[2])||q[2]<0||q[2]>3)))throw Error('review questions or feedback incomplete');
  for(const p of banks[1].parts){if(p.length!==10||p.slice(6,8).some(x=>!p.slice(0,6).some(y=>JSON.stringify(y.turns)===JSON.stringify(x.turns))))throw Error('review transcript differs from original');}
  additions.forEach(p=>p.questions.forEach(q=>newBalance[q[2]]++));if(newBalance.some(n=>n!==3))throw Error('review answers unbalanced');
  if(!['p34extra3','p34extra4','p34new3','p34new4','slice(6,8)','slice(8)','slice(0,6)','(step+(variant===2?8:variant===1?6:0))*3+i'].every(k=>home.includes(k)))throw Error('review session navigation or stable progress offset missing');
  ok();

  if(!home.includes('16 situations professionnelles, 60 questions'))throw Error('stale Listening description');
  const fresh=banks[1].parts.flatMap(p=>p.slice(8)),freshBalance=[0,0,0,0];
  if(fresh.length!==4||fresh.some(p=>p.questions.length!==3||p.questions.some(q=>q[1].length!==4||new Set(q[1]).size!==4||q[3].length!==4||q[3].some(x=>!x)||!Number.isInteger(q[2])||q[2]<0||q[2]>3)))throw Error('new original pack feedback contract');
  const originals=banks[1].parts.flatMap(p=>p.slice(0,6));
  if(new Set([...originals,...fresh].map(p=>JSON.stringify(p.turns))).size!==originals.length+fresh.length)throw Error('duplicate original transcript');
  fresh.forEach(p=>p.questions.forEach(q=>freshBalance[q[2]]++));if(freshBalance.some(n=>n!==3))throw Error('new original answers unbalanced');
  ok();
  // Exercise the real listening runner with an isolated DOM harness; no student storage is touched.
  const runnerCode=home.match(/\/\/ Listening Parts 3–4: independent session[\s\S]*?\n\}\)\(\);/)?.[0];
  if(!runnerCode)throw Error('listening runner not found');
  const elements=new Map(),records=[];
  class Node {
    constructor(tag){this.tag=tag;this.children=[];this.style={};this.classList={toggle(){},remove(){}};this.disabled=false;this.textContent='';}
    appendChild(n){this.children.push(n);return n} replaceChildren(){this.children=[]} setAttribute(){} focus(){} querySelectorAll(){return[]} addEventListener(k,fn){if(k==='click')this.click=()=>{if(!this.disabled)fn({currentTarget:this})}}
  }
  const get=id=>{if(!elements.has(id))elements.set(id,new Node('div'));return elements.get(id)};
  const document={getElementById:get,createElement:t=>new Node(t),addEventListener(){}};
  new Function('document','Speech','ListeningProgress',runnerCode)(document,{ok:false},{record:(part,entries)=>records.push({part,entries})});
  const root=get('p34body'),find=label=>root.children.find(n=>n.textContent===label);
  function exercise(part,offset,buttonId,n){
    get(buttonId).click();
    for(let step=0;step<n;step++){
      const fields=root.children.filter(x=>x.tag==='fieldset'),pack=banks[1].parts[part-3][offset+step];
      if(fields.length!==3)throw Error('expected three visible questions');
      fields.forEach((field,i)=>field.children.filter(x=>x.tag==='button')[pack.questions[i][2]].click());
      const submit=find('Vérifier mes trois réponses');if(!submit||submit.disabled)throw Error('submit disabled');
      submit.click();submit.click();
      const last=records.at(-1),indices=last.entries.map(e=>e.index);
      if(last.part!==part||JSON.stringify(indices)!==JSON.stringify([0,1,2].map(i=>(offset+step)*3+i))||!last.entries.every(e=>e.ok))throw Error('incorrect progress mapping');
      const next=find(step===n-1?'Voir le résultat':'Document suivant');if(!next)throw Error('next missing '+part+' '+offset+' '+step+': '+root.children.map(n=>n.textContent).join(' | '));next.click();
    }
    if(!root.children.some(nod=>nod.textContent.includes('Résultat : '+n*3+' / '+n*3)))throw Error('incorrect session result');
  }
  exercise(3,0,'p34start3',6);exercise(4,0,'p34start4',6);exercise(3,6,'p34extra3',2);exercise(4,6,'p34extra4',2);
  exercise(3,8,'p34new3',2);exercise(4,8,'p34new4',2);
  if(records.length!==20)throw Error('duplicate or missed result credit');
  ok();
  if(!['toeicListeningLab_v1','ListeningProgress.record','pListeningProgress4','sayTurns'].every(k=>home.includes(k))||!pc.includes('toeicListeningLab_v1')||!backup.includes('toeicListeningLab_v1'))throw Error('listening progress/backup missing');
  ok();
 }catch(e){err('Listening workshop: '+e.message)}
}
// Existing practice errors with former stems are reconciled without deleting unrelated history.
try{
  const box={window:{},document:{readyState:'loading',addEventListener(){},querySelectorAll(){return[]}}};
  vm.createContext(box);vm.runInContext(text('toeic-bank.js'),box);
  const old=box.window.TOEIC_BANK.QUESTIONS.find(q=>q.id==='C10-001'),key='htoeic_errors_v1';
  const oldKey='Entraînement||'+old.legacyStem,keepKey='Écoute||unrelated';
  const oldEntry={kind:'Entraînement',q:{stem:old.legacyStem,opts:old.opts,a:old.a,why:'old'},ts:123,count:4};
  const keep={kind:'Écoute',q:{stem:'unrelated',opts:['A','B'],a:0,why:'unchanged'},ts:111,count:2};
  let saved=JSON.stringify({v:1,items:{[oldKey]:oldEntry,[keepKey]:keep}});
  box.localStorage={getItem:k=>k===key?saved:null,setItem:(k,v)=>{if(k===key)saved=v}};
  vm.runInContext(text('ht-errors.js'),box);
  const items=JSON.parse(saved).items,updated=items['Entraînement||id:C10-001'];
  if(!updated||updated.count!==4||updated.ts!==123||updated.q.stem!==old.stem||Object.keys(updated.q.dx).length!==3||items[oldKey]||JSON.stringify(items[keepKey])!==JSON.stringify(keep))throw Error('migration did not preserve history');
  box.window.HTErr.onAnswer(old,true,'Entraînement');
  if(JSON.parse(saved).items['Entraînement||id:C10-001']||!JSON.parse(saved).items[keepKey])throw Error('correct answer did not clear stable ID');
  const addedQ=box.window.TOEIC_BANK.QUESTIONS.find(q=>q.id==='P5N-001');
  box.window.HTErr.onAnswer(addedQ,false,'Entraînement');const addedEntry=JSON.parse(saved).items['Entraînement||id:P5N-001'];if(!addedEntry||addedEntry.count!==1||Object.keys(addedEntry.q.dx).length!==3)throw Error('new Part 5 question did not save its ID and explicit feedback');
  box.window.HTErr.onAnswer(addedQ,true,'Entraînement');if(JSON.parse(saved).items['Entraînement||id:P5N-001']||!JSON.parse(saved).items[keepKey])throw Error('new Part 5 retry did not preserve unrelated error history');
  ok();
}catch(e){err('Error review migration: '+e.message)}

// V44 simulation runner and original bank: real functions, isolated clock and fake DOM.
try{
  const home=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
  const bankSource=home.match(/const FULLMOCK = \{[\s\S]*?\n\};/)?.[0];
  const shortSource=home.slice(home.indexOf('// Chrono V44: deadline'),home.indexOf('/* ============================================================\n   Listening Lab'));
  const longSource=home.slice(home.indexOf('let mock=null;'),home.indexOf('/* ============================================================\n   Init'));
  if(!bankSource||!shortSource||!longSource)throw Error('simulation source absent');
  const bank=new Function(bankSource+';return FULLMOCK;')();
  const counts=Array(7).fill(0);
  for(const blocks of Object.values(bank))for(const b of blocks){const part=Number(b.part.match(/Partie (\d)/)[1]);counts[part-1]+=b.qs.length;}
  if(JSON.stringify(counts)!=='[6,25,39,30,30,16,54]')throw Error('structured bank distribution changed');
  ok();
  // Evaluate in a function whose global lookups resolve against a controlled test environment.
  const source=shortSource+'\n'+longSource+'\nreturn {ChronoMetrics,startExam,tickExam,finishExam,stopExam,startMock,startSection,tickMock,endSection,finishMock,stopMock,getExam:()=>exam,getMock:()=>mock};';
  const els=new Map(),credits=[],notices=[],visibility={};let now=1000000,timers=0,cancels=0;
  class N{constructor(tag,attrs={},html=''){this.tag=tag;this.attrs=attrs||{};this.children=[];this.style={};this.textContent=String(html??'');this._html=String(html??'');this.hidden=false;}appendChild(x){this.children.push(x);return x}set innerHTML(x){this._html=x;this.children=[]}get innerHTML(){return this._html}setAttribute(k,v){this.attrs[k]=v}addEventListener(k,fn){if(k==='click')this.click=fn}scrollIntoView(){} }
  const get=id=>{if(!els.has(id))els.set(id,new N('div'));return els.get(id)};
  const q={a:0,opts:['right','wrong'],stem:'Question',skill:'grammar',dom:'Grammar'};
  const fakeWindow={confirm:()=>true,scrollTo(){},speechSynthesis:{cancel(){cancels++}}};
  const funcs={FULLMOCK:bank,QUESTIONS:Array.from({length:24},()=>({...q})),Date:{now:()=>now},setInterval:()=>++timers,clearInterval:()=>{},$:get,$$:()=>[],el:(tag,attrs,html)=>new N(tag,attrs,html),esc:s=>String(s??''),formatStem:s=>s,shuffle:a=>a,window:fakeWindow,document:{hidden:false,addEventListener:(k,fn)=>visibility[k]=fn},toast:s=>notices.push(s),Speech:{say(){}},recordAnswer:(skill,good)=>credits.push({skill,good}),levelOf:()=>({k:'green'}),renderDecort:()=>new N('div'),prefersReduced:()=>true};
  const api=new Function(...Object.keys(funcs),source)(...Object.values(funcs));
  const M=api.ChronoMetrics;
  if(M.remaining(2000,1100)!==1||M.remaining(2000,5000)!==0||M.mark(q,null)!=='omitted'||M.mark(q,0)!=='correct'||M.mark(q,1)!=='wrong')throw Error('clock or classification');
  if(M.priority([{label:'A',correct:2,total:2,omitted:0},{label:'B',correct:1,total:4,omitted:1},{label:'C',correct:1,total:2,omitted:1}])[0].label!=='B')throw Error('recommendation ordering');
  ok();
  for(const [n,s] of [[10,300],[15,480],[24,720]]){
    const pre=credits.length;api.startExam(n,s);const e=api.getExam();if(e.pool.length!==n)throw Error('short format changed');
    e.sel[0]=0;e.sel[1]=1;now=e.deadline-55000;api.tickExam();if(e.left!==55||!notices.at(-1).includes('minute'))throw Error('deadline warning');
    now=e.deadline+1000;visibility.visibilitychange();if(api.getExam()!==null||credits.length!==pre+2||!get('#chronoResult').children[0].children.some(c=>c.textContent.includes('Temps utilisé : '+Math.floor(s/60)+':00')))throw Error('deadline or omissions credited');
    api.finishExam(true);if(credits.length!==pre+2)throw Error('duplicate short credit');
  }ok();
  const pre=credits.length;api.startMock();api.startSection();let m=api.getMock();
  if(m.secs[0].secs!==2700||m.secs[1].secs!==4500||!m.active)throw Error('simulation durations');
  m.answers['0-0-0']=bank.listening[0].qs[0].a;now=m.deadline+50;visibility.visibilitychange();
  if(m.si!==1||m.active||!m.expired[0]||m.times[0]!==2700)throw Error('section deadline transition');
  api.tickMock();api.startSection();m.answers['1-0-0']=(bank.reading[0].qs[0].a+1)%bank.reading[0].qs[0].opts.length;now+=120000;api.endSection(false);
  if(api.getMock()!==null||credits.length!==pre+2||!credits[pre].good||credits[pre+1].good)throw Error('long simulation credit/omission distinction');
  api.finishMock();if(credits.length!==pre+2||cancels<2)throw Error('duplicate long credit or audio cleanup');
  function collect(n){return [n.textContent,n.innerHTML,...n.children.flatMap(collect)].join(' ');}
  const result=collect(get('#chronoResult'));
  if(!result.includes('1 / 200')||!result.includes('198 sans réponse')||!result.includes('Partie 7')||!result.includes('Tes priorités de révision')||!result.includes('Temps écoulé'))throw Error('result report incomplete');
  ok();
}catch(e){err('V44 simulation: '+e.message)}


try{
 const kit=fs.readFileSync(path.join(ROOT,'ht-kit.js'),'utf8');
 const installer=kit.slice(kit.indexOf('  function installExamFix(){'),kit.indexOf('  function enforceMockAudio()'));
 const baseFn=()=>{},w={startExam:baseFn,tickExam:baseFn,mockSections:baseFn,startSection:baseFn,tickMock:baseFn,renderMockBlock:baseFn},HT={};
 new Function('window','HT','balancedClone','enforceMockAudio',installer+'\ninstallExamFix();')(w,HT,baseFn,()=>{});
 if(['startExam','tickExam','mockSections','startSection','tickMock'].some(k=>w[k]!==baseFn)||HT.chronoBalance!==baseFn)throw Error('toolkit overrides simulation deadline or starts');
 const balance=kit.slice(kit.indexOf('  function shuffle('),kit.indexOf('  var HT=window.HT'));
 const place=new Function(balance+'\nreturn placeCorrect;')();
 const q={a:1,opts:['wrong A','right','wrong C','wrong D'],dx:{0:{note:'A'},2:{note:'C'},3:{note:'D'}}};
 const cloned=place(q,3,()=>0.6,true);
 if(cloned.a!==3||cloned.opts[3]!=='right'||q.a!==1||cloned.opts.some((o,i)=>i!==3&&cloned.dx[i]?.note!==o.at(-1)))throw Error('distractor descriptions lost on shuffle');
 ok();
}catch(e){err('V44 production toolkit: '+e.message)}


try{
 const home=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),code=fs.readFileSync(path.join(ROOT,'reading-accessibility.js'),'utf8');
 const match=home.match(/const TOEIC_PART_ROUTES=(\{[^\n]+\});/);
 if(!match)throw Error('missing part routes');
 const routes=new Function('return '+match[1])();
 if(Object.keys(routes).join(',')!=='1,2,3,4,5,6,7')throw Error('expected seven routes');
 for(let n=1;n<=4;n++)if(!home.includes('id="'+routes[n].target+'"')||!home.includes('data-part-nav="'+n+'"'))throw Error('missing Part '+n);
 if(routes[5].target!=='practice-set-p5-v38'||!home.includes('data-part-nav="5"')||!home.includes('id:"practice-set-"+s.id'))throw Error('Part 5 route absent');
 for(const n of [6,7]){const pg=fs.readFileSync(path.join(ROOT,routes[n].page),'utf8');if(!pg.includes('data-reading-lab="'+n+'"')||!pg.includes('id="readingA11y"')||!pg.includes('reading-accessibility.js?v=20261221-48'))throw Error('reading accessibility missing Part '+n);}
 if((home.match(/window\.go\.__navHelpers = true/g)||[]).length!==1||!home.includes('closeMobileMore')||!home.includes('aria-modal')||!home.includes('if(r!==false&&id===active'))throw Error('navigation contract incomplete');
 const box={};new Function('window',code)(box);const api=box.HTReadingAccess;
 let value=JSON.stringify({a11y:{text:'large',dys:true,custom:7},progress:{keep:23},lastView:'practice'});
 const storage={getItem:()=>value,setItem:(k,v)=>{if(k!=='l1toeic.v1')throw Error('new storage key');value=v;}};
 const settings=api.normalise(api.readRoot(storage).a11y);
 if(settings.text!=='large'||!settings.dys||settings.focus)throw Error('normalisation');
 if(!api.patchRoot(storage,{lastView:'part7',lastPart:7})||JSON.parse(value).progress.keep!==23||JSON.parse(value).a11y.custom!==7)throw Error('existing storage lost');
 const invalid={getItem:()=>'{broken',setItem:()=>{throw Error('overwriting corrupt store');}};
 if(api.patchRoot(invalid,{lastView:'part6'}))throw Error('invalid store overwritten');
 ok();
}catch(e){err('V45 navigation and reading access: '+e.message)}


try{
 const page=text('part7-reading.html'),box={};new Function('window',text('part7-bank.js'))(box);const bank=box.HTPart7Bank;
 const cl=page.slice(page.indexOf('function isRecord('),page.indexOf('let loadWarning'));
 const clean=new Function('BANK',cl+';return cleanSession')(bank),p=bank.packs[0],session={mode:p.level,startedAt:1,elapsed:125000,packIndex:0,qIndex:0,packs:[p],answers:[],answeredCurrent:false,selected:null};
 const rebuilt=clean(session);if(!rebuilt||rebuilt.elapsed!==125000||clean({...session,packIndex:9})!==null||clean({...session,packs:[{...p,questions:[null,null,null,null]}]})!==null)throw Error('saved Part 7 validation');
 const q=p.questions[0],done={...session,answeredCurrent:true,selected:q.a,answers:[{id:q.id,pack:p.id,skill:q.skill,selected:q.a,correct:q.a,ok:true}]};
 if(!clean(done)||clean({...done,answers:[]})!==null)throw Error('saved answers not validated');
 const clock=page.slice(page.indexOf('function updateClock('),page.indexOf('function totalQuestions('));
 let now=2000,display={textContent:'00:00'},state={session};
 const api=new Function('state','$','clearInterval','setInterval','Date','let clock=null,clockStartedAt=null,clockBase=0;'+clock+';return {stopClock,runClock}') (state,()=>display,()=>{},()=>1,{now:()=>now});
 api.stopClock();if(session.elapsed!==125000)throw Error('opening and leaving paused session erased elapsed time');
 api.runClock();now+=2345;api.stopClock();if(session.elapsed!==127345)throw Error('timer did not accumulate precisely');
 let original=state.session,called=0;const start=page.split('\n').find(l=>l.startsWith('function start(mode)'));
 const action=new Function('state','confirm','stopClock','makeSession','save','runClock','render','let loadWarning=false;'+start+';return start("mixed")');
 if(action(state,()=>false,()=>called++,()=>({}),()=>{},()=>{},()=>{})!==false||state.session!==original||called)throw Error('cancelled session replacement changed state');
 ok();
}catch(e){err('V46 Part 7 session safety: '+e.message)}
try{
 const page=text('diagnostic-toeic.html'),box={};new Function('window',text('diagnostic-bank.js'))(box);const sets=box.HTDiagnosticBank.sets;
 const validator=page.slice(page.indexOf('const LEGACY_DIAG_OPTIONS='),page.indexOf('let db=load()'));
 const valid=new Function('VERSION','TOTAL','QUESTION_SETS',validator+';return validState')(4,24,sets);
 const make=page.slice(page.indexOf('function makeAttempt()'),page.indexOf('function qFor('));
 for(const variant of ['A','B','C']){const session=new Function('VERSION','chooseVariant','questionsFor','shuffle',make+';return makeAttempt()')(4,()=>variant,v=>sets[v],x=>x.slice().reverse());
 if(!valid(session)||valid({...session,items:Array(24).fill(null)}))throw Error('invalid diagnostic attempt accepted');
 const q=sets[variant][0],item=session.items[0];item.selected=item.correct;item.submitted=true;session.answers=[{id:q.id,part:q.part,section:q.section,selected:item.correct,correct:item.correct,ok:true}];session.index=1;if(!valid(session)||valid({...session,answers:[]}))throw Error('resume index mismatch');
 }
 const line=page.split('\n').find(l=>l.startsWith('function startNew()')),db={attempt:null,lastResult:{ok:20},lastAnswers:[{id:'p1-01'}]};
 new Function('db','stopAudio','makeAttempt','save','render','confirm',line+';startNew()')(db,()=>{},()=>({index:0}),()=>{},()=>{},()=>true);
 if(db.lastAnswers.length!==1||db.lastResult.ok!==20)throw Error('starting new attempt erased previous review');
 for(let n=1;n<=5;n++)if(!page.includes('index.html?part='+n))throw Error('missing direct recommendation Part '+n);
 if(!text('index.html').includes('new URLSearchParams(location.search).get("part")'))throw Error('direct recommendation entry not wired');
 ok();
}catch(e){err('V46 diagnostic safety: '+e.message)}


try{
 const page=text('diagnostic-toeic.html'),box={};new Function('window',text('diagnostic-bank.js'))(box);const sets=box.HTDiagnosticBank.sets;
 const validator=page.slice(page.indexOf('const LEGACY_DIAG_OPTIONS='),page.indexOf('let db=load()'));
 const api=new Function('VERSION','TOTAL','QUESTION_SETS',validator+';return {validState,refreshUnansweredOptions}')(4,24,sets);
 const make=page.slice(page.indexOf('function makeAttempt()'),page.indexOf('function qFor('));
 const session=new Function('VERSION','chooseVariant','questionsFor','shuffle',make+';return makeAttempt()')(4,()=>'B',v=>sets[v],x=>x.slice().reverse());
 const first=session.items.findIndex(i=>i.id==='b-p5-01'),second=session.items.findIndex(i=>i.id==='b-p6-02');
 session.items[first].options=session.items[first].options.map(x=>x==='has reviewed'?'reviews':x);
 session.items[second].options=session.items[second].options.map(x=>x==='despite'?'because':x);
 for(let i=0;i<second;i++){const item=session.items[i],q=sets.B[i];item.selected=i===first?item.options.indexOf('reviews'):item.correct;item.submitted=true;session.answers.push({id:q.id,part:q.part,section:q.section,selected:item.selected,correct:item.correct,ok:item.selected===item.correct});}
 session.index=second;session.items[second].selected=session.items[second].options.indexOf('because');
 const original=JSON.stringify(session.answers);
 if(!api.validState(session))throw Error('legacy diagnostic rejected');
 const change=api.refreshUnansweredOptions(session);
 if(!change.changed||!change.cleared||session.items[second].selected!==null||!session.items[second].options.includes('despite')||!session.items[first].options.includes('reviews')||JSON.stringify(session.answers)!==original||!api.validState(session))throw Error('legacy migration changed previously submitted results');
 ok();
}catch(e){err('V47 legacy diagnostic migration: '+e.message)}
try{
 const r=JSON.parse(text('release.json')),home=text('index.html');
 const counts=r.pedagogicalAudit;
 if(counts.corrections!==28||Object.entries(counts).filter(([k])=>k!=='corrections').reduce((n,[k,v])=>n+v,0)!==28)throw Error('audit scope');
 const full=new Function(home.match(/const FULLMOCK = \{[\s\S]+?\n\};/)[0]+';return FULLMOCK')();
 if([...full.listening,...full.reading].flatMap(b=>b.qs).length!==200)throw Error('simulation question count changed');
 for(const phrase of ['Cheese-free vegetable wrap, fruit','three new offices since January','The supplier is based in Leeds.','Yes, if she places the order before noon.','What does GreenTech manufacture?','Scheduling an interview within two weeks.','Which booking detail does L. Brand explicitly confirm is correct?'])if(!home.includes(phrase))throw Error('missing correction: '+phrase);
 if(!text('diagnostic-toeic.html').includes('diagnostic-bank.js?v=20261221-48')||!text('sw.js').includes('diagnostic-bank.js?v=20261221-48'))throw Error('diagnostic cache version');
 ok();
}catch(e){err('V47 pedagogical audit: '+e.message)}


try{
 const diag=text('diagnostic-toeic.html'),home=text('index.html'),kit=text('ht-kit.js');
 const weakest=new Function(diag.slice(diag.indexOf('function weakest('),diag.indexOf('function partConfidence('))+';return weakest')();
 const perfect=Object.fromEntries(Array.from({length:7},(_,i)=>[i+1,{ok:3,n:3}]));
 if(weakest(perfect)!=='—'||weakest({...perfect,5:{ok:1,n:3}})!=='5'||weakest({...perfect,2:{ok:0,n:0}})!=='—')throw Error('diagnostic priority on perfect or incomplete parts');
 if(!diag.includes('Aucun point faible repéré dans ce mini-diagnostic.')||!kit.includes('if(v.n&&v.ok<v.n&&pp<weak.pct)')||!kit.includes('if(!v.n||v.ok>=v.n)continue;'))throw Error('dashboard diagnostic priority');
 ok();
 const message=new Function(home.slice(home.indexOf('function accentAvailabilityMessage('),home.indexOf('function refreshAccentSeg()'))+';return accentAvailabilityMessage')();
 if(!message({ok:false},[]).includes('MP3 fixes')||!message({ok:true,hasEnglishVoice:()=>false},[]).includes('Aucune voix anglaise détectée')||!message({ok:true,hasEnglishVoice:()=>true},[]).includes('autre voix anglaise')||!message({ok:true,hasEnglishVoice:()=>true},['en-US','en-GB','en-AU','en-CA']).includes('quatre accents'))throw Error('voice availability messages');
 if(!home.includes('20 à 25 minutes')||!home.includes('15 à 20 minutes')||!home.includes('Série complémentaire (25 questions)'))throw Error('onboarding or legacy labels');
 ok();
 const render=home.slice(home.indexOf('function renderListen()'),home.indexOf('function answerListen('));
 const nodes=[],events=[];function el(tag,props,html){const x={tag,props,html,children:[],innerHTML:'',appendChild(n){this.children.push(n);},append(...ns){this.children.push(...ns);},addEventListener(e,fn){this[e]=fn;}};nodes.push(x);return x;}
 const host=el('div'),listenState={pool:[{prompt:'Question?',opts:['A','B','C'],a:1}],i:0};
 new Function('$','el','esc','Speech','listenState','answerListen',render+';renderListen()')(()=>host,el,x=>x,{say:(s)=>events.push('audio:'+s)},listenState,i=>events.push('answer:'+i));
 const rows=nodes.filter(n=>n.props?.class==='legacy-listen-row');
 if(rows.length!==3||rows.some(r=>r.children.length!==2||r.children.some(c=>c.tag!=='button'||c.children.length)))throw Error('nested audio buttons');
 rows[1].children[1].click();rows[1].children[0].click();if(events.join(',')!=='audio:B,answer:1')throw Error('audio and answer actions not independent');
 ok();
}catch(e){err('V48 student journey: '+e.message)}

// V49 official links are contextual, external and cached without changing exercise banks.
try{
  const ets=text('ets-resources.js'), sw=text('sw.js'), r=JSON.parse(text('release.json'));
  if(!ets||!ets.includes('const pages=[4,6,7,9,12,13,14]')||!ets.includes('a.target="_blank"')||!ets.includes('noopener noreferrer')||!ets.includes('aria-expanded')||!ets.includes('ETS Global'))throw Error('resource contract');
  for(const name of ['index.html','diagnostic-toeic.html','part6-text.html','part7-reading.html'])if(!text(name).includes('ets-resources.js?v=20261221-49'))throw Error('missing '+name);
  if(!sw.includes('./ets-resources.js?v=20261221-49')||!sw.includes('"/ets-resources.js"')||r.etsResources?.parts!==7)throw Error('cache or release metadata');
  ok();
}catch(e){err('V49 ETS resources: '+e.message)}
{const guided=spawnSync(process.execPath,["qa-guided.mjs"],{cwd:ROOT,encoding:"utf8"});if(guided.status!==0)err("Guided mock QA: "+guided.stderr);else ok()}
{const mobile=spawnSync(process.execPath,["qa-guided-mobile.mjs"],{cwd:ROOT,encoding:"utf8",timeout:60000});if(mobile.status!==0)err("Guided mobile QA: "+(mobile.stderr||mobile.error));else {console.log(mobile.stdout.trim());if(mobile.stdout.includes("MOBILE QA PASS"))ok()}}
{const a=spawnSync(process.execPath,["qa-adaptive.mjs"],{cwd:ROOT,encoding:"utf8",timeout:60000});if(a.status!==0)err("Adaptive QA: "+a.stderr);else {console.log(a.stdout.trim());ok()}}
{const a=spawnSync(process.execPath,["qa-exam.mjs"],{cwd:ROOT,encoding:"utf8",timeout:60000});if(a.status!==0)err("Exam QA: "+a.stderr);else {console.log(a.stdout.trim());ok()}}
{const a=spawnSync(process.execPath,["qa-exam-2.mjs"],{cwd:ROOT,encoding:"utf8",timeout:60000});if(a.status!==0)err("Exam 2 QA: "+a.stderr);else {console.log(a.stdout.trim());ok()}}
{const a=spawnSync(process.execPath,["qa-profile.mjs"],{cwd:ROOT,encoding:"utf8",timeout:60000});if(a.status!==0)err("Profile QA: "+a.stderr);else {console.log(a.stdout.trim());ok()}}
{const a=spawnSync(process.execPath,["qa-remediation.mjs"],{cwd:ROOT,encoding:"utf8",timeout:60000});if(a.status!==0)err("Remediation QA: "+a.stderr);else {console.log(a.stdout.trim());ok()}}
{const a=spawnSync(process.execPath,["qa-revision-content.mjs"],{cwd:ROOT,encoding:"utf8",timeout:60000});if(a.status!==0)err("Revision content QA: "+a.stderr);else {console.log(a.stdout.trim());ok()}}
{const a=spawnSync(process.execPath,["qa-review-planner.mjs"],{cwd:ROOT,encoding:"utf8",timeout:60000});if(a.status!==0)err("Review planner QA: "+a.stderr);else {console.log(a.stdout.trim());ok()}}
{const a=spawnSync(process.execPath,["qa-immersive.mjs"],{cwd:ROOT,encoding:"utf8",timeout:60000});if(a.status!==0)err("Immersive QA: "+a.stderr);else {console.log(a.stdout.trim());ok()}}
{const a=spawnSync(process.execPath,["qa-immersive-mobile.mjs"],{cwd:ROOT,encoding:"utf8",timeout:60000});if(a.status!==0)err("Immersive mobile QA: "+(a.stderr||a.error));else {console.log(a.stdout.trim());if(a.stdout.includes("IMMERSIVE MOBILE QA PASS"))ok()}}
console.log(`\nHomemade TOEIC Trainer QA v62`);console.log(`Checks passed: ${checks}`);if(warnings.length){console.log(`Warnings (${warnings.length}):`);warnings.forEach(x=>console.log('  ⚠ '+x))}if(errors.length){console.error(`Errors (${errors.length}):`);errors.forEach(x=>console.error('  ✖ '+x));process.exit(1)}console.log('Result: PASS — no blocking regression found.');
