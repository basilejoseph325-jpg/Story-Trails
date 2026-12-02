'use strict';
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict');
const BASE='86411fb76d1856b2c481847ebac1d1a08de051d7';
const git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',maxBuffer:40000000});
const manifest=JSON.parse(fs.readFileSync('docs/LIVE_RECONCILIATION_SCOPE.json','utf8'));assert.equal(manifest.baseline,BASE);
const allowed=new Set([...manifest.modified,...manifest.added]);const changed=[...git('diff','--name-only',BASE).trim().split('\n'),...git('ls-files','--others','--exclude-standard').trim().split('\n')].filter(Boolean).filter(p=>!p.startsWith('work/'));
for(const p of changed)assert(allowed.has(p),'Outside staged candidate: '+p);
let count=0;for(const p of git('ls-tree','-r','--name-only',BASE).trim().split('\n'))if(!manifest.modified.includes(p)){assert.equal(git('hash-object',p).trim(),git('rev-parse',BASE+':'+p).trim(),'Production file changed: '+p);count++;}
const entry='<script defer src="live-teaching-corrections-v1.js?v=teaching-20261202-v1"></script>\n';
assert.equal(fs.readFileSync('index.html','utf8').replace(entry,''),git('show',BASE+':index.html'),'Only reviewed teaching loader may alter index');
const delegate="if(require('fs').existsSync('scripts/qa_live_reconciliation_scope.cjs')){require('./qa_live_reconciliation_scope.cjs');return;}\n";
assert.equal(fs.readFileSync('scripts/qa_live_family_scope.cjs','utf8').replace(delegate,''),git('show',BASE+':scripts/qa_live_family_scope.cjs'),'Historical assertions must remain verbatim');
for(const p of manifest.added)assert(fs.existsSync(p),'Missing candidate file: '+p);
assert(!fs.readFileSync('live-teaching-corrections-v1.js','utf8').includes('localStorage'),'Content adapter must not write saves');
console.log('PASS_RECONCILIATION_SCOPE',count,'production files unchanged; exact index/delegation boundaries; stage',manifest.stage);
