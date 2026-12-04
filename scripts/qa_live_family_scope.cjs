'use strict';
if(require('fs').existsSync('scripts/qa_live_stage4_scope.cjs')){require('./qa_live_stage4_scope.cjs');return;}
if(require('fs').existsSync('scripts/qa_story_stage3_scope.cjs')){require('./qa_story_stage3_scope.cjs');return;}
if(require('fs').existsSync('scripts/qa_live_reconciliation_scope.cjs')){require('./qa_live_reconciliation_scope.cjs');return;}
if(require('fs').existsSync('scripts/qa_live_reading_backup_scope.cjs')){require('./qa_live_reading_backup_scope.cjs');return;}
// A cumulative release boundary: every unrelated file in the accepted LIVE tree
// remains byte-identical, including wallet, restore, all released content/art/audio.
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const manifest=JSON.parse(fs.readFileSync('docs/LIVE_FAMILY_SOURCE_MANIFEST.json','utf8'));
const BASE='6f65d62b03293581b3ce9169ac8c48c047fe92ee';assert.equal(manifest.baseline,BASE);
assert.equal(manifest.sourceCommit,'62407b9be1be2fdd501e0a6f0aa80d080472ae96');
const git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',maxBuffer:40000000}),read=p=>fs.readFileSync(p,'utf8'),old=p=>git('show',BASE+':'+p),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const modified=['index.html','journey-progress-caption.js','family-worship-gathering-v1.js','family-worship-gathering-v1.css','family-worship-picker-gallery-v3.js','scripts/qa_genesis13_14_current_scope.cjs','.github/workflows/qa-live-family-clue-relay-candidate.yml','.github/workflows/qa-live-family-worship-v7.yml','.github/workflows/qa-live-trivia-3-screens.yml'];
const added=['family-fresh-mix-native-relay-v1.js','family-fresh-mix-native-v1.css','family-fresh-mix/friendship-prompts-v1.js','family-fresh-mix/friendship-activities-v1.js','docs/LIVE_FAMILY_SOURCE_MANIFEST.json','docs/LIVE_FAMILY_RELEASE_REVIEW.md','scripts/qa_live_family_scope.cjs','scripts/qa_live_family_continuity.cjs','.github/workflows/qa-live-family-expansion.yml',...['qa_family_worship_experiences_v1.cjs','qa_friendship_browser_v1.cjs','qa_fresh_mix_native_relay_v1.cjs','qa_fresh_mix_release_v1.cjs','qa_friendship_content_v1.cjs'].map(n=>'scripts/'+n)];
const allowed=new Set([...modified,...added]);
const changed=[...git('diff','--name-only',BASE).trim().split('\n'),...git('ls-files','--others','--exclude-standard','--',':!:work/**').trim().split('\n')].filter(Boolean);
for(const p of changed)assert(allowed.has(p),'Outside Family release scope: '+p);
let protectedFiles=0;for(const p of git('ls-tree','-r','--name-only',BASE).trim().split('\n'))if(!modified.includes(p)){assert.equal(git('hash-object',p).trim(),git('rev-parse',BASE+':'+p).trim(),p);protectedFiles++;}
for(const[p,sha]of Object.entries(manifest.approvedExactCopies))assert.equal(hash(fs.readFileSync(p)),sha,'Approved source drift: '+p);
const gather=read('family-worship-gathering-v1.js'),marker='/* LIVE candidate — One Bible',offset=gather.indexOf(marker);
assert(offset>0);assert.equal(hash(gather.slice(0,offset)),manifest.gatheringApprovedPrefixSha256);
assert.equal(gather.slice(offset),old('family-worship-gathering-v1.js').slice(old('family-worship-gathering-v1.js').indexOf(marker)),'Dedicated LIVE Relay host/branding/audio/navigation changed');
const addition='<!-- Approved Family Worship phases; native production saves/wallet/audio retained. -->\n<link rel="stylesheet" href="family-fresh-mix-native-v1.css?v=1">\n<script defer src="experiments/family-clue-relay-questions-v1.js"></script>\n<script defer src="experiments/family-clue-relay-rules-v1.js"></script>\n<script defer src="family-fresh-mix-native-relay-v1.js?v=1"></script>\n<script defer src="family-fresh-mix/friendship-prompts-v1.js?v=2"></script>\n<script defer src="family-fresh-mix/friendship-activities-v1.js?v=2"></script>\n';
const html=read('index.html');assert.equal(html.split(addition).length,2,'Exactly one ordered Family dependency block');
assert.equal(html.replace(addition,'').replace('journey-progress-caption.js?v=live-family-approved-20261202-v1','journey-progress-caption.js?v=genesis13-14-current-v1'),old('index.html'),'Only Family additions and loader cache may change');
let loader=read('journey-progress-caption.js');for(const [p,version]of [['family-worship-gathering-v1.css','20261106-live-approved-fw-v7'],['family-worship-gathering-v1.js','20261117-live-clue-relay-family-card-v1'],['family-worship-picker-gallery-v3.js','20261106-live-approved-fw-v7']])loader=loader.replace(p+'?v=live-family-approved-20261202-v1',p+'?v='+version);
assert.equal(loader,old('journey-progress-caption.js'),'Production loader chain changed');
const delegation="// The next release pins this entire approved tree and protects every unrelated file.\nif(fs.existsSync('scripts/qa_live_family_scope.cjs')){require('./qa_live_family_scope.cjs');return;}\n";
assert.equal(read('scripts/qa_genesis13_14_current_scope.cjs').replace(delegation,''),old('scripts/qa_genesis13_14_current_scope.cjs'),'Prior release assertions must remain intact');
const assets=new Set();for(const p of [...Object.keys(manifest.approvedExactCopies),'family-worship-gathering-v1.js'])for(const m of read(p).matchAll(/[\w/.-]+\.(?:webp|jpg|png|svg|mp3)/g))assets.add(m[0]);
for(const p of assets){assert(fs.existsSync(p),p);assert.equal(git('hash-object',p).trim(),git('rev-parse',BASE+':'+p).trim(),'Approved artwork changed: '+p)}
assert.equal(assets.size,47);
console.log('PASS_LIVE_FAMILY_SCOPE',protectedFiles,'existing files byte-identical;',changed.length,'scoped paths;',assets.size,'existing assets; approved sources and LIVE host retained');
