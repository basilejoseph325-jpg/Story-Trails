'use strict';
// Reproducible selective build from immutable LIVE, never a TEST tree copy.
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict'),acorn=require('acorn'),crypto=require('crypto');
const BASE='cd8c83ded288afed121ef9d3e68dda745858bdf2',TAG='live-story-stage3-20261204-v1';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex'),old=p=>cp.execFileSync('git',['show',BASE+':'+p],{encoding:'utf8',maxBuffer:40000000});
const artifactRaw=fs.readFileSync('docs/stage3/editorial/approved-content.json','utf8');assert.equal(hash(artifactRaw),'aa900933d3210a673d0cd6f1be4268114a754dc18c04c4ff30c0bccc6dfdf505');
const content=JSON.parse(artifactRaw),recipe=JSON.parse(fs.readFileSync('scripts/stage3/engine-recipes.json'));assert.equal(recipe.baseline,BASE);
const files=Array.from({length:5},(_,i)=>'bible_unfolded_core_part'+(i+1)+'.js');
const original=files.map(old),lines=original.map(s=>s.split('\n').find(l=>/^window\.__BU_STAGE41_CORE_PARTS__\[\d\] = /.test(l)));
const parts=lines.map(l=>JSON.parse(l.slice(l.indexOf(' = ')+3).replace(/;$/,''))),source=parts.join(''),ast=acorn.parse(source,{ecmaVersion:'latest'}),edits=[],insertions=new Map();
const emit=(start,end,text,label)=>edits.push({start,end,text,label});
const key=p=>p.key.type==='Identifier'?p.key.name:p.key.value;
const roots={};for(const n of ast.body){if(n.type==='VariableDeclaration')for(const d of n.declarations)if(d.id.type==='Identifier'&&['ObjectExpression','ArrayExpression'].includes(d.init?.type))(roots[d.id.name]||=[]).push(d.init);
 if(n.type==='ExpressionStatement'){const e=n.expression;if(e?.type==='CallExpression'&&e.callee?.type==='MemberExpression'&&e.callee.object.name==='Object'&&e.callee.property.name==='assign'&&e.arguments[0]?.type==='Identifier'&&e.arguments[1]?.type==='ObjectExpression')(roots[e.arguments[0].name]||=[]).push(e.arguments[1]);}}
function step(node,k){if(node.type==='ArrayExpression')return node.elements[Number(k)];if(node.type==='ObjectExpression')return node.properties.find(p=>key(p)===k)?.value;throw Error('Not a data container '+node.type);}
function dataRoot(bank,path){if(bank==='GENESIS_BEATS')bank='BEATS';const rr=roots[bank];assert(rr,'No data bank '+bank);return rr.slice().reverse().find(n=>step(n,path[0])!==undefined)||rr[0];}
function insert(parent,k,value,label){let pos=parent.end-1;const entries=parent.type==='ArrayExpression'?parent.elements:parent.properties;const tail=entries.length?source.slice(entries.at(-1).end,pos).trim():'';const prefix=entries.length&&!tail.endsWith(',')?',':'';const text=(parent.type==='ObjectExpression'?JSON.stringify(k)+':':'')+JSON.stringify(value);const row=insertions.get(pos)||{prefix,values:[],label};row.values.push(text);insertions.set(pos,row);}
function setField(bank,path,value,label){const pp=path.split('/').slice(1).map(k=>k.replace(/~1/g,'/').replace(/~0/g,'~'));let node=dataRoot(bank,pp);for(const k of pp.slice(0,-1)){node=step(node,k);assert(node,'Missing parent '+bank+path);}const k=pp.at(-1),leaf=step(node,k);if(leaf)emit(leaf.start,leaf.end,JSON.stringify(value),label);else insert(node,k,value,label);}
function get(value,path){for(const k of path)value=value?.[k];return value;}
const planned=new Map();
for(const item of content.items)for(const row of item.changedFields){let value;
 if(row.bank==='BU3857_DATA')value=get(item.candidate.discovery,row.path.split('/').slice(4));
 else if(row.bank==='BU_HQ_WORDS')value=get(item.candidate.wordWheel,row.path.split('/').slice(2));
 else value=get(item.candidate,row.path.split('/').slice(2));
 assert.notEqual(value,undefined,'Missing approved value '+row.bank+row.path);planned.set(row.bank+row.path,{bank:row.bank,path:row.path,value});}
for(const row of content.chapterEndingChanges)planned.set(row.bank+row.path,{bank:row.bank,path:row.path,value:row.test});
for(const correction of content.rootCorrections)if(correction.bank!=='BU28_STORY_HINTS')planned.set(correction.bank+correction.path,{bank:correction.bank,path:correction.path,value:correction.afterCandidate});
for(const row of planned.values()){
 // These effective hints are produced by the keyed map immediately after the banks.
 if(row.bank.endsWith('_BEATS')&&row.path.endsWith('/hint'))continue;
 setField(row.bank,row.path,row.value,'content:'+row.bank+row.path);
}
const map=Object.fromEntries(content.newContextHintMaps.map(r=>[r.path.slice(1),r.test]));const mapNode=roots.BU28_STORY_HINTS[0];emit(mapNode.start,mapNode.end,JSON.stringify(map),'content:keyed-hints');
for(const p of recipe.functions){const n=ast.body.filter(n=>n.type==='FunctionDeclaration'&&n.id.name===p.name).at(-1);assert(n,p.name);assert.equal(source.slice(n.start,n.end),p.before,p.name+' baseline');emit(n.start,n.end,p.after,'engine:'+p.name);}
for(const p of recipe.statements){const start=source.indexOf(p.before);assert(start>=0,p.label);assert.equal(source.indexOf(p.before,start+1),-1,'Ambiguous '+p.label);emit(start,start+p.before.length,p.after,'engine:'+p.label);}
for(const [pos,x]of insertions)emit(pos,pos,x.prefix+x.values.join(','),x.label);
edits.sort((a,b)=>a.start-b.start||a.end-b.end);for(let i=1;i<edits.length;i++)assert(edits[i-1].end<=edits[i].start,'Overlapping patches '+edits[i-1].label+'/'+edits[i].label);
let rebuilt=source;for(const e of edits.slice().reverse())rebuilt=rebuilt.slice(0,e.start)+e.text+rebuilt.slice(e.end);acorn.parse(rebuilt,{ecmaVersion:'latest'});
// Keep original transport boundaries; only the chunks containing reviewed spans change.
const rebuiltParts=[];let offset=0;for(const part of parts){const end=offset+part.length;let next=part;for(const e of edits.filter(e=>e.start>=offset&&e.start<end).reverse()){assert(e.end<=end,'Patch crosses transport boundary: '+e.label);next=next.slice(0,e.start-offset)+e.text+next.slice(e.end-offset);}rebuiltParts.push(next);offset=end;}assert.equal(rebuiltParts.join(''),rebuilt);
const output={};for(let i=0;i<5;i++)output[files[i]]=original[i].replace(lines[i],lines[i].slice(0,lines[i].indexOf(' = ')+3)+JSON.stringify(rebuiltParts[i])+';');
let html=old('index.html');for(const patch of recipe.indexScripts){assert(html.includes(patch.before),'Missing exact index script '+patch.id);html=html.replace(patch.before,patch.after);}
let coreTags=0;html=html.replace(/<script src="bible_unfolded_core_part([1-5])\.js(?:\?[^\"]*)?"><\/script>/g,(_,n)=>{coreTags++;return '<script src="bible_unfolded_core_part'+n+'.js?v='+TAG+'"></script>'});assert.equal(coreTags,5);
html=html.replace('journey-progress-caption.js?v=live-recovery-resume-20261202-v1','journey-progress-caption.js?v='+TAG);
html=html.replace('<script defer src="journey-progress-caption.js','<link rel="stylesheet" href="story-adventure-assistance.css?v='+TAG+'">\n<script defer src="journey-progress-caption.js');output['index.html']=html;
let journey=old('journey-progress-caption.js');assert(journey.includes('story-chapter-complete-v2-test.js?v='));journey=journey.replace(/story-chapter-complete-v2-test\.js\?v=[^'"\s]+/g,'story-chapter-complete-v2-test.js?v='+TAG).replace('story-adventure-release-compat.js?v=genesis13-14-current-v1','story-adventure-release-compat.js?v='+TAG);output['journey-progress-caption.js']=journey;
let endings=old('story-chapter-complete-v2-test.js');endings=endings.replace("book==='GENESIS'&&number>=7&&number<=9","book==='GENESIS'&&number>=7&&number<=11").replace('const src=BU_GENESIS_SCENE_ART[key];',"const src=BU_GENESIS_SCENE_ART[key]||\n      (typeof BU_EP10_SCENE_ART!=='undefined'&&BU_EP10_SCENE_ART[key])||\n      (typeof BU_EP11_SCENE_ART!=='undefined'&&BU_EP11_SCENE_ART[key]);");output['story-chapter-complete-v2-test.js']=endings;
let compat=old('story-adventure-release-compat.js');const marker='  if(button){\n   button.hidden=!modern;';assert(compat.includes(marker));compat=compat.replace(marker,"  if(button){\n   // The reconciled core owns older Story restart handlers; retain those.\n   if(!modern&&['play','bu3857-screen'].includes(drawerReturn))return result;\n   button.hidden=!modern;");output['story-adventure-release-compat.js']=compat;
output['story-adventure-assistance.css']='/* Purchased-letter marks only; locked sizing, themes and input are unchanged. */\n#play #wheel .tile.bu-story-guided-letter:not(.chosen),\n#bu3857-screen #buhq-wheel .buhq-letter.bu-story-guided-letter:not(.picked){outline:3px solid #fff2bf!important;outline-offset:2px}\n';
const check=process.argv.includes('--check');for(const[p,s]of Object.entries(output)){if(check)assert.equal(fs.readFileSync(p,'utf8'),s,'Rebuild mismatch '+p);else fs.writeFileSync(p,s);}
const report={baseline:BASE,editorialArtifactSha256:hash(artifactRaw),coreBeforeSha256:hash(source),coreAfterSha256:hash(rebuilt),patches:edits.map(({text,...e})=>({...e,afterLength:text.length,afterSha256:hash(text)})),files:Object.fromEntries(Object.entries(output).map(([p,s])=>[p,hash(s)]))};
if(!check){fs.writeFileSync('docs/stage3/build-manifest.json',JSON.stringify(report,null,2)+'\n');fs.writeFileSync('/tmp/stage3-candidate-core.js',rebuilt);}
console.log('PASS_STORY_STAGE3_REBUILD',check?'verified':'written',edits.length,'bounded source patches;',content.items.length,'reviewed contexts;',Object.keys(output).length,'runtime files');
