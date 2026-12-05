/* Production Power-Up Shop: approved TEST presentation, canonical LIVE wallet only. */
(()=>{'use strict';if(window.BULivePowerUps)return;const C=window.BULiveEconomyContract;if(!C)return;
const products=Object.freeze([
 {id:'fifty',icon:'◉',name:'50/50 Flash',desc:'Remove two wrong answers in Bible Trivia.',price:45,qty:1,kind:'trivia'},
 {id:'shield',icon:'◇',name:'Second Chance',desc:'Catch one wrong Trivia tap without losing the question.',price:35,qty:1,kind:'trivia'},
 {id:'letter',icon:'✦',name:'Letter Lens',desc:'Reveal the first two letters in Story Adventure.',price:30,qty:1,kind:'story'},
 {id:'explorer',icon:'✥',name:'Explorer Kit',desc:'2 Flash, 2 Shields and 2 Letter Lenses.',price:185,qty:6,kind:'bundle'},
 {id:'scholar',icon:'♛',name:'Scholar Vault',desc:'5 Flash, 5 Shields and 5 Letter Lenses.',price:395,qty:15,kind:'bundle'}
]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nowCoins=()=>{try{return Number.isFinite(economy.coins)?economy.coins:0}catch(_){return 0}};
const earned=()=>{try{return Array.isArray(economy.earned)?economy.earned.filter(x=>typeof x==='string'):[]}catch(_){return []}};
const $=s=>document.querySelector(s);
const fmt=n=>Math.max(0,Math.floor(n||0)).toLocaleString('en-US');

let state={...C.fresh({earned:[]}),tokens:0};
const runtime={quiz:null,stepEffects:new Map(),shieldArmed:false,pop:null,lastStarAt:0,session:null};
const touchBound=new WeakSet();
function wireTouch(button,action){if(!button||touchBound.has(button)||typeof buStoryTouchAdvance!=='function')return;if(!window.__buStoryWheelGuard){const guard=window.__buStoryWheelGuard={ignoreClick:false};document.addEventListener('pointerdown',()=>{guard.ignoreClick=false},true);document.addEventListener('click',e=>{if(guard.ignoreClick&&e.detail>0){guard.ignoreClick=false;e.preventDefault();e.stopImmediatePropagation()}},true);}touchBound.add(button);buStoryTouchAdvance(button,action);}
function available(){return !!(window.BULiveWalletSession?.writable()&&window.BULiveInsightBridge?.prepare().ok&&typeof saveEconomy==='function');}
function sync(){if(!available())return false;bu3824RefreshWallet();state={...C.state(economy),tokens:economy.coins};return true;}
function transaction(make){
 try{if(!sync())throw Error('Your wallet is not ready. Reload before using Power-Ups.');const next=make(economy);C.validateWallet(next);
 if(JSON.stringify(next)!==JSON.stringify(economy)){economy=next;if(saveEconomy()!==true){bu3824RefreshWallet();sync();flash('Nothing was purchased or used. Please try again.');return false;}}
 sync();updateWallet();return true;
 }catch(error){try{bu3824RefreshWallet();sync()}catch(_){}flash(error.message||'Nothing was charged. Please try again.');return false;}
}
function reconcile(){if(!available())return;const before=state.granted||0;if(!transaction(w=>{const n={...w};if(n[C.FIELD]===undefined)n[C.FIELD]=C.fresh(n);return C.gifts(n)}))return;renderShop();paintQuestion();if(state.granted>before)celebrate('FREE 50/50 UNLOCKED!','Five new discoveries earned a saved booster.',true);}
function purchase(id){const p=products.find(p=>p.id===id);if(!p)return;if(!sync())return;if(nowCoins()<p.price){flash('You need '+(p.price-nowCoins())+' more Insight Tokens for '+p.name+'.');return;}if(!transaction(w=>C.buy(w,id)))return;renderShop();paintQuestion();celebrate('POWER-UP UNLOCKED!',p.name+' added to your inventory.',true);}
function shell(){
 const section=$('#rewards');if(!section)return;
 const scroller=section.querySelector('.reward-scroll');if(!scroller)return;
 const box=$('#bu-native-boosters');
 if(box)return;
 const view=document.createElement('section');view.id='bu-native-boosters';
 view.setAttribute('aria-label','Power-up shop and inventory');
 const hero=scroller.querySelector('.reward-hero')||scroller.firstElementChild;
 if(hero)hero.insertAdjacentElement('afterend',view);else scroller.prepend(view);
 view.addEventListener('click',e=>{
  const btn=e.target.closest('button[data-boost-buy]');if(btn)purchase(btn.dataset.boostBuy);
  const info=e.target.closest('button[data-boost-info]');
  if(info)flash('Go to Bible Trivia or Story Adventure and tap the glowing ⚡ power-up button to use your boosters.');
 });
 renderShop();
}
function renderShop(){
 state.tokens=nowCoins();
 const host=$('#bu-native-boosters');if(!host)return;
 const signature=JSON.stringify([state.tokens,state.stars,state.inventory]);if(host.dataset.renderSignature===signature)return;host.dataset.renderSignature=signature;
 const progress=state.stars%5;
 host.innerHTML='<div class="bu-boost-head">'+
  '<div><span class="bu-boost-eyebrow">★ NEW · GAMEPLAY POWER-UPS</span><h2>Give Your Tokens Power</h2>'+
  '<p>Buy here. Use boosts inside real Bible games.</p></div>'+
  '<div class="bu-boost-balance"><strong>◈ '+fmt(state.tokens)+'</strong><span>'+('INSIGHT TOKENS')+'</span></div></div>'+
  '<div class="bu-boost-star-track"><div><b>✦ NEXT FREE 50/50</b><span>'+progress+' / 5 earned ★</span></div>'+
  '<div class="bu-boost-bar"><i style="width:'+(progress*20)+'%"></i></div></div>'+
  '<div class="bu-boost-inventory"><b>MY BOOSTS</b>'+
  '<span>◉ 50/50 ×'+fmt(state.inventory.fifty)+'</span>'+
  '<span>◇ Shield ×'+fmt(state.inventory.shield)+'</span>'+
  '<span>✦ Lens ×'+fmt(state.inventory.letter)+'</span></div>'+
  '<div class="bu-boost-grid">'+products.map(p=>'<article class="bu-boost-item '+(p.kind==='bundle'?'bundle':'')+'">'+
   '<span class="bu-boost-icon" aria-hidden="true">'+p.icon+'</span>'+
   '<div class="bu-boost-copy"><strong>'+esc(p.name)+'</strong><small>'+esc(p.desc)+'</small></div>'+
   '<button type="button" data-boost-buy="'+p.id+'" aria-label="Buy '+esc(p.name)+' for '+p.price+(' Insight Tokens')+'">'+
   '◈ '+p.price+'</button></article>').join('')+'</div>'+
  '<div class="bu-boost-foot"><span>'+('Uses the same Insight Tokens as your games. Boosts are included in your backups.')+'</span>'+
  '<button type="button" data-boost-info="1" aria-label="How to use purchased boosts">How to use ↗</button></div>';

host.querySelectorAll('[data-boost-buy]').forEach(b=>wireTouch(b,()=>purchase(b.dataset.boostBuy)));wireTouch(host.querySelector('[data-boost-info]'),()=>flash('Use your saved Power-Ups from the boost icon in Trivia or Story Adventure.'));
}
function getQuiz(){const r=getRawQuiz();return r&&r.items?.[r.step]&&r.answered===false&&!document.getElementById('bu34-trivia')?.hidden?r:null;}
function getRawQuiz(){try{return typeof BUStage16TriviaLifecycle!=='undefined'?BUStage16TriviaLifecycle.getQuiz():null}catch(_){return null;}}
function quizStep(r){return String(r.step)+'|'+String(r.items[r.step]?.q||'')}
function correctIndex(r){return Number(r.items[r.step]?.correct)}
function ensureQuizReference(r){if(runtime.quiz!==r){runtime.quiz=r;runtime.session=r.__buLiveBoostSession||crypto.randomUUID();if(!r.__buLiveBoostSession)Object.defineProperty(r,'__buLiveBoostSession',{value:runtime.session});runtime.stepEffects=new Map();runtime.shieldArmed=false;}}
function activeQuestion(){const r=getQuiz();if(r)ensureQuizReference(r);return r}
function apply50(r){const key=C.hashQuestion(r.items[r.step]);if(state.quizId!==runtime.session)return;const saved=state.effects[key]?.fifty;if(!saved?.length)return;const correct=correctIndex(r),all=[...document.querySelectorAll('#bu34-body [data-answer]')];const safe=saved.filter(i=>i!==correct);for(const i of [0,1,2,3])if(i!==correct&&!safe.includes(i)&&safe.length<2)safe.push(i);for(const b of all){if(safe.includes(+b.dataset.answer)&&+b.dataset.answer!==correct){b.disabled=true;b.classList.add('bu-boost-erased','bu3922-eliminated');b.setAttribute('aria-label','Incorrect choice removed with 50/50');}}}
function useFifty(){const r=activeQuestion();if(!r){flash('Start an unanswered Bible Trivia question first.');return;}if(!sync())return;const key=C.hashQuestion(r.items[r.step]);if(state.quizId===runtime.session&&state.effects[key]?.fifty.length){apply50(r);flash('50/50 is already active. No booster used.');return;}const correct=correctIndex(r),wrong=[...document.querySelectorAll('#bu34-body [data-answer]')].filter(b=>!b.disabled&&+b.dataset.answer!==correct).map(b=>+b.dataset.answer);if(wrong.length<2){flash('Fewer than two wrong choices remain. No booster used.');return;}wrong.sort((a,b)=>((a+r.step*13)%4)-((b+r.step*13)%4));if(!transaction(w=>C.effect(w,runtime.session,key,'fifty',wrong.slice(0,2)).wallet))return;apply50(r);closePopover();renderShop();paintQuestion();celebrate('50/50 FLASH!','Two wrong choices removed. Choose wisely!',true);}
function toggleShield(){
 const r=activeQuestion();
 if(!r){flash('Start an unanswered Bible Trivia question first.');return}
 if(!state.inventory.shield){flash('You need a Second Chance booster from Rewards.');return}
 runtime.shieldArmed=!runtime.shieldArmed;paintQuestion();
 flash(runtime.shieldArmed?'◇ SHIELD READY · Your next wrong answer is protected':'Shield disarmed. Saved for later.');
 closePopover();
}
function onCapture(e){if(window.__buStoryWheelGuard?.ignoreClick&&e.detail>0)return;const b=e.target.closest?.('#bu34-trivia #bu34-body button[data-answer]');if(!b||b.disabled)return;const r=activeQuestion();if(!r||!sync())return;const pick=Number(b.dataset.answer),correct=correctIndex(r),key=C.hashQuestion(r.items[r.step]);if(!Number.isInteger(pick)||pick===correct)return;const already=state.quizId===runtime.session&&state.effects[key]?.shield.includes(pick);if(!already&&!runtime.shieldArmed)return;e.preventDefault();e.stopImmediatePropagation();e.stopPropagation();if(!already&&!transaction(w=>C.effect(w,runtime.session,key,'shield',[pick]).wallet))return;runtime.shieldArmed=false;b.classList.add('bu-boost-shielded');setTimeout(()=>b.classList.remove('bu-boost-shielded'),650);renderShop();paintQuestion();celebrate('SECOND CHANCE!',already?'That choice was already protected. Try another answer.':'Your shield saved the question and life.',true);}
function getStory(){try{if(typeof bu3857State!=='undefined'&&bu3857State&&!document.getElementById('bu3857-screen').hidden&&!bu3857State.complete){const d=bu3857Current(),entry=BU_HQ_WORDS[d?.id],word=String(entry?.answer||'');if(word.length>2&&!bu3857State.solved[d.id])return {word,kind:'native',key:bu3857State.book+'#'+d.id,paid:buHQHintLetters[d.id]||0};}if(!document.getElementById('play').hidden&&typeof mode!=='undefined'&&mode==='clue'){const b=BEATS[stage],n=Number(economy.hints['story-'+activeBook+'-'+stage]||0);return {word:b.word,kind:'legacy',key:activeBook+'#'+stage,paid:n>=3?2:n>=2?1:0};}}catch(_){}return null;}
function useLens(){const d=getStory();if(!d){flash('Open an unsolved Story Adventure word discovery first.');return;}if(!transaction(w=>C.lens(w,d.key,d.paid).wallet))return;closePopover();renderShop();paintQuestion();const shade=document.createElement('div');shade.className='bu-boost-lens-message';shade.setAttribute('role','status');shade.innerHTML='<span class="bu-boost-eyebrow">LETTER LENS</span><strong>'+esc(d.word.slice(0,2).split('').join(' · '))+'</strong><small>Your first two letters stay available for this discovery.</small><button type="button">Continue</button>';document.body.append(shade);shade.querySelector('button').onclick=()=>shade.remove();wireTouch(shade.querySelector('button'),()=>shade.remove());setTimeout(()=>shade.remove(),6000);}
function mountTrivia(){
 const r=activeQuestion();
 if(!r)return;
 const bar=$('#bu34-body .bu3918-tools');if(!bar)return;
 if(!bar.querySelector('#bu-boost-trivia-launch')){
  const btn=document.createElement('button');btn.type='button';btn.id='bu-boost-trivia-launch';
  btn.setAttribute('aria-label','Open Trivia power-ups');
  // The approved Trivia toolbar paints a gold icon through ::before.
  // Do not insert ordinary text or an emoji: those are hidden by its
  // font-size:0 / color:transparent rules and leave a blank button.
  btn.title='Boost · open Trivia power-ups';
  btn.addEventListener('click',e=>{e.stopPropagation();showPopover('trivia',btn)});
  const progress=bar.querySelector(':scope > span');
  if(progress)bar.insertBefore(btn,progress);
  else bar.append(btn);
 }
 apply50(r);
 const b=$('#bu-boost-trivia-launch');
 if(b){b.classList.toggle('armed',runtime.shieldArmed);b.title=runtime.shieldArmed?'Second Chance shield ready':'Open Trivia power-ups'}

wireTouch(document.getElementById('bu-boost-trivia-launch'),()=>showPopover('trivia',document.getElementById('bu-boost-trivia-launch')));
}
function mountStory(){
 const s=getStory();
 if(!s)return;
 const host=s.kind==='native'?$('#bu3857-screen'):$('#play');
 if(!host)return;
 const anchor=host.querySelector('#bu3857-hint')||host.querySelector('#scene-hint')||host.querySelector('#hint');
 if(!anchor)return;
 if(host.querySelector('#bu-boost-story-launch'))return;
 const b=document.createElement('button');b.type='button';b.id='bu-boost-story-launch';
 b.setAttribute('aria-label','Use a purchased Story Adventure power-up');b.textContent='⚡';
 b.title='Open Story Adventure boosts';
 b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();showPopover('story',b)});
 anchor.insertAdjacentElement('afterend',b);

wireTouch(b,()=>showPopover('story',b));
}
function popBody(kind){
 const i=state.inventory;
 if(kind==='story')return '<span class="bu-boost-pop-title">✦ STORY POWER-UP</span>'+
 '<button data-power-act="letter"><b>✦ Letter Lens</b><small>Reveal 2 letters · Owned ×'+i.letter+'</small></button>'+
 '<button class="minor" data-power-act="shop">Go to Rewards Shop ›</button>';
 return '<span class="bu-boost-pop-title">⚡ TRIVIA BOOSTS</span>'+
 '<button data-power-act="fifty"><b>◉ 50/50 Flash</b><small>Erase 2 wrong choices · Owned ×'+i.fifty+'</small></button>'+
 '<button data-power-act="shield"><b>◇ Second Chance</b><small>'+(runtime.shieldArmed?'Armed — tap to turn off':'Protect 1 wrong tap')+' · Owned ×'+i.shield+'</small></button>'+
 '<button class="minor" data-power-act="shop">Go to Rewards Shop ›</button>';
}
function showPopover(kind,anchor){
 closePopover();
 const el=document.createElement('div');el.id='bu-boost-popover';el.setAttribute('role','dialog');
 el.setAttribute('aria-label','Available power-ups');el.dataset.kind=kind;
 el.innerHTML='<button class="x" type="button" aria-label="Close power-ups">×</button>'+popBody(kind);
 el.querySelector('.x').addEventListener('click',closePopover);
 el.addEventListener('click',e=>{
  const button=e.target.closest('[data-power-act]');if(!button)return;
  const action=button.dataset.powerAct;
  if(action==='fifty')useFifty();
  else if(action==='shield')toggleShield();
  else if(action==='letter')useLens();
  else if(action==='shop'){closePopover();try{openRewards();}catch(_){}}
 });
 document.body.append(el);
 const r=anchor.getBoundingClientRect();
 // Anchor within the visible phone viewport without shifting game layouts.
 const x=Math.min(innerWidth-8-245,Math.max(8,r.left-110));
 el.style.left=Math.max(8,x)+'px';
 el.style.top=Math.max(8,Math.min(innerHeight-el.offsetHeight-8,r.bottom+7))+'px';
 runtime.pop=el;

wireTouch(el.querySelector('.x'),closePopover);el.querySelectorAll('[data-power-act]').forEach(b=>wireTouch(b,()=>{const a=b.dataset.powerAct;if(a==='fifty')useFifty();else if(a==='shield')toggleShield();else if(a==='letter')useLens();else if(a==='shop'){closePopover();openRewards();}}));
}
function closePopover(){runtime.pop?.remove();runtime.pop=null}
function paintQuestion(){if(!document.getElementById('bu34-trivia')?.hidden)mountTrivia();const d=getStory();if(d&&(state.inventory.letter>0||state.lenses.includes(d.key)))mountStory();if(d&&state.lenses.includes(d.key)){const root=d.kind==='native'?document.getElementById('bu3857-content'):document.getElementById('play'),tiles=[...root.querySelectorAll('[data-buhq],#wheel .tile')],used=new Set();for(const ch of d.word.slice(0,2)){const tile=tiles.find(t=>t.textContent===ch&&!used.has(t));if(tile){used.add(tile);tile.classList.add('bu-live-lens-letter');tile.setAttribute('aria-label','Letter '+ch+', Letter Lens assistance');}}}const pop=runtime.pop;if(pop)pop.querySelectorAll('[data-power-act]').forEach(b=>{const k=b.dataset.powerAct;if(state.inventory[k]!==undefined)b.querySelector('small').textContent='Owned ×'+state.inventory[k]+(k==='shield'&&runtime.shieldArmed?' · armed':'');});}
let pendingToast;
function flash(message){
 let el=$('#bu-boost-toast');if(!el){el=document.createElement('div');el.id='bu-boost-toast';el.setAttribute('role','status');document.body.append(el)}
 el.textContent=message;clearTimeout(pendingToast);pendingToast=setTimeout(()=>el.remove(),2500);
}
function celebrate(title,subtitle,loud=false){
 const existing=$('#bu-boost-celebration');if(existing)existing.remove();
 const box=document.createElement('div');box.id='bu-boost-celebration';box.setAttribute('role','status');
 const count=loud?25:13;
 box.innerHTML='<div class="bu-boost-sparkfield" aria-hidden="true">'+Array.from({length:count},(_,i)=>
  '<span class="bu-boost-particle" style="--x:'+Math.round(Math.cos(i*2.4)*110)+'px;--y:'+Math.round(Math.sin(i*2.4)*115)+'px;--delay:'+(i%6*45)+'ms">✦</span>').join('')+
 '<div class="bu-boost-reward-copy"><strong>'+esc(title)+'</strong><small>'+esc(subtitle)+'</small></div>';
 document.body.append(box);setTimeout(()=>box.remove(),loud?2200:1300);
 if(loud){try{if(typeof playCoinFx==='function')playCoinFx('earn')}catch(_){}}
}
function boot(){if(!available()){if(++boot.attempts<120)setTimeout(boot,100);return;}try{reconcile();shell();paintQuestion();}catch(e){console.warn('Power-Up inventory unavailable',e);return;}const prod=document.getElementById('reward-products'),body=document.getElementById('bu34-body'),play=document.getElementById('play'),modern=document.getElementById('bu3857-content');if(prod)new MutationObserver(()=>{shell();renderShop()}).observe(prod,{childList:true});if(body)new MutationObserver(paintQuestion).observe(body,{childList:true});for(const host of [play,modern])if(host)new MutationObserver(paintQuestion).observe(host,{childList:true,subtree:!!(host===modern)});window.addEventListener('click',onCapture,true);document.addEventListener('keydown',e=>{if(e.key==='Escape')closePopover()});document.addEventListener('click',e=>{if(runtime.pop&&!runtime.pop.contains(e.target)&&!e.target.closest('#bu-boost-trivia-launch,#bu-boost-story-launch'))closePopover()});setInterval(reconcile,1400);document.addEventListener('visibilitychange',()=>{if(!document.hidden)reconcile()});}boot.attempts=0;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});
else boot();
window.BULivePowerUps=Object.freeze({version:'1.0.0-live',inspect:()=>({balance:nowCoins(),inventory:{...state.inventory},stars:state.stars,granted:state.granted,lenses:[...state.lenses]})});
})();
