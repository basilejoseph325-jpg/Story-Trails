'use strict';
if(require('fs').existsSync('scripts/qa_live_return_scope.cjs')){require('./build_live_return.cjs');return;}
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict'),crypto=require('crypto');
const BASE='6be93a02e6baf4e60ad10dfaf4378b68f562288b',TAG='live-economy-stage4-20261204-v1';
const old=p=>cp.execFileSync('git',['show',BASE+':'+p],{encoding:'utf8',maxBuffer:40000000}),hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const patches=[],out={};function replace(p,from,to,label){let s=out[p]===undefined?old(p):out[p];assert.equal(s.split(from).length,2,'Unique patch '+label);out[p]=s.replace(from,to);patches.push({path:p,label,before:from,after:to});}
replace('index.html','<head>','<head><script src="live-economy-extension-contract-v1.js?v='+TAG+'"></script>','load pure schema before native saves');
replace('index.html','bu-platform-saves-v2.js?v=live-reading-backup-20261202-v1','bu-platform-saves-v2.js?v='+TAG,'native validator cache');
replace('index.html','</head><body>','<link rel="stylesheet" href="live-power-up-shop-v1.css?v='+TAG+'"><script defer src="live-power-up-shop-v1.js?v='+TAG+'"></script>\n</head><body>','approved Power-Up presentation');
replace('index.html',"function walletUpdate(){wallet.textContent='✦ '+ctx.economy.points.toLocaleString()+' Points   ● '+ctx.economy.coins.toLocaleString()+' Tokens';}","function walletUpdate(){wallet.textContent='✦ '+economy.points.toLocaleString()+' Points   ● '+economy.coins.toLocaleString()+' Tokens';}",'Trivia display reads current canonical wallet after purchases and rollback');
replace('index.html','  r.answered=true;r.selected=i;st.done=true;','  const previousSelection=r.selected;\n  r.answered=true;r.selected=i;st.done=true;','retain selection until reward durable');
replace('index.html',"  const earned=awardCandidate&&ctx.awardOnce('trivia-answer-v383-'+unique,awardCandidate,0,true)?awardCandidate:0;", "  const rewardKey='trivia-answer-v383-'+unique;\n  const earned=awardCandidate&&ctx.awardOnce(rewardKey,awardCandidate,0,true)?awardCandidate:0;\n  if(awardCandidate)bu3824RefreshWallet();\n  if(awardCandidate&&!economy.earned.includes(rewardKey)){r.answered=false;r.selected=previousSelection;st.done=false;toast('Your reward could not be saved. Please try again.');return;}",'require canonical native Trivia reward receipt');
const support=`function validateEconomyExtensions(wallet){
 if(wallet.buNativeBoostState===undefined)return;
 if(!window.BULiveEconomyContract)throw Error('Reload before saving Power-Up inventory.');
 window.BULiveEconomyContract.validateWallet(wallet);
}
function economyHistory(state){return state&&((state.stars||0)>0||Object.values(state.inventory||{}).some(n=>n>0)||(state.lenses||[]).length>0||state.quizId!==null&&state.quizId!==undefined||Object.keys(state.effects||{}).length>0);}
function protectEconomyRestore(incoming,previous){
 const before=getJson(previous[WALLETS[0]]||previous[WALLETS[1]]||''),after=getJson(incoming[WALLETS[0]]||incoming[WALLETS[1]]||'');
 if(!after||!before?.buNativeBoostState||after.buNativeBoostState!==undefined)return;
 try{validateEconomyExtensions(before)}catch(_){return;}// Valid backups may repair corrupted current metadata.
 if(economyHistory(before.buNativeBoostState))throw Error('This older backup does not include your current Power-Up purchases or usage. Nothing was changed. Restore a complete newer backup instead.');
}
`;
replace('bu-platform-saves-v2.js','function nativeData(data){',support+'function nativeData(data){','bounded optional extension validators');
replace('bu-platform-saves-v2.js',"  if(w.liveSharedWallet){", "  validateEconomyExtensions(w);\n  if(w.buNativeBoostState!==undefined&&(!Object.hasOwn(data.keys,WALLETS[0])||!Object.hasOwn(data.keys,WALLETS[1])||data.keys[WALLETS[0]]!==data.keys[WALLETS[1]]))throw Error('Power-Up backups require matching complete wallet copies.');\n  if(w.liveSharedWallet){",'validate stock and paired backup records');
replace('bu-platform-saves-v2.js'," if(getJson(state.keys[WALLETS[0]]||'')?.liveSharedWallet)state.keys[WALLETS[1]]=state.keys[WALLETS[0]];", " const primaryWallet=getJson(state.keys[WALLETS[0]]||'');\n if(primaryWallet?.liveSharedWallet||primaryWallet?.buNativeBoostState!==undefined)state.keys[WALLETS[1]]=state.keys[WALLETS[0]];",'export authoritative matching extension recovery copy');
replace('bu-platform-saves-v2.js',' const existing=currentSnapshot();',' const existing=currentSnapshot();\n protectEconomyRestore(c.keys,existing.keys);','preflight prevents partial restoration of owned consumables');
replace('bu-platform-saves-v2.js',' const wallet=getJson(after);if(!wallet||!safeNum(wallet.coins)||!Number.isSafeInteger(wallet.points))throw Error(\'Invalid native wallet.\');'," const wallet=getJson(after);if(!wallet||!safeNum(wallet.coins)||!Number.isSafeInteger(wallet.points))throw Error('Invalid native wallet.');\n validateEconomyExtensions(wallet);",'validate before native wallet transaction');
replace('bu-platform-saves-v2.js','  const previous=currentSnapshot(),next=protectedNative(c.keys,previous.keys);','  const previous=currentSnapshot();protectEconomyRestore(c.keys,previous.keys);\n  const next=protectedNative(c.keys,previous.keys);','revalidate extension preservation inside restore lock');
const check=process.argv.includes('--check');for(const[p,s]of Object.entries(out)){if(check)assert.equal(fs.readFileSync(p,'utf8'),s,p);else fs.writeFileSync(p,s);}
if(!check)fs.writeFileSync('docs/stage4/build-manifest.json',JSON.stringify({baseline:BASE,patches,files:Object.fromEntries(Object.entries(out).map(([p,s])=>[p,hash(s)]))},null,2)+'\n');
console.log('PASS_STAGE4_BUILD',check?'verified':'written',patches.length,'bounded native patches');
