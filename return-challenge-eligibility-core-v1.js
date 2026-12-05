/* Preparation only: pure Return Challenge plans; NOT loaded by the game. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./live-economy-extension-contract-v1.js'));else root.BULiveReturnEligibility=factory(root.BULiveEconomyContract);})(globalThis,function(C){'use strict';
 const FIELD='buJamesReturnState',SCHEMA='StoryTrailsReturnV1',MAX=20000;
 const products=Object.freeze({ruth:{cost:90,kind:'card'},daniel:{cost:130,kind:'card'},esther:{cost:150,kind:'card'},timothy:{cost:160,kind:'card'},scholar:{cost:100,kind:'profile'},royal:{cost:210,kind:'profile'}});
 const milestones={3:25,5:50,10:110},surprises={7:69,17:89,35:125};
 const clone=x=>JSON.parse(JSON.stringify(x)),check=(ok,msg)=>{if(!ok)throw Error(msg)},number=(n,max=1000000000)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
 const object=o=>o!==null&&typeof o==='object'&&!Array.isArray(o),exact=(o,keys)=>object(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
 const list=(a,max,test)=>Array.isArray(a)&&a.length<=max&&new Set(a).size===a.length&&a.every(test),qid=x=>typeof x==='string'&&/^[a-z0-9]{1,16}$/.test(x),id=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(x);
 const achievement=x=>typeof x==='string'&&(/^(streak):(3|5|10)$/.test(x)||/^(surprise):(7|17|35)$/.test(x));
 function fresh(){return {schema:SCHEMA,v:1,pot:0,potVersion:0,chain:0,best:0,total:0,rewarded:[],achievements:[],banked:[],insurance:0,owned:[],profile:null,run:{id:null,attempted:[]}};}
 function validate(s){
  check(exact(s,['schema','v','pot','potVersion','chain','best','total','rewarded','achievements','banked','insurance','owned','profile','run'])&&s.schema===SCHEMA&&s.v===1,'Invalid Return Challenge record');
  check(number(s.total,MAX)&&list(s.rewarded,MAX,qid)&&s.total===s.rewarded.length,'Invalid question reward history');
  check(number(s.chain,s.total)&&number(s.best,s.total)&&s.best>=s.chain,'Invalid Return Challenge streak');
  check(list(s.achievements,6,achievement),'Invalid achievement history');
  for(const a of s.achievements){const[k,n]=a.split(':');check((k==='streak'?s.best:s.total)>=Number(n),'Achievement has no supporting progress');}
  for(const n of [3,5,10])if(s.best>=n)check(s.achievements.includes('streak:'+n),'Missing earned streak receipt');
  for(const n of [7,17,35])if(s.total>=n)check(s.achievements.includes('surprise:'+n),'Missing earned surprise receipt');
  check(number(s.potVersion,s.total*2),'Invalid pot generation');
  const bonus=s.achievements.filter(x=>x.startsWith('streak:')).reduce((n,x)=>n+milestones[x.split(':')[1]],0);
  check(number(s.pot,s.total*40+bonus)&&number(s.insurance,20),'Invalid pot or insurance');
  check(list(s.banked,MAX,id)&&list(s.owned,6,x=>Object.hasOwn(products,x)),'Invalid purchase or bank history');
  check(s.profile===null||s.owned.includes(s.profile)&&products[s.profile]?.kind==='profile','Unowned profile');
  check(exact(s.run,['id','attempted'])&&(s.run.id===null||id(s.run.id))&&list(s.run.attempted,200,qid),'Invalid active question attempts');
  check(s.run.id!==null||s.run.attempted.length===0,'Missing question session');return s;
 }
 function state(w){C.validateWallet(w);return clone(w[FIELD]===undefined?fresh():validate(w[FIELD]));}
 function finish(w,s,delta=0){const next=clone(w);check(Number.isSafeInteger(delta)&&number(next.coins+delta),'Not enough Insight Tokens or wallet limit reached');next.coins+=delta;next[FIELD]=validate(s);C.validateWallet(next);return next;}
 function eligibility(w,question){const key=C.hashQuestion(question),s=state(w);return {key,eligible:!w.earned.includes('trivia-answer-v383-'+key)&&!s.rewarded.includes(key)};}
 function answer(w,{question,correct,firstAttempt,nativeLives,sessionId}){
  check(typeof correct==='boolean'&&typeof firstAttempt==='boolean'&&number(nativeLives,5)&&id(sessionId),'Invalid native answer context');
  const {key,eligible}=eligibility(w,question),s=state(w);
  if(!eligible||!firstAttempt||nativeLives===0)return {wallet:w,practice:true,reason:!eligible?'already rewarded':!firstAttempt?'retry':'free practice',lifeCost:null};
  if(s.run.id!==sessionId)s.run={id:sessionId,attempted:[]};
  if(s.run.attempted.includes(key))return {wallet:w,practice:true,reason:'attempt already handled',lifeCost:null};
  s.run.attempted.push(key);
  if(!correct){const insured=s.insurance>0&&(s.pot>0||s.chain>0);if(insured)s.insurance--;else{if(s.pot>0||s.chain>0)s.potVersion++;s.pot=0;s.chain=0;}return {wallet:finish(w,s),practice:false,insured,lifeCost:1};}
  s.rewarded.push(key);s.total++;s.chain++;s.best=Math.max(s.best,s.chain);
  const amount=10+Math.min(30,s.chain*4),mark='streak:'+s.chain,bonus=milestones[s.chain]&&!s.achievements.includes(mark)?milestones[s.chain]:0;
  if(bonus)s.achievements.push(mark);s.pot+=amount+bonus;s.potVersion++;
  const surprise='surprise:'+s.total,immediate=surprises[s.total]&&!s.achievements.includes(surprise)?surprises[s.total]:0;
  if(immediate)s.achievements.push(surprise);
  return {wallet:finish(w,s,immediate),practice:false,questionReward:amount,streakBonus:bonus,immediate,lifeCost:0};
 }
 function bank(w,requestId,expectedVersion){check(id(requestId)&&number(expectedVersion),'Invalid bank request');const s=state(w);if(s.banked.includes(requestId)||s.pot===0)return {wallet:w,duplicate:true};if(expectedVersion!==s.potVersion)return {wallet:w,stale:true,duplicate:false};const amount=s.pot;s.pot=0;s.potVersion++;s.chain=0;s.banked.push(requestId);return {wallet:finish(w,s,amount),amount,duplicate:false};}
 function insure(w){const s=state(w);check(s.insurance<20,'Your Streak Insurance is already full. No tokens spent.');s.insurance++;return finish(w,s,-60);}
 function buy(w,product){check(Object.hasOwn(products,product),'This purchase is not available in this preparation candidate');const s=state(w);if(s.owned.includes(product))return {wallet:w,duplicate:true};s.owned.push(product);if(products[product].kind==='profile')s.profile=product;return {wallet:finish(w,s,-products[product].cost),duplicate:false};}
 function equip(w,product){const s=state(w);check(s.owned.includes(product)&&products[product]?.kind==='profile','Unlock this profile first');s.profile=product;return finish(w,s);}
 return Object.freeze({FIELD,SCHEMA,products,fresh,validate,state,eligibility,answer,bank,insure,buy,equip,masteryStatus:'POLICY_REVIEW_REQUIRED_NOT_IMPLEMENTED'});
});
