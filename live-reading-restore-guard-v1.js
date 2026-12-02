/* LIVE Books pages: an old reader must not overwrite a coordinated restore.
 * No new save slot, wallet, menu or import mechanism. Reload uses existing
 * Books refresh-to-Home behavior; only stale reader writes are frozen. */
(()=>{'use strict';
const TX='bible-unfolded-restore-transaction-v3';
let stale=false;
const isReading=k=>/^buLiveGuide(?:Last|Finished):[0-3]$/.test(String(k));
function pause(){
 if(stale)return;stale=true;
 const show=()=>{
  const box=document.createElement('aside');box.id='bu-reading-save-changed';box.setAttribute('role','alert');box.style.cssText='position:fixed;inset:0 0 auto;z-index:2147483646;background:#153b45;color:#ffe6aa;padding:12px;font:16px/1.4 system-ui';
  const text=document.createElement('p');text.textContent='Saved progress changed in another game tab. Reload before continuing to save your reading.';
  const button=document.createElement('button');button.type='button';button.textContent='Reload game';button.style.minHeight='44px';button.onclick=()=>location.reload();box.append(text,button);document.body.append(box);
 };
 if(document.body)show();else document.addEventListener('DOMContentLoaded',show,{once:true});
}
const proto=Storage.prototype,set=proto.setItem,remove=proto.removeItem,clear=proto.clear;
proto.setItem=function(k,v){if(this===localStorage&&stale&&isReading(k))throw Error('Reload the reading page after restoring progress.');return set.call(this,k,v)};
proto.removeItem=function(k){if(this===localStorage&&stale&&isReading(k))throw Error('Reload the reading page after restoring progress.');return remove.call(this,k)};
proto.clear=function(){if(this===localStorage&&stale)throw Error('Reload the reading page after restoring progress.');return clear.call(this)};
window.addEventListener('storage',e=>{if(e.key===TX)pause()});
try{if(localStorage.getItem(TX)!==null)pause()}catch(_){}
})();
