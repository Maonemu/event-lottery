'use strict';
// Load the existing app only after encrypted storage has been authenticated.
const SecurityBoot={raw:null,text:null,ctx:null,busy:false,failed:false};
(async()=>{
 const gate=document.getElementById('securityGate'),status=document.getElementById('gateStatus'),pass=document.getElementById('gatePass'),unlock=document.getElementById('gateUnlock');
 const app=document.getElementById('appShell');app.hidden=true;app.inert=true;
 try{SecurityBoot.raw=localStorage.getItem('event-lottery-v1');const parsed=SecurityBoot.raw?JSON.parse(SecurityBoot.raw):null;
 if(SecurityCore.isEnvelope(parsed)){SecurityCore.inspect(parsed);status.textContent='暗号化済みデータを開くにはパスフレーズを入力してください。';pass.hidden=false;unlock.hidden=false;
 await new Promise(resolve=>{unlock.onclick=async()=>{if(SecurityBoot.busy)return;SecurityBoot.busy=true;unlock.disabled=true;try{let result=await SecurityCore.open(parsed,pass.value);SecurityBoot.ctx=result.ctx;SecurityBoot.text=result.text;pass.value='';resolve()}catch(e){status.textContent=e.message;pass.value='';pass.focus()}finally{SecurityBoot.busy=false;unlock.disabled=false}};pass.onkeydown=e=>{if(e.key==='Enter')unlock.click()};pass.focus()});
 }else SecurityBoot.text=SecurityBoot.raw;
 pass.value='';pass.hidden=true;unlock.hidden=true;status.textContent='読み込み中…';
 let loadError=null;const capture=e=>{loadError=e.error||Error(e.message||'スクリプトの実行エラー')};window.addEventListener('error',capture);
 for(const file of ['form-core.js','multi-core.js','cast-core.js','x-entry.js','x-ui.js','app.js','management.js','custom.js','security-ui.js','multi-ui.js','cast-ui.js','renewal.js','form-ui.js'])await new Promise((resolve,reject)=>{let s=document.createElement('script');s.src=file+'?v=1.6.3.1';s.onload=()=>loadError?reject(loadError):resolve();s.onerror=()=>reject(Error(file+' の読み込み失敗'));document.head.append(s)});
 window.removeEventListener('error',capture);if(!SecurityBoot.ready)throw Error('アプリの初期化に失敗しました');SecurityBoot.text=null;gate.hidden=true;app.inert=false;app.hidden=false;
 }catch(e){SecurityBoot.text=null;SecurityBoot.ctx=null;SecurityBoot.failed=true;status.textContent='読み込みを停止しました。保存データは変更していません。 '+e.message;pass.hidden=true;unlock.hidden=true}
})();
