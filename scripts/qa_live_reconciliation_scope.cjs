'use strict';
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict');
const BASE='da038deead189ee9e88642c1ea35b4ed484e8585';
const git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',maxBuffer:40000000});
const manifest=JSON.parse(fs.readFileSync('docs/LIVE_RECONCILIATION_SCOPE.json','utf8'));assert.equal(manifest.baseline,BASE);
const allowed=new Set([...manifest.modified,...manifest.added]);const changed=[...git('diff','--name-only',BASE).trim().split('\n'),...git('ls-files','--others','--exclude-standard').trim().split('\n')].filter(Boolean).filter(p=>!p.startsWith('work/'));
for(const p of changed)assert(allowed.has(p),'Outside staged candidate: '+p);
let count=0;for(const p of git('ls-tree','-r','--name-only',BASE).trim().split('\n'))if(!manifest.modified.includes(p)){assert.equal(git('hash-object',p).trim(),git('rev-parse',BASE+':'+p).trim(),'Production file changed: '+p);count++;}
const entry='<script defer src="live-teaching-corrections-v1.js?v=teaching-20261202-v1"></script>\n';
let expectedIndex=git('show',BASE+':index.html');
for(const patch of manifest.indexPatches||[]){assert.equal(expectedIndex.split(patch.before).length-1,1);expectedIndex=expectedIndex.replace(patch.before,patch.after);}
assert.equal(fs.readFileSync('index.html','utf8'),expectedIndex,'Only reviewed index patches may alter index');
for(const p of ['journey-progress-caption.js','word-trails-live-bootstrap-v1.js','word-trails-native-shell-v1.js','experiments/word-trails-next-v1.html'])if(manifest.modified.includes(p))assert.equal(fs.readFileSync(p,'utf8').replaceAll('live-recovery-resume-20261202-v1','live-word-trails55-touch-v1'),git('show',BASE+':'+p),'Only cache version may change: '+p);
if(manifest.enginePatches){let expectedEngine=git('show',BASE+':experiments/word-trails-next-v1.js');for(const patch of manifest.enginePatches){assert.equal(expectedEngine.split(patch.before).length-1,1);expectedEngine=expectedEngine.replace(patch.before,patch.after);}assert.equal(fs.readFileSync('experiments/word-trails-next-v1.js','utf8'),expectedEngine,'Only the two reviewed recovery patches may change the LIVE engine');}
const delegate="if(require('fs').existsSync('scripts/qa_live_reconciliation_scope.cjs')){require('./qa_live_reconciliation_scope.cjs');return;}\n";
assert.equal(fs.readFileSync('scripts/qa_live_family_scope.cjs','utf8'),git('show',BASE+':scripts/qa_live_family_scope.cjs').replace(delegate,'').replace("'use strict';\n","'use strict';\n"+delegate),'Historical assertions must remain verbatim');
for(const p of manifest.added)assert(fs.existsSync(p),'Missing candidate file: '+p);
assert(!fs.readFileSync('live-teaching-corrections-v1.js','utf8').includes('localStorage'),'Content adapter must not write saves');
console.log('PASS_RECONCILIATION_SCOPE',count,'production files unchanged; exact index/delegation boundaries; stage',manifest.stage);
