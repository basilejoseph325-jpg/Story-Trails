/* Pure Return/Mastery wallet plans; storage and native lives belong to the host. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./live-economy-extension-contract-v1.js'));else root.BULiveReturnEligibility=factory(root.BULiveEconomyContract);})(globalThis,function(C){'use strict';
 const FIELD='buJamesReturnState',SCHEMA='StoryTrailsReturnV1',MAX=20000;
 const products=Object.freeze({ruth:{cost:90,kind:'card'},daniel:{cost:130,kind:'card'},esther:{cost:150,kind:'card'},timothy:{cost:160,kind:'card'},scholar:{cost:100,kind:'profile'},royal:{cost:210,kind:'profile'},mastery:{cost:240,kind:'access'}});
 const milestones={3:25,5:50,10:110},surprises={7:69,17:89,35:125};
 const clone=x=>JSON.parse(JSON.stringify(x)),check=(ok,msg)=>{if(!ok)throw Error(msg)},number=(n,max=1000000000)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
 const object=o=>o!==null&&typeof o==='object'&&!Array.isArray(o),exact=(o,keys)=>object(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
 const list=(a,max,test)=>Array.isArray(a)&&a.length<=max&&new Set(a).size===a.length&&a.every(test),qid=x=>typeof x==='string'&&/^[a-z0-9]{1,16}$/.test(x),id=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(x);
 const achievement=x=>typeof x==='string'&&(/^(streak):(3|5|10)$/.test(x)||/^(surprise):(7|17|35)$/.test(x));
 function fresh(){return {schema:SCHEMA,v:1,pot:0,potVersion:0,chain:0,best:0,total:0,rewarded:[],achievements:[],banked:[],insurance:0,owned:[],profile:null,run:{id:null,attempted:[]},revision:0,dayMax:0,claimed:[],mastery:{active:false,id:null,session:null,day:0,passed:[],practice:false}};}
 function validate(s){
  check(exact(s,['schema','v','pot','potVersion','chain','best','total','rewarded','achievements','banked','insurance','owned','profile','run','revision','dayMax','claimed','mastery'])&&s.schema===SCHEMA&&s.v===1,'Invalid Return Challenge record');
  check(number(s.total,MAX)&&list(s.rewarded,MAX,qid)&&s.total===s.rewarded.length,'Invalid question reward history');
  check(number(s.chain,s.total)&&number(s.best,s.total)&&s.best>=s.chain,'Invalid Return Challenge streak');
  check(list(s.achievements,6,achievement),'Invalid achievement history');
  for(const a of s.achievements){const[k,n]=a.split(':');check((k==='streak'?s.best:s.total)>=Number(n),'Achievement has no supporting progress');}
  for(const n of [3,5,10])if(s.best>=n)check(s.achievements.includes('streak:'+n),'Missing earned streak receipt');
  for(const n of [7,17,35])if(s.total>=n)check(s.achievements.includes('surprise:'+n),'Missing earned surprise receipt');
  check(number(s.potVersion,s.total*2),'Invalid pot generation');
  const bonus=s.achievements.filter(x=>x.startsWith('streak:')).reduce((n,x)=>n+milestones[x.split(':')[1]],0);
  check(number(s.pot,s.total*40+bonus)&&number(s.insurance,20),'Invalid pot or insurance');
  check(list(s.banked,MAX,id)&&list(s.owned,7,x=>Object.hasOwn(products,x)),'Invalid purchase or bank history');
  check(s.profile===null||s.owned.includes(s.profile)&&products[s.profile]?.kind==='profile','Unowned profile');
  check(exact(s.run,['id','attempted'])&&(s.run.id===null||id(s.run.id))&&list(s.run.attempted,200,qid),'Invalid active question attempts');
  check(s.run.id!==null||s.run.attempted.length===0,'Missing question session');
  check(number(s.revision)&&number(s.dayMax,100000000)&&list(s.claimed,MAX,x=>number(x,s.dayMax)),'Invalid daily claim history');
  const m=s.mastery;check(exact(m,['active','id','session','day','passed','practice'])&&typeof m.active==='boolean'&&typeof m.practice==='boolean'&&(m.id===null||id(m.id))&&(m.session===null||id(m.session))&&number(m.day,s.dayMax)&&list(m.passed,5,qid),'Invalid Mastery progress');
  if(m.id!==null||s.claimed.length>0)check(s.owned.includes('mastery'),'Missing Mastery ownership');
  check(!m.active||(s.owned.includes('mastery')&&id(m.id)&&id(m.session)&&m.passed.length<5),'Invalid active Mastery');
  check(m.id!==null||(!m.active&&m.session===null&&m.passed.length===0),'Missing Mastery session');
  if(!m.active&&m.passed.length===5&&!m.practice)check(s.claimed.includes(m.day),'Missing completed Mastery claim');return s;
 }
 function state(w){C.validateWallet(w);return clone(w[FIELD]===undefined?fresh():validate(w[FIELD]));}
 function day(now=Date.now()){check(Number.isFinite(now)&&now>=0&&now<=8640000000000000,'Invalid device clock');return Math.floor(now/86400000);}
 function finish(w,s,delta=0,now=Date.now()){s.revision++;s.dayMax=Math.max(s.dayMax,day(now));const next=clone(w);check(Number.isSafeInteger(delta)&&number(next.coins+delta),'Not enough Insight Tokens or wallet limit reached');next.coins+=delta;next[FIELD]=validate(s);C.validateWallet(next);return next;}
 function eligibility(w,question){const key=C.hashQuestion(question),s=state(w);return {key,eligible:!w.earned.includes('trivia-answer-v383-'+key)&&!s.rewarded.includes(key)};}
 function answer(w,{question,correct,firstAttempt,nativeLives,sessionId,masteryId=null,now=Date.now()}){
  check(typeof correct==='boolean'&&typeof firstAttempt==='boolean'&&number(nativeLives,5)&&id(sessionId)&&(masteryId===null||id(masteryId)),'Invalid native answer context');
  const {key,eligible}=eligibility(w,question),s=state(w),m=s.mastery,d=day(now);
  const attached=m.id===masteryId&&m.session===sessionId,bound=m.active&&attached;
  if(s.run.id===sessionId&&s.run.attempted.includes(key))return {wallet:w,practice:true,reason:'attempt already handled',lifeCost:null};
  if(masteryId!==null&&!attached)return {wallet:w,practice:true,stale:true,reason:'Mastery session changed',lifeCost:null};
  if(!firstAttempt||(!bound&&(!eligible||nativeLives===0)))return {wallet:w,practice:true,reason:!eligible?'already rewarded':!firstAttempt?'retry':'free practice',lifeCost:null};
  if(s.run.id!==sessionId)s.run={id:sessionId,attempted:[]};
  if(s.run.attempted.includes(key))return {wallet:w,practice:true,reason:'attempt already handled',lifeCost:null};
  s.run.attempted.push(key);let masteryAward=0,masteryCompleted=false;
  if(bound){
   if(nativeLives===0||d<s.dayMax)m.practice=true;
   if(!correct)m.active=false;
   else if(!m.passed.includes(key)){
    m.passed.push(key);
    if(m.passed.length===5){m.active=false;masteryCompleted=true;m.day=d;if(!m.practice&&nativeLives>0&&d>=s.dayMax&&!s.claimed.includes(d)&&s.claimed.length<MAX){s.claimed.push(d);masteryAward=120;}else m.practice=true;}
   }
  }
  const questionEligible=eligible&&nativeLives>0;
  if(!questionEligible)return {wallet:finish(w,s,masteryAward,now),practice:true,masteryAward,masteryCompleted,lifeCost:correct?0:nativeLives>0?1:0};
  if(!correct){const insured=s.insurance>0&&(s.pot>0||s.chain>0);if(insured)s.insurance--;else{if(s.pot>0||s.chain>0)s.potVersion++;s.pot=0;s.chain=0;}return {wallet:finish(w,s,0,now),practice:false,insured,masteryAward:0,lifeCost:1};}
  s.rewarded.push(key);s.total++;s.chain++;s.best=Math.max(s.best,s.chain);
  const amount=10+Math.min(30,s.chain*4),mark='streak:'+s.chain,bonus=milestones[s.chain]&&!s.achievements.includes(mark)?milestones[s.chain]:0;
  if(bonus)s.achievements.push(mark);s.pot+=amount+bonus;s.potVersion++;
  const surprise='surprise:'+s.total,immediate=surprises[s.total]&&!s.achievements.includes(surprise)?surprises[s.total]:0;
  if(immediate)s.achievements.push(surprise);
  return {wallet:finish(w,s,immediate+masteryAward,now),practice:false,questionReward:amount,streakBonus:bonus,immediate,masteryAward,masteryCompleted,lifeCost:0};
 }
 function startMastery(w,{runId,sessionId,expectedRunId=null,expectedVersion,expectedRevision,bankConsent=false,restartConsent=false,resume=false,nativeLives,now=Date.now()}){
  check(id(runId)&&id(sessionId)&&number(nativeLives,5),'Invalid Mastery request');let s=state(w);check(s.owned.includes('mastery'),'Unlock Mastery once for 240 Insight Tokens.');
  if((s.mastery.id===runId||resume&&s.mastery.id===expectedRunId)&&s.mastery.session===sessionId)return {wallet:w,duplicate:true};
  check(s.revision===expectedRevision,'Return Challenge changed. Reopen its controls.');
  check(resume||!s.mastery.active||restartConsent,'Confirm before restarting unfinished Mastery.');
  check(s.mastery.id===expectedRunId,'Mastery changed. Reopen the current challenge.');
  check(s.potVersion===expectedVersion,'Your pot changed. Review it before starting Mastery.');
  const d=day(now),practice=nativeLives===0||d<s.dayMax||s.claimed.includes(d)||s.claimed.length>=MAX;
  if(resume){check(s.mastery.active,'This attempt ended. Start a new Mastery.');s.mastery={...s.mastery,session:sessionId,practice:s.mastery.practice||practice};}
  else{
   if(s.pot){check(bankConsent,'Bank your existing pot before starting Mastery.');w=bank(w,runId,expectedVersion,now).wallet;s=state(w);}
   s.mastery={active:true,id:runId,session:sessionId,day:d,passed:[],practice};
  }
  return {wallet:finish(w,s,0,now),duplicate:false};
 }
 function validateWallet(w){C.validateWallet(w);if(w[FIELD]!==undefined)validate(w[FIELD]);return w;}
 function protectRestore(incoming,before){
  const paid=Array.isArray(before?.earned)?before.earned.filter(x=>typeof x==='string'&&/^trivia-answer-v383-[a-z0-9]{1,16}$/.test(x)):[];
  check(paid.every(x=>Array.isArray(incoming?.earned)&&incoming.earned.includes(x)),'This backup would remove previously rewarded Trivia questions. Nothing changed. Use a newer complete backup.');
  if(before?.[FIELD]===undefined)return;let prior;try{prior=validate(before[FIELD]);}catch(_){return;}
  const history=prior.revision>0||prior.total>0||prior.owned.length>0||prior.claimed.length>0;
  if(!history)return;
  const after=incoming?.[FIELD];check(after!==undefined,'This backup predates your Return Challenge history. Nothing changed. Use a newer complete backup.');validate(after);
  check(after.revision>=prior.revision&&after.dayMax>=prior.dayMax,'This backup would roll back Return Challenge history or its daily clock. Nothing changed.');
  for(const key of ['rewarded','achievements','banked','owned','claimed'])check(prior[key].every(v=>after[key].includes(v)),'This backup is missing Return Challenge rewards or ownership. Nothing changed.');
  if(after.revision===prior.revision)check(JSON.stringify(after)===JSON.stringify(prior),'This backup conflicts with current Return Challenge history. Nothing changed.');
 }
 function bank(w,requestId,expectedVersion,now=Date.now()){check(id(requestId)&&number(expectedVersion),'Invalid bank request');const s=state(w);if(s.banked.includes(requestId)||s.pot===0)return {wallet:w,duplicate:true};if(expectedVersion!==s.potVersion)return {wallet:w,stale:true,duplicate:false};const amount=s.pot;s.pot=0;s.potVersion++;s.chain=0;s.banked.push(requestId);return {wallet:finish(w,s,amount,now),amount,duplicate:false};}
 function insure(w){const s=state(w);check(s.insurance<20,'Your Streak Insurance is already full. No tokens spent.');s.insurance++;return finish(w,s,-60);}
 function buy(w,product){check(Object.hasOwn(products,product),'This purchase is not available in this preparation candidate');const s=state(w);if(s.owned.includes(product))return {wallet:w,duplicate:true};s.owned.push(product);if(products[product].kind==='profile')s.profile=product;return {wallet:finish(w,s,-products[product].cost),duplicate:false};}
 function equip(w,product){const s=state(w);check(s.owned.includes(product)&&products[product]?.kind==='profile','Unlock this profile first');s.profile=product;return finish(w,s);}
 return Object.freeze({FIELD,SCHEMA,products,fresh,validate,state,eligibility,answer,bank,insure,buy,equip,startMastery,day,validateWallet,protectRestore,masteryStatus:'UTC_DAILY_PRACTICE_ELIGIBLE'});
});
