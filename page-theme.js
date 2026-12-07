'use strict';
// Read only theme fields; never render or modify event records.
try {
 const d=JSON.parse(localStorage.getItem('event-lottery-v1')||'{}');
 const themes=['dark','light','pink','green','blue','gothic','sakura','lavender','mint','sky','cream','peach','mono','japan','midnight','downer','neon','gold','wine','forest','ocean','retro'];
 if(themes.includes(d.theme))document.body.dataset.theme=d.theme;
 const v=d.design,b=document.body;
 for(const k of ['bg','panel','text','accent','btn','muted','line'])if(typeof v?.colors?.[k]==='string'&&/^#[0-9a-f]{6}$/i.test(v.colors[k]))b.style.setProperty('--'+k,v.colors[k]);
 if([13,15,17,19].includes(v?.size))b.style.setProperty('--font-size',v.size+'px');
 if(['0','8','16','26'].includes(v?.radius))b.style.setProperty('--radius',v.radius+'px');
 // Legal text stays opaque and readable, even with custom backgrounds.
 const hex=c=>{c=c.trim();return /^#[0-9a-f]{3}$/i.test(c)?'#'+c.slice(1).split('').map(x=>x+x).join(''):c};
 const lum=c=>{c=hex(c);if(!/^#[0-9a-f]{6}$/i.test(c))return null;return c.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0)};
 const s=getComputedStyle(b),p=lum(s.getPropertyValue('--panel')),t=lum(s.getPropertyValue('--text'));
 if(p!==null&&t!==null&&(Math.max(p,t)+.05)/(Math.min(p,t)+.05)<4.5){let c=p>.179?'#000000':'#ffffff';b.style.setProperty('--text',c);b.style.setProperty('--muted',c);b.style.setProperty('--accent',c)}
} catch {} 
