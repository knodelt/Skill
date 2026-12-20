export const KEY='skill-world-save';export const VERSION=1;
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function fresh(){return {version:VERSION,x:340,y:500,time:480,energy:100,money:35,heat:0,injury:0,rep:0,skills:{body:1,mind:1,social:1,tech:1,biz:1,street:1,focus:1,art:1},xp:{},points:2,talents:[],stage:0,task:null,relations:{},history:[]}}
export function migrate(raw){const base=fresh();if(!raw||typeof raw!=='object'||raw.version!==VERSION)return base;return {...base,...raw,skills:{...base.skills,...raw.skills}}}
export function load(){try{return migrate(JSON.parse(localStorage.getItem(KEY)))}catch{return fresh()}}
export function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));return true}catch{return false}}
export function download(s){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}));a.download='skill-ashford.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
export function clock(t){const m=Math.floor(t)%1440;return 'Tag '+(Math.floor(t/1440)+1)+' · '+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
