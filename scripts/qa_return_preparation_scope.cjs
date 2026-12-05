'use strict';
if(require('fs').existsSync('scripts/qa_live_return_scope.cjs')){require('./qa_live_return_scope.cjs');return;}
const cp=require('child_process'),fs=require('fs'),assert=require('assert/strict');
const BASE='d7dd8b51e79c2b04dc1884b821ac0d84e417f00b',git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',maxBuffer:30000000});
const allowed=new Set(['return-challenge-eligibility-core-v1.js','scripts/qa_return_eligibility_model.cjs','scripts/qa_return_preparation_scope.cjs','.github/workflows/qa-return-eligibility-preparation.yml','docs/return-challenge/ELIGIBILITY_AND_REVIEW.md']);
for(const p of [...git('diff','--name-only',BASE).trim().split('\n'),...git('ls-files','--others','--exclude-standard').trim().split('\n')].filter(Boolean))assert(allowed.has(p),'Outside unactivated Return preparation '+p);
const baseline=git('ls-tree','-r','--name-only',BASE).trim().split('\n');for(const p of baseline)assert.equal(git('hash-object',p).trim(),git('rev-parse',BASE+':'+p).trim(),'Production file modified '+p);
assert(!fs.readFileSync('index.html','utf8').includes('return-challenge-eligibility-core-v1.js'),'Unapproved activation');
const source=fs.readFileSync('return-challenge-eligibility-core-v1.js','utf8');assert(!/localStorage|sessionStorage|saveEconomy|setItem|document\./.test(source),'Preparation must not write game data or install UI');
console.log('PASS_RETURN_PREPARATION_SCOPE',baseline.length,'production files unchanged; no activation or storage writes');
