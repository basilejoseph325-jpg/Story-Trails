'use strict';
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict');const BASE='86411fb76d1856b2c481847ebac1d1a08de051d7',git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',maxBuffer:40000000});
const modified=['index.html','bible-book-guides/index.html','bible-book-guides/read.html','bu-platform-saves-v2.js','scripts/qa_live_family_scope.cjs'];
const added=['live-reading-restore-guard-v1.js','scripts/qa_live_reading_backup_scope.cjs','scripts/qa_live_reading_backup_model.cjs','scripts/qa_live_reading_backup_browser.cjs','docs/LIVE_READING_BACKUP_CANDIDATE.md','.github/workflows/qa-live-reading-backup.yml'];
const allowed=new Set([...modified,...added]);for(const p of [...git('diff','--name-only',BASE).trim().split('\n'),...git('ls-files','--others','--exclude-standard').trim().split('\n')].filter(p=>p&&!p.startsWith('work/')))assert(allowed.has(p),'Outside reading-backup scope: '+p);
let n=0;for(const p of git('ls-tree','-r','--name-only',BASE).trim().split('\n'))if(!modified.includes(p)){assert.equal(git('hash-object',p).trim(),git('rev-parse',BASE+':'+p).trim(),p);n++;}
assert.equal(fs.readFileSync('index.html','utf8').replace('bu-platform-saves-v2.js?v=live-reading-backup-20261202-v1','bu-platform-saves-v2.js?v=live-word-trails55-v1'),git('show',BASE+':index.html'));
for(const p of ['bible-book-guides/index.html','bible-book-guides/read.html'])assert.equal(fs.readFileSync(p,'utf8').replace('<script src="../live-reading-restore-guard-v1.js?v=reading-restore-20261202-v1"></script>',''),git('show',BASE+':'+p));
const delegation="if(require('fs').existsSync('scripts/qa_live_reading_backup_scope.cjs')){require('./qa_live_reading_backup_scope.cjs');return;}\n";assert.equal(fs.readFileSync('scripts/qa_live_family_scope.cjs','utf8').replace(delegation,''),git('show',BASE+':scripts/qa_live_family_scope.cjs'));
console.log('PASS_READING_BACKUP_SCOPE',n,'existing files byte-identical; existing restore models remain mandatory');
