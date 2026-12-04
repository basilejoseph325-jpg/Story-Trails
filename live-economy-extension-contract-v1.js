/* Pure optional production wallet metadata; no storage, credits or TEST migration. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.BULiveEconomyContract=api;})(globalThis,function(){'use strict';
 const FIELD='buNativeBoostState',MAX_STOCK=10000;
 const products=Object.freeze({fifty:{cost:45,stock:{fifty:1}},shield:{cost:35,stock:{shield:1}},letter:{cost:30,stock:{letter:1}},explorer:{cost:185,stock:{fifty:2,shield:2,letter:2}},scholar:{cost:395,stock:{fifty:5,shield:5,letter:5}}});
 const own=o=>o!==null&&typeof o==='object'&&!Array.isArray(o),clone=o=>JSON.parse(JSON.stringify(o));
 const check=(yes,message)=>{if(!yes)throw Error(message);};
 const num=(n,max=1000000000)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
 const list=(a,max,test)=>Array.isArray(a)&&a.length<=max&&new Set(a).size===a.length&&a.every(test);
 const exact=(o,keys)=>own(o)&&Object.keys(o).every(k=>keys.includes(k))&&keys.every(k=>Object.hasOwn(o,k));
 const qid=s=>typeof s==='string'&&/^[a-z0-9]{1,16}$/.test(s);
 function fresh(w){return {schema:'StoryTrailsBoostV1',v:1,inventory:{fifty:0,shield:0,letter:0},stars:0,granted:0,cursor:(w.earned||[]).length,lenses:[],quizId:null,effects:{}};}
 function validate(s,w){
  check(exact(s,['schema','v','inventory','stars','granted','cursor','lenses','quizId','effects'])&&s.schema==='StoryTrailsBoostV1'&&s.v===1,'Invalid Power-Up metadata');
  check(exact(s.inventory,['fifty','shield','letter'])&&Object.values(s.inventory).every(x=>num(x,MAX_STOCK)),'Invalid Power-Up stock');
  check(num(s.stars,1000000)&&num(s.granted,200000)&&s.granted===Math.floor(s.stars/5)&&num(s.cursor,100000)&&(!w||s.cursor<=(w.earned||[]).length),'Invalid Power-Up gift progress');
  check(list(s.lenses,512,x=>typeof x==='string'&&/^[a-z0-9_-]{1,50}#[a-zA-Z0-9_-]{1,50}$/.test(x)),'Invalid Letter Lens ownership');
  check(s.quizId===null||typeof s.quizId==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(s.quizId),'Invalid Power-Up session');
  check(own(s.effects)&&Object.keys(s.effects).length<=200,'Invalid Power-Up effects');
  for(const[k,v]of Object.entries(s.effects))check(qid(k)&&exact(v,['fifty','shield'])&&list(v.fifty,2,x=>num(x,3))&&(v.fifty.length===0||v.fifty.length===2)&&list(v.shield,3,x=>num(x,3)),'Invalid saved Power-Up effect');return s;
 }
 function validateWallet(w){check(own(w)&&num(w.coins)&&Number.isSafeInteger(w.points)&&Array.isArray(w.earned)&&w.earned.every(x=>typeof x==='string'),'Invalid production wallet');if(w[FIELD]!==undefined)validate(w[FIELD],w);return w;}
 function state(w){validateWallet(w);return clone(w[FIELD]||fresh(w));}
 function finish(w,s,delta=0){const n=clone(w);check(Number.isSafeInteger(delta)&&num(n.coins+delta),'Insufficient Insight Tokens or wallet limit');n.coins+=delta;n[FIELD]=s;validateWallet(n);return n;}
 function hashQuestion(q){let h=5381;const s=String(q.researchId||q.q||'');check(s.length>0,'Missing question identity');for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36);}
 function buy(w,id){const p=products[id];check(p,'Unknown Power-Up');const s=state(w);for(const[k,n]of Object.entries(p.stock)){check(s.inventory[k]+n<=MAX_STOCK,'Power-Up stock is full');s.inventory[k]+=n;}return finish(w,s,-p.cost);}
 function giftEligible(id,earned){if(!/^(story|cross|trivia|daily|family|builder|word|scholar|research|behind|name|trail)/i.test(id)||/penalty|reveal|purchase|restore|hint/i.test(id))return false;if(id.startsWith('story-')&&earned.has('story-reveal-'+id.slice(6)))return false;return true;}
 function gifts(w){const s=state(w),all=w.earned,seen=new Set(all.slice(0,s.cursor)),earned=new Set(all);for(const id of all.slice(s.cursor)){if(!seen.has(id)&&giftEligible(id,earned))s.stars++;seen.add(id);}const n=Math.floor(s.stars/5)-s.granted;check(s.inventory.fifty+n<=MAX_STOCK,'Use a 50/50 before claiming pending gifts');s.inventory.fifty+=n;s.granted+=n;s.cursor=all.length;return finish(w,s);}
 function lens(w,key,alreadyRevealed=0){check(/^[a-z0-9_-]{1,50}#[a-zA-Z0-9_-]{1,50}$/.test(key),'Invalid Story discovery');const s=state(w);if(s.lenses.includes(key)||alreadyRevealed>=2)return {wallet:w,duplicate:true};check(s.inventory.letter>0,'No Letter Lenses available');s.inventory.letter--;s.lenses.push(key);const n=finish(w,s),[book,discovery]=key.split('#');n.hints={...(n.hints||{})};if(/^\d+$/.test(discovery)){const receipt='story-'+book+'-'+discovery;n.hints[receipt]=Math.max(Number(n.hints[receipt])||0,3);}else if(!['genesis_ep10','genesis_ep11'].includes(book)){const receipt='story-assist-v1:'+book+':'+discovery;n.hints[receipt]=Math.max(Number(n.hints[receipt])||0,4);}return {wallet:n,duplicate:false};}
 function effect(w,session,key,kind,choices){check(['fifty','shield'].includes(kind)&&qid(key),'Invalid Power-Up use');const s=state(w);if(s.quizId!==session){s.quizId=session;s.effects={};}const e=Object.hasOwn(s.effects,key)?s.effects[key]:{fifty:[],shield:[]};check(list(choices,kind==='fifty'?2:1,x=>num(x,3))&&choices.length===(kind==='fifty'?2:1),'Invalid answer choices');if(kind==='fifty'&&e.fifty.length||kind==='shield'&&e.shield.includes(choices[0]))return {wallet:w,duplicate:true};check(s.inventory[kind]>0,'No '+kind+' boosts available');s.inventory[kind]--;if(kind==='fifty')e.fifty=choices;else e.shield.push(choices[0]);s.effects[key]=e;return {wallet:finish(w,s),duplicate:false};}
 return Object.freeze({version:1,FIELD,products,fresh,validate,validateWallet,state,hashQuestion,buy,gifts,lens,effect});
});
