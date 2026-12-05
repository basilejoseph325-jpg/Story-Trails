/* Native presentation only. Reuse the existing wheel fitter after late mounts. */
(()=>{'use strict';
if(window.BULiveStage5Presentation)return;
let queued=false,screen=null,board=null,observer=null,visibility=null,installed=false;
const dragging=()=>typeof buHQPointer!=='undefined'&&buHQPointer!==null;
function schedule(){if(queued)return;queued=true;requestAnimationFrame(fit);}
function fit(){
 queued=false;
 const next=document.getElementById('bu3857-screen');
 if(!next||typeof window.bu3899FitLaterWheel!=='function')return;
 if(!installed){
  const original=window.bu3899FitLaterWheel;
  // The native helper's older dragging flag is no longer the active pointer.
  // Keep both the existing resize path and this late-mount path steady in a swipe.
  window.bu3899FitLaterWheel=function(){if(!dragging())return original.apply(this,arguments);};
  installed=true;
 }
 if(screen!==next){
  observer?.disconnect();visibility?.disconnect();screen=next;
  observer=new MutationObserver(fit);
  observer.observe(screen,{childList:true,subtree:true});
  visibility=new MutationObserver(fit);
  visibility.observe(screen,{attributes:true,attributeFilter:['hidden','style','class']});
 }
 const nextBoard=screen.querySelector('.bu3863-board');
 if(board!==nextBoard){resize.disconnect();board=nextBoard;if(board)resize.observe(board);}
 if(!screen.hidden&&!dragging())window.bu3899FitLaterWheel();
}
const resize=typeof ResizeObserver==='function'?new ResizeObserver(schedule):{observe(){},disconnect(){}};
// Native first-open/release wrappers can replace the entire Story root.
// Observe its identity from the document, rather than retaining a discarded node.
const mounts=new MutationObserver(()=>{if(document.getElementById('bu3857-screen')!==screen||!installed)fit();});
window.BULiveStage5Presentation=Object.freeze({version:'1.0.0'});
function boot(){mounts.observe(document,{childList:true,subtree:true});schedule();}
window.addEventListener('resize',schedule,{passive:true});
document.addEventListener('pointerup',schedule,{capture:true,passive:true});
document.addEventListener('pointercancel',schedule,{capture:true,passive:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
