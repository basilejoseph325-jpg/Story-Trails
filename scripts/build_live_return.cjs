'use strict';
if(require('fs').existsSync('scripts/qa_live_stage5_scope.cjs')){require('./build_live_stage5.cjs');return;}
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict'),crypto=require('crypto');
const BASE='d7dd8b51e79c2b04dc1884b821ac0d84e417f00b',TAG='live-return-stage4b-20261205-v1',out={},patches=[];
const old=p=>cp.execFileSync('git',['show',BASE+':'+p],{encoding:'utf8',maxBuffer:40000000}),hash=s=>crypto.createHash('sha256').update(s).digest('hex');
function replace(p,a,b,label){const s=out[p]??old(p);assert.equal(s.split(a).length,2,'Unique Return patch '+label);out[p]=s.replace(a,b);patches.push({path:p,label,before:a,after:b});}
replace('index.html','<head><script src="live-economy-extension-contract-v1.js?v=live-economy-stage4-20261204-v1"></script>','<head><script src="live-economy-extension-contract-v1.js?v=live-economy-stage4-20261204-v1"></script><script src="return-challenge-eligibility-core-v1.js?v='+TAG+'"></script>','load Return contract before native recovery');
replace('index.html','bu-platform-saves-v2.js?v=live-economy-stage4-20261204-v1','bu-platform-saves-v2.js?v='+TAG,'coordinator cache');
replace('index.html','trivia-lives-live-v1.js?v=nov11-live-1','trivia-lives-live-v1.js?v='+TAG,'native lives adapter cache');
replace('index.html','</head><body>','<link rel="stylesheet" href="live-return-challenge-v1.css?v='+TAG+'"><script defer src="live-return-challenge-v1.js?v='+TAG+'"></script>\n</head><body>','native Return presentation');
const validate=`function validateEconomyExtensions(wallet){
 if(wallet.buNativeBoostState!==undefined){
  if(!window.BULiveEconomyContract)throw Error('Reload before saving Power-Up inventory.');
  window.BULiveEconomyContract.validateWallet(wallet);
 }
 if(wallet.buJamesReturnState!==undefined){
  if(!window.BULiveReturnEligibility)throw Error('Reload before saving Return Challenge progress.');
  window.BULiveReturnEligibility.validateWallet(wallet);
 }
}`;
replace('bu-platform-saves-v2.js',old('bu-platform-saves-v2.js').slice(old('bu-platform-saves-v2.js').indexOf('function validateEconomyExtensions('),old('bu-platform-saves-v2.js').indexOf('function economyHistory(')),validate+'\n','strict independent financial extension validation');
const guard=`function protectEconomyRestore(incoming,previous){
 const before=getJson(previous[WALLETS[0]]||previous[WALLETS[1]]||''),after=getJson(incoming[WALLETS[0]]||incoming[WALLETS[1]]||'');
 if(!after)return;// A partial native restore that does not replace the wallet keeps it intact.
 if(before?.buNativeBoostState&&after.buNativeBoostState===undefined){
  let valid=false;try{window.BULiveEconomyContract.validateWallet(before);valid=true;}catch(_){}
  if(valid&&economyHistory(before.buNativeBoostState))throw Error('This older backup does not include your current Power-Up purchases or usage. Nothing was changed. Restore a complete newer backup instead.');
 }
 const returnHistory=before?.buJamesReturnState!==undefined||after.buJamesReturnState!==undefined||(Array.isArray(before?.earned)&&before.earned.some(x=>typeof x==='string'&&/^trivia-answer-v383-[a-z0-9]{1,16}$/.test(x)));
 if(returnHistory){
  if(!window.BULiveReturnEligibility)throw Error('Reload before restoring Return Challenge history.');
  window.BULiveReturnEligibility.protectRestore(after,before);
 }
}`;
replace('bu-platform-saves-v2.js',old('bu-platform-saves-v2.js').slice(old('bu-platform-saves-v2.js').indexOf('function protectEconomyRestore('),old('bu-platform-saves-v2.js').indexOf('function nativeData(')),guard+'\n','preserve reward/claim/ownership/clock history in preflight and under lock');
replace('bu-platform-saves-v2.js',"if(w.buNativeBoostState!==undefined&&(!Object.hasOwn", "if((w.buNativeBoostState!==undefined||w.buJamesReturnState!==undefined)&&(!Object.hasOwn",'require paired complete Return backups');
replace('bu-platform-saves-v2.js',"Power-Up backups require matching complete wallet copies.","Power-Up and Return backups require matching complete wallet copies.",'clear incomplete-backup explanation');
replace('bu-platform-saves-v2.js',"primaryWallet?.buNativeBoostState!==undefined)","primaryWallet?.buNativeBoostState!==undefined||primaryWallet?.buJamesReturnState!==undefined)",'export matching canonical Return recovery copy');
replace('trivia-lives-live-v1.js',"const available=()=>typeof economy!=='undefined'&&typeof bu3824RefreshWallet==='function'&&typeof saveEconomy==='function';", "const available=()=>typeof economy!=='undefined'&&typeof bu3824RefreshWallet==='function'&&typeof saveEconomy==='function'&&window.BULiveWalletSession?.writable()&&window.BULiveInsightBridge?.prepare().ok;",'canonical writer required for lives and Return');
replace('trivia-lives-live-v1.js','const action=change({...prior});','const action=change({...prior},economy);','plan against one refreshed wallet and lives snapshot');
replace('trivia-lives-live-v1.js',"  if(cost)economy.coins-=cost;\n  economy[FIELD]=action.next;\n  if(!saveEconomy()){restoreBefore(before);return {ok:false,reason:'Could not save. No tokens charged'};}", "  const nextWallet=JSON.parse(JSON.stringify(action.wallet||economy));\n  if(cost)nextWallet.coins-=cost;\n  nextWallet[FIELD]=action.next;\n  if(JSON.stringify(nextWallet)===before)return {ok:true,state:action.next,cost};\n  economy=nextWallet;\n  if(!saveEconomy()){bu3824RefreshWallet();if(typeof updateWallet==='function')updateWallet();return {ok:false,reason:'Could not save. No tokens charged'};}",'commit lives/pot/prize/receipts together; retain authoritative failure recovery');
replace('index.html','live-power-up-shop-v1.js?v=live-economy-stage4-20261204-v1','live-power-up-shop-v1.js?v='+TAG,'Power-Up capture guard cache');
replace('live-power-up-shop-v1.js','function onCapture(e){const b=',"function onCapture(e){if(window.__buStoryWheelGuard?.ignoreClick&&e.detail>0)return;const b=",'ignore touch compatibility clicks before Shield consumption');
replace('trivia-lives-live-v1.js','function answerCapture(e){',"function answerCapture(e){\n if(window.__buStoryWheelGuard?.ignoreClick&&e.detail>0){window.__buStoryWheelGuard.ignoreClick=false;e.preventDefault();e.stopImmediatePropagation();e.stopPropagation();return;}",'consume suppressed compatibility clicks before any life or Return side effect');
replace('bu-platform-saves-v2.js','function saveFailure(){',"function saveFailure(scope='native'){",'identify wallet-only versus unrelated save errors');
replace('bu-platform-saves-v2.js',"  el.textContent='Progress could not be saved on this device.","  el.dataset.failureScope=el.dataset.failureScope==='native'||scope==='native'?'native':'wallet';\n  el.textContent='Progress could not be saved on this device.",'retain error provenance in the existing safety banner');
replace('bu-platform-saves-v2.js',"try{exact(TRANSACTION,null)}catch(_){}return true;","try{exact(TRANSACTION,null)}catch(_){}\n  try{const notice=document.getElementById('bu-save-health');if(read(TRANSACTION)===null&&read(WALLETS[0])===after&&read(WALLETS[1])===after&&notice?.dataset?.failureScope==='wallet')notice.remove();}catch(_){}\n  return true;",'clear only a wallet-owned warning after verified paired recovery');
replace('bu-platform-saves-v2.js',"}catch(error){recoverTransaction();saveFailure();throw error;}","}catch(error){recoverTransaction();saveFailure('wallet');throw error;}",'wallet failure status remains visible until actual recovery');
const hook=` const provider=window.BULiveReturnChallenge;
 if(provider?.beforeNativeAnswer){
  const result=provider.beforeNativeAnswer({quiz,item,pick:i,commit:transact});
  if(!result?.ok){e.preventDefault();e.stopImmediatePropagation();e.stopPropagation();return;}
  lastKey=key;lastShown='';setTimeout(render,90);return;
 }
 lastKey=key;
 // No deduction for correct answers; keep original native scoring/feedback.`;
replace('trivia-lives-live-v1.js',' lastKey=key;\n // No deduction for correct answers; keep original native scoring/feedback.',hook,'Return first-attempt adapter after Shield and before native answer completion');
const check=process.argv.includes('--check');for(const[p,s]of Object.entries(out)){if(check)assert.equal(fs.readFileSync(p,'utf8'),s,p);else fs.writeFileSync(p,s);}
if(!check)fs.writeFileSync('docs/return-challenge/build-manifest.json',JSON.stringify({baseline:BASE,patches,files:Object.fromEntries(Object.entries(out).map(([p,s])=>[p,hash(s)]))},null,2)+'\n');
console.log('PASS_RETURN_BUILD',check?'verified':'written',patches.length,'bounded native patches');
