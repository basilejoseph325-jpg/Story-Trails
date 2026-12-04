/* Preserve the existing Journey layout and dynamic progress. Change caption words only. */
(()=>{'use strict';
const re=/(\d+)\s+of\s+(\d+)/i;
let writing=false;
function update(){
 if(writing)return;
 const el=document.getElementById('journey-progress-label');
 if(!el)return;
 const match=(el.textContent||'').match(re);
 if(!match)return;
 const text=match[1]+' of '+match[2]+' Episodes Complete';
 if(el.textContent===text)return;
 writing=true;el.textContent=text;writing=false;
}
function boot(){const el=document.getElementById('journey-progress-label');if(!el)return;new MutationObserver(update).observe(el,{childList:true,characterData:true,subtree:true});update();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();

/* Shared, versioned audio loader — identical in TEST and LIVE. */
(()=>{if(document.getElementById('bu-premium-sfx-test'))return;const s=document.createElement('script');s.id='bu-premium-sfx-test';s.src='premium-sfx.js?v=20261105-live-approved-story-next-v9';document.head.appendChild(s)})();


/* Approved live Daily Discovery V3 stone-tablet visuals. Question/answers only. */
(()=>{if(document.getElementById('bu-daily-question-visual'))return;const l=document.createElement('link');l.id='bu-daily-question-visual';l.rel='stylesheet';l.href='daily-discovery-question-premium.css?v=20261104-stone-feedback-v4';document.head.appendChild(l)})();


/* Approved Daily Discovery-only polish, promoted from visually accepted Visual Lab.
   Preserve production audio and do not install Visual Lab's TEST banner. */
(()=>{if(document.getElementById('bu-daily-polish-test'))return;const l=document.createElement('link');l.id='bu-daily-polish-test';l.rel='stylesheet';l.href='daily-discovery-polish-test.css?v=20261104-metallic-art-v3';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-daily-gold-icons-test'))return;const s=document.createElement('script');s.id='bu-daily-gold-icons-test';s.src='daily-discovery-gold-icons-test.js?v=20261104-metallic-art-v3';s.defer=true;document.head.appendChild(s)})();

/* Owner-approved V3 realistic explanation scroll — LIVE DAILY DISCOVERY ONLY.
   Preserve game-native explanation text, close/next handlers and live audio.
   Do not enable this scroll in Trivia, Word Builder or any other game mode. */
(()=>{if(document.getElementById('bu-daily-explanation-scroll-css'))return;const l=document.createElement('link');l.id='bu-daily-explanation-scroll-css';l.rel='stylesheet';l.href='daily-discovery-explanation-scroll.css?v=20261104-seamless-paper-v3';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-daily-explanation-scroll-js'))return;const s=document.createElement('script');s.id='bu-daily-explanation-scroll-js';s.src='daily-discovery-explanation-scroll.js?v=20261104-clean-art-wax-v2';s.defer=true;document.head.appendChild(s)})();


/* LIVE Story Adventure only — owner-approved antique metallic gold icons.
   Same assets and behavior as approved Visual Lab, including Genesis 7–9.
   Preserve live music/SFX, game wheel, scoring, chapter art and all other modes. */
(()=>{if(document.getElementById('bu-story-metal-icons-css'))return;const l=document.createElement('link');l.id='bu-story-metal-icons-css';l.rel='stylesheet';l.href='story-adventure-metallic-icons-test.css?v=20261104-all-story-roots-v4';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-story-metal-icons-js'))return;const s=document.createElement('script');s.id='bu-story-metal-icons-js';s.src='story-adventure-metallic-icons-test.js?v=20261104-all-story-roots-v4';s.defer=true;document.head.appendChild(s)})();


/* LIVE: owner-approved graded Daily Discovery completion celebration (0–5).
   Copy exact Visual Lab version. No modifications to game score, reward,
   chapter, wheel, audio settings or other modes. */
(()=>{if(document.getElementById('bu-daily-completion-premium-css'))return;const l=document.createElement('link');l.id='bu-daily-completion-premium-css';l.rel='stylesheet';l.href='daily-completion-premium-test.css?v=20261104-graded-party-v2';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-daily-completion-premium-js'))return;const s=document.createElement('script');s.id='bu-daily-completion-premium-js';s.src='daily-completion-premium-test.js?v=20261104-graded-party-v2';s.defer=true;document.head.appendChild(s)})();


/* LIVE: owner-approved Story Adventure chapter-completion V11.
   Imports exact tested modern+legacy components, approved sound, cinematic art,
   custom chapter story, and centered modern achievement section.
   No Visual Lab TEST banner, no change to Daily Discovery or other modes. */
(()=>{if(document.getElementById('bu-story-chapter-complete-v2-css'))return;const l=document.createElement('link');l.id='bu-story-chapter-complete-v2-css';l.rel='stylesheet';l.href='story-chapter-complete-v2-test.css?v=20261105-live-v11-approved';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-story-finale-stage-v11-css'))return;const l=document.createElement('link');l.id='bu-story-finale-stage-v11-css';l.rel='stylesheet';l.href='story-finale-structural-parity-v11.css?v=20261105-live-paired-v11b';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-story-chapter-complete-v2-js'))return;const s=document.createElement('script');s.id='bu-story-chapter-complete-v2-js';s.src='story-chapter-complete-v2-test.js?v=live-story-stage3-20261204-v1';s.defer=true;document.head.appendChild(s)})();


/* LIVE owner-approved Behind the Name: bronze/enamel answer screen and
   photographic V3 parchment explanation. Exact tested Visual Lab components.
   Do not load TEST banner or alter the existing live SFX/music. */
(()=>{if(document.getElementById('bn-stone-material-v3'))return;const l=document.createElement('link');l.id='bn-stone-material-v3';l.rel='stylesheet';l.href='behind-name-question-premium-test.css?v=20261105-live-name-enamel-v1';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bn-enamel-material-v1'))return;const l=document.createElement('link');l.id='bn-enamel-material-v1';l.rel='stylesheet';l.href='behind-name-bronze-enamel-test.css?v=20261105-live-name-enamel-v1';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bn-live-visual-skin-v1'))return;const s=document.createElement('script');s.id='bn-live-visual-skin-v1';s.src='behind-name-visual-preview.js?v=20261105-live-name-enamel-v1';document.body.appendChild(s)})();
(()=>{if(document.getElementById('bn-answer-scroll-css-v1'))return;const l=document.createElement('link');l.id='bn-answer-scroll-css-v1';l.rel='stylesheet';l.href='behind-name-explanation-scroll-test.css?v=20261105-live-name-scroll-v1';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bn-answer-scroll-js-v1'))return;const s=document.createElement('script');s.id='bn-answer-scroll-js-v1';s.src='behind-name-explanation-scroll-test.js?v=20261105-live-name-scroll-v1';s.defer=true;document.head.appendChild(s)})();


/* LIVE owner-approved Word Trails visual promotion — November 5, 2026.
   These are the exact tested Visual Lab Word Trails V1 game + V2 finale +
   V3 authentic star effect. This adds only the four isolated components.
   Preserve existing LIVE sound, handlers, saving, and all unrelated modes. */
(()=>{if(document.getElementById('wt-premium-visual-v1'))return;const l=document.createElement('link');l.id='wt-premium-visual-v1';l.rel='stylesheet';l.href='word-trails-premium-game-and-finale-test.css?v=20261105-live-wt-approved-v3';document.head.appendChild(l)})();
(()=>{if(document.getElementById('wt-completion-cinema-v2'))return;const l=document.createElement('link');l.id='wt-completion-cinema-v2';l.rel='stylesheet';l.href='word-trails-cinematic-completion-v2-test.css?v=20261105-live-wt-approved-v3';document.head.appendChild(l)})();
(()=>{if(document.getElementById('wt-star-v3-css'))return;const l=document.createElement('link');l.id='wt-star-v3-css';l.rel='stylesheet';l.href='word-trails-starfield-v3-test.css?v=20261105-live-wt-approved-v3';document.head.appendChild(l)})();
(()=>{if(document.getElementById('wt-star-v3-js'))return;const s=document.createElement('script');s.id='wt-star-v3-js';s.src='word-trails-starfield-v3-test.js?v=20261105-live-wt-approved-v3';s.defer=true;document.head.appendChild(s)})();


/* LIVE owner-approved Mixed Trivia renovation: exact Visual Lab foliage art,
   descriptive nonbutton topics and refined compass-panel typography.
   November 5, 2026. Native trivia questions, handlers, score and all other
   modes remain unchanged. */
(()=>{if(document.getElementById('bu-mixed-nonbutton-v1'))return;const l=document.createElement('link');l.id='bu-mixed-nonbutton-v1';l.rel='stylesheet';l.href='mixed-trivia-noninteractive-visual-v1.css?v=20261105-live-approved-trivia-v2';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-mixed-editorial-v2-css'))return;const l=document.createElement('link');l.id='bu-mixed-editorial-v2-css';l.rel='stylesheet';l.href='mixed-trivia-compass-editorial-v2.css?v=20261105-live-approved-trivia-v2';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-mixed-editorial-v2-js'))return;const s=document.createElement('script');s.id='bu-mixed-editorial-v2-js';s.src='mixed-trivia-compass-editorial-v2.js?v=20261105-live-approved-trivia-v2';s.defer=true;document.head.appendChild(s)})();


/* LIVE: owner-approved Bible Trivia gameplay, explanation, and results,
   November 5, 2026. Exact Visual Lab V4 photographic limestone questions,
   V1 antique gold toolbar + trophy/laurel score ring, and approved master
   Daily Discovery V3 scroll art for Trivia-only explanations. Original LIVE
   script/audio/menu/hint/score/reward code remains fully intact. */
(()=>{if(document.getElementById('bu-trivia-scholar-css-v1'))return;const l=document.createElement('link');l.id='bu-trivia-scholar-css-v1';l.rel='stylesheet';l.href='trivia-scholar-treasury-v1.css?v=20261105-live-trivia-approved-v1';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-trivia-scholar-js-v1'))return;const s=document.createElement('script');s.id='bu-trivia-scholar-js-v1';s.src='trivia-scholar-treasury-v1.js?v=20261105-live-trivia-approved-v1';s.defer=true;document.head.appendChild(s)})();
/* The V4 real stone photo and 27px score-footer clearance intentionally load
   AFTER the V1 question and score materials; do not load discarded V2/V3 art. */
(()=>{if(document.getElementById('bu-trivia-photo-stone-v4'))return;const l=document.createElement('link');l.id='bu-trivia-photo-stone-v4';l.rel='stylesheet';l.href='trivia-photo-stone-tablets-v4.css?v=20261105-live-trivia-approved-v1';document.head.appendChild(l)})();
/* Only Trivia's actual post-answer dialog (Next Question / Finish Round).
   No change to Daily Discovery, Behind the Name, hint or scripture popups. */
(()=>{if(document.getElementById('bu-trivia-answer-scroll-css-v1'))return;const l=document.createElement('link');l.id='bu-trivia-answer-scroll-css-v1';l.rel='stylesheet';l.href='trivia-answer-scroll-v1.css?v=20261105-live-trivia-approved-v1';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-trivia-answer-scroll-js-v1'))return;const s=document.createElement('script');s.id='bu-trivia-answer-scroll-js-v1';s.src='trivia-answer-scroll-v1.js?v=20261105-live-trivia-approved-v1';s.defer=true;document.head.appendChild(s)})();


/* LIVE owner-approved Bible Trivia audio V5 — promoted from Visual Lab.
   Original correct chime preserved and boosted during Trivia only; the
   gentle wrong-answer two-note cue uses richer harmonics for phone speakers.
   Existing Effects toggle/slider, answer handlers, retries and other modes
   remain untouched. */
(()=>{if(document.getElementById('bu-trivia-wrong-tone-v1'))return;const s=document.createElement('script');s.id='bu-trivia-wrong-tone-v1';s.src='trivia-wrong-tone-repair-v1.js?v=20261106-live-approved-rich-negative-v5';s.defer=true;document.head.appendChild(s)})();

/* LIVE — owner-approved Family Worship compact setup, cinematic topic/level
   dropdowns, and headroom corrections, verified in Visual Lab at 8a4eef54fbe538ee74bc512e2e53b5b8eba08dae.
   Only the Family Worship setup and its modal menus are enhanced. Existing
   gameplay, scoring, audio and other modes remain unchanged. */
(()=>{if(document.getElementById('bu-fw-gathering-css-v1'))return;const l=document.createElement('link');l.id='bu-fw-gathering-css-v1';l.rel='stylesheet';l.href='family-worship-gathering-v1.css?v=live-family-approved-20261202-v1';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-fw-gathering-js-v1'))return;const s=document.createElement('script');s.id='bu-fw-gathering-js-v1';s.src='family-worship-gathering-v1.js?v=live-family-approved-20261202-v1';s.defer=true;document.head.appendChild(s)})();
(()=>{if(document.getElementById('bu-fw-outer-v2-css'))return;const l=document.createElement('link');l.id='bu-fw-outer-v2-css';l.rel='stylesheet';l.href='family-worship-gathering-outer-v2.css?v=20261106-live-approved-fw-v7';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-fw-gallery-v3-css'))return;const l=document.createElement('link');l.id='bu-fw-gallery-v3-css';l.rel='stylesheet';l.href='family-worship-picker-gallery-v3.css?v=20261106-live-approved-fw-v7';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-fw-gallery-v3-js'))return;const s=document.createElement('script');s.id='bu-fw-gallery-v3-js';s.src='family-worship-picker-gallery-v3.js?v=live-family-approved-20261202-v1';s.defer=true;document.head.appendChild(s)})();
(()=>{if(document.getElementById('bu-fw-gallery-crop-v4-css'))return;const l=document.createElement('link');l.id='bu-fw-gallery-crop-v4-css';l.rel='stylesheet';l.href='family-worship-gallery-crop-v4.css?v=20261106-live-approved-fw-v7';document.head.appendChild(l)})();

/* LIVE OWNER-APPROVED: Story Adventure post-answer discovery scroll V1.
   Exact approved Visual Lab CSS/JS, matching original shared V3 parchment
   and V2 wax art. This applies to legacy and newer post-answer Story dialogs
   only; their real text, native X/Next handlers, progression, rewards, audio,
   hints and other dialogs remain unchanged. */
(()=>{if(document.getElementById('bu-story-discovery-scroll-css-v1'))return;const l=document.createElement('link');l.id='bu-story-discovery-scroll-css-v1';l.rel='stylesheet';l.href='story-adventure-discovery-scroll-v1.css?v=20261106-live-story-discovery-scroll-v1';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-story-discovery-scroll-js-v1'))return;const s=document.createElement('script');s.id='bu-story-discovery-scroll-js-v1';s.src='story-adventure-discovery-scroll-v1.js?v=20261106-live-story-discovery-scroll-v1';s.defer=true;document.head.appendChild(s)})();

/* LIVE — owner approved Family Worship answer explanation parchment V2.
   Same QA-tested Visual Lab component (5f6857ab2c1cf27c62a7f447a73dd2c584dd15b9).
   Covers scored Trivia, Lightning, Word Relay, Story Discoveries answer
   results; original next-turn, scores, hints, audio and setup preserved. */
(()=>{if(document.getElementById('bu-fw-answer-scroll-css-v1'))return;const l=document.createElement('link');l.id='bu-fw-answer-scroll-css-v1';l.rel='stylesheet';l.href='family-worship-answer-scroll-v1.css?v=20261107-family-answer-v1';document.head.appendChild(l)})();
(()=>{if(document.getElementById('bu-fw-answer-scroll-js-v1'))return;const s=document.createElement('script');s.id='bu-fw-answer-scroll-js-v1';s.src='family-worship-answer-scroll-v1.js?v=20261107-all-four-answer-modes-v2';s.defer=true;document.head.appendChild(s)})();


/* LIVE owner-approved — Shared Rewards core host binding, Word Trails integration.
   Root game delegates through its actual authoritative wallet/entitlement and
   setWheelTheme functions; the module is shared with the Word Trails page.
   NO native purchases, music, gestures, menus or gameplay are modified here. */
(()=>{
 if(window.__BUPlatformRewardsHostInstalled)return;
 window.__BUPlatformRewardsHostInstalled=true;
 const script=document.createElement('script');
 script.id='bu-platform-rewards-core-v1';
 script.src='bu-platform-rewards-v1.js?v=live-word-trails55-v1';
 script.onload=()=>{
  if(typeof bu3824RefreshWallet!=='function'||
     typeof bu3824MergeEntitlements!=='function'||
     typeof bu3824OwnedWheels!=='function'||
     typeof setWheelTheme!=='function'||
     typeof economy==='undefined')return;
  window.BUPlatformRewards?.attachNativeHost({
   wallet:()=>{bu3824RefreshWallet();return {...economy}},
   owned:()=>{bu3824RefreshWallet();bu3824MergeEntitlements();return ['classic',...bu3824OwnedWheels()]},
   equip:(id)=>{
    bu3824RefreshWallet();bu3824MergeEntitlements();
    if(id!=='classic'&&!bu3824OwnedWheels().has(id))return false;
    setWheelTheme(id);
    return economy.equippedWheel===id;
   }
  });
 };
 document.head.appendChild(script);
})();


/* LIVE: owner-approved 30-level Word Trails — additive to original game. */
(()=>{if(document.getElementById('bu-wt-live-bootstrap'))return;
 const s=document.createElement('script');s.id='bu-wt-live-bootstrap';
 s.src='word-trails-live-bootstrap-v1.js?v=live-recovery-resume-20261202-v1';
 s.defer=true;document.head.appendChild(s);
})();


/* OWNER-APPROVED LIVE DAILY DISCOVERY — NOVEMBER 13 2026.
 * Only binds the existing #bu375-daily home tile and reader screen.
 * Original five-question Daily quiz saves, wallet, rewards and all other
 * modes remain unchanged; no TEST banner, test currency, or future browser.
 * Native LIVE settings, page navigation, and music remain authoritative.
 */
(()=>{'use strict';
 if(location.pathname.includes('/experiments/'))return;
 if(document.getElementById('bu-live-daily-illustrated-v1'))return;
 const style=document.createElement('link');
 style.rel='stylesheet';style.id='bu-live-daily-illustrated-v1-style';
 style.href='daily-discovery-illustrated-v1.css?v=20261114-live-daily60-no-picker-v1';
 document.head.append(style);
 const data=document.createElement('script');
 data.id='bu-live-daily-illustrated-v1-data';data.async=false;
 data.src='daily-discovery-insights-content-v1.js?v=20261114-live-daily60-no-picker-v1';
 data.onload=()=>{
   if(document.getElementById('bu-live-daily-illustrated-v1'))return;
   const app=document.createElement('script');
   app.id='bu-live-daily-illustrated-v1';app.async=false;
   app.src='daily-discovery-illustrated-v1.js?v=20261114-live-daily60-no-picker-v1';
   document.head.append(app);
 };
 data.onerror=()=>console.error('Daily Discovery illustrated data unavailable; original Daily screen has not been overwritten');
 document.head.append(data);
})();


/* LIVE — Genesis Episode 12 (Jacob and Esau: The Road Home).
 * Loads the validated, image-backed native chapter without changing existing
 * Story chapters, hints, reward balances, storage keys, or other modes. */
(()=>{'use strict';
 const id='bu-story-genesis12-live-loader';
 if(document.getElementById(id))return;
 const script=document.createElement('script');
 script.id=id;script.async=false;
 script.src='story-adventure-episode12-integration-test.js?v=20261115-episode12-live-v1';
 script.onerror=()=>console.warn('[Genesis12] LIVE chapter script failed to load');
 document.head.appendChild(script);
})();

/* Genesis Episodes 13/14 — selective release candidate. Preserve every LIVE
 * loader entry above; this append adds no TEST bootstrap or save coordinator. */
(()=>{'use strict';
 let leaving=false;
 const frozen=()=>window.__bu388SkipCheckpoint===true;
 const cancel=()=>{leaving=true;window.BUStoryReleaseLoad={...(window.BUStoryReleaseLoad||{}),status:'canceled',leaving:true};window.dispatchEvent(new Event('bu-story-cancel-loading'));observer.disconnect();};
 const observer=new MutationObserver(()=>{if(frozen())cancel();});
 observer.observe(document,{childList:true,subtree:true});
 window.addEventListener('beforeunload',cancel,{once:true});
 window.addEventListener('pagehide',cancel,{once:true});
 const deadline=Date.now()+60000;
 const wait=ready=>new Promise((resolve,reject)=>{
  function check(){if(frozen()&&!leaving)cancel();if(leaving)return reject(new DOMException('Document is leaving','AbortError'));if(ready())return resolve();if(Date.now()>deadline)return reject(Error('Story registration timed out'));setTimeout(check,60);}check();
 });
 const script=(id,src)=>new Promise((resolve,reject)=>{
  if(frozen()&&!leaving)cancel();
  if(leaving)return reject(new DOMException('Document is leaving','AbortError'));
  const tag=document.createElement('script');tag.id=id;tag.async=false;tag.src=src;
  tag.onload=resolve;tag.onerror=()=>reject(Error('Story release script unavailable: '+src));document.head.append(tag);
 });
 async function load(){
  if(leaving||window.BUStoryReleaseLoad)return;
  window.BUStoryReleaseLoad={status:'loading'};
  try{
   if(window.BULiveWalletSession&&!await window.BULiveWalletSession.ready){cancel();return;}
   if(frozen()){cancel();return;}
   await wait(()=>!!window.BUStoryGenesis12Test);
   await script('bu-story-release-compat','story-adventure-release-compat.js?v=live-story-stage3-20261204-v1');
   await script('bu-story-genesis13-release-loader','story-adventure-episode13-release.js?v=genesis13-14-current-v1');
   await wait(()=>['ready','failed'].includes(window.BUStoryGenesis13Test?.status));
   if(window.BUStoryGenesis13Test.status!=='ready')throw Error(window.BUStoryGenesis13Test.error);
   await script('bu-story-genesis14-release-loader','story-adventure-episode14-release.js?v=genesis13-14-current-v1');
   await wait(()=>['ready','failed'].includes(window.BUStoryGenesis14Test?.status));
   if(window.BUStoryGenesis14Test.status!=='ready')throw Error(window.BUStoryGenesis14Test.error);
   window.BUStoryReleaseLoad.status='ready';observer.disconnect();
  }catch(error){if(leaving)return;window.BUStoryReleaseLoad={status:'failed',error:error.message};console.error('Genesis release chapters unavailable',error);}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load,{once:true});else load();
})();
