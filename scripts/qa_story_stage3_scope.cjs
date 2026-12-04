'use strict';
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict'),crypto=require('crypto');
const BASE='cd8c83ded288afed121ef9d3e68dda745858bdf2',git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',maxBuffer:40000000}),hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const modified=new Set(['bible_unfolded_core_part1.js','bible_unfolded_core_part2.js','bible_unfolded_core_part3.js','bible_unfolded_core_part5.js','index.html','journey-progress-caption.js','story-adventure-release-compat.js','story-chapter-complete-v2-test.js','scripts/qa_live_family_scope.cjs','scripts/qa_release_story_regression.cjs','.github/workflows/qa-live-reconciliation-candidates.yml','.github/workflows/qa-live-trivia-3-screens.yml']);
const added=new Set(['scripts/build_story_stage3.cjs','scripts/qa_story_stage3_scope.cjs','scripts/qa_story_stage3_browser.cjs','scripts/qa_story_stage3_faults.cjs','scripts/stage3/engine-recipes.json','story-adventure-assistance.css','.github/workflows/qa-live-story-stage3.yml','docs/LIVE_STORY_STAGE3_PROGRESS.md']);
for(const p of [...git('diff','--name-only',BASE).trim().split('\n'),...git('ls-files','--others','--exclude-standard').trim().split('\n')].filter(Boolean))if(!p.startsWith('work/')&&!p.startsWith('docs/stage3/'))assert(modified.has(p)||added.has(p),'Outside Stage3 scope '+p);
let unchanged=0;for(const p of git('ls-tree','-r','--name-only',BASE).trim().split('\n'))if(!modified.has(p)){assert.equal(git('hash-object',p).trim(),git('rev-parse',BASE+':'+p).trim(),'Unrelated production file changed '+p);unchanged++;}
assert.equal(hash(fs.readFileSync('docs/stage3/editorial/approved-content.json')),'aa900933d3210a673d0cd6f1be4268114a754dc18c04c4ff30c0bccc6dfdf505');
const build=JSON.parse(fs.readFileSync('docs/stage3/build-manifest.json'));assert.equal(build.baseline,BASE);
for(const[p,h]of Object.entries(build.files))assert.equal(hash(fs.readFileSync(p)),h,'Runtime differs from reviewed build '+p);
function decode(old){return Array.from({length:5},(_,i)=>{const p='bible_unfolded_core_part'+(i+1)+'.js',text=old?git('show',BASE+':'+p):fs.readFileSync(p,'utf8'),l=text.split('\n').find(l=>/^window\.__BU_STAGE41_CORE_PARTS__\[\d\] = /.test(l));return JSON.parse(l.slice(l.indexOf(' = ')+3).replace(/;$/,''));}).join('');}
const before=decode(true),after=decode(false);assert.equal(hash(before),build.coreBeforeSha256);assert.equal(hash(after),build.coreAfterSha256);let oldAt=0,newAt=0;
for(const p of build.patches){assert(p.start>=oldAt);const untouched=before.slice(oldAt,p.start);assert.equal(after.slice(newAt,newAt+untouched.length),untouched,'Unapproved core bytes changed before '+p.label);newAt+=untouched.length;assert.equal(hash(after.slice(newAt,newAt+p.afterLength)),p.afterSha256,p.label);newAt+=p.afterLength;oldAt=p.end;}
assert.equal(after.slice(newAt),before.slice(oldAt),'Unapproved core suffix');
const delegate="if(require('fs').existsSync('scripts/qa_story_stage3_scope.cjs')){require('./qa_story_stage3_scope.cjs');return;}\n";
assert.equal(fs.readFileSync('scripts/qa_live_family_scope.cjs','utf8').replace(delegate,''),git('show',BASE+':scripts/qa_live_family_scope.cjs'),'Historical assertions altered');
console.log('PASS_STORY_STAGE3_SCOPE',unchanged,'production files unchanged;',build.patches.length,'exact core spans, all remaining decoded source byte-identical');
