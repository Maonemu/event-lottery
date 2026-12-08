'use strict';
// Web Crypto only; no network, no external dependencies.
const SecurityCore=(()=>{
 const enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true}),ITER=600000,MAX=30*1024*1024;
 const b64=a=>{let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)};
 const un64=(s,max)=>{if(typeof s!=='string'||s.length>Math.ceil(max/3)*4||s.length%4!==0||! /^[A-Za-z0-9+/]*={0,2}$/.test(s))throw Error('暗号化ファイルの形式が不正です');return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
 const random=n=>crypto.getRandomValues(new Uint8Array(n));
 const isEnvelope=d=>d?.format==='event-lottery-encrypted';
 function inspect(d){if(!isEnvelope(d)||d.version!==1||d.kdf!=='PBKDF2-SHA256'||d.cipher!=='AES-256-GCM'||d.iterations!==ITER)throw Error('未対応の暗号化形式です');let salt=un64(d.salt,16),iv=un64(d.iv,12),ct=un64(d.data,MAX);if(salt.length!==16||iv.length!==12||ct.length<16)throw Error('暗号化データが不正です');return {salt,iv,ct}}
 async function derive(pass,salt=random(16)){if(typeof pass!=='string'||!pass.length||pass.length>1024)throw Error('パスフレーズが不正です');let material=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);let key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITER,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);return {key,salt}}
 function aad(salt,theme){return enc.encode('event-lottery-encrypted|1|'+b64(salt)+'|'+theme)}
 async function seal(text,ctx,theme='dark'){let plain=enc.encode(text);if(plain.length>MAX-16)throw Error('データ容量の上限を超えています');let iv=random(12),ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad(ctx.salt,theme)},ctx.key,plain);return {format:'event-lottery-encrypted',version:1,kdf:'PBKDF2-SHA256',iterations:ITER,cipher:'AES-256-GCM',salt:b64(ctx.salt),iv:b64(iv),theme,data:b64(new Uint8Array(ct))}}
 async function open(d,pass){let {salt,iv,ct}=inspect(d);if(typeof d.theme!=='string'||! /^[a-z]{1,20}$/.test(d.theme))throw Error('暗号化形式が不正です');let ctx=await derive(pass,salt);try{let raw=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad(salt,d.theme)},ctx.key,ct);return {ctx,text:dec.decode(raw)}}catch{throw Error('パスフレーズが違うか、暗号化データが破損しています')}}
 function newPass(){let p=prompt('新しいパスフレーズ（12文字以上、忘れると復元できません）');if(p===null)return null;if(p.length<12||p.length>1024)throw Error('12〜1024文字で設定してください');if(prompt('確認のため同じパスフレーズを入力')!==p)throw Error('パスフレーズが一致しません');return p}
 return {derive,seal,open,isEnvelope,inspect,newPass,MAX};
})();
