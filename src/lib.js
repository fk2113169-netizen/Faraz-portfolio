export const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mx=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
export const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const P={x:innerWidth*.7,y:innerHeight*.4,at:-1e9,in:false};
addEventListener('pointermove',e=>{P.x=e.clientX;P.y=e.clientY;P.at=performance.now();P.in=true},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>P.in=false);for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerType!=='mouse')P.in=false});
/* weak phones and laptops start lighter; anything that still struggles is made lighter while it runs */
const n_=navigator;export const lite=(n_.hardwareConcurrency||8)<=4||(n_.deviceMemory||8)<=4||!!n_.connection?.saveData;export const Q={k:lite?.8:1};export const dpr=m=>Math.max(.6,Math.min(devicePixelRatio||1,lite?Math.min(m,1.25):m)*Q.k);
let gl_=0,ga=0,gn=0;const watch=n=>{const d=n-gl_;gl_=n;if(d>0&&d<250){ga+=d;if(++gn===50){if(ga/50>23&&Q.k>.55)Q.k=Math.max(.55,Q.k*.85);ga=gn=0}}};
/* sizes are measured once and remembered until the layout really changes, so a frame never has to stop and re-measure the page */
export const V={y:0,n:0,ver:0},first={f:null};const bx=new Map();const stale=()=>{V.ver++;bx.clear()};addEventListener('resize',stale);new ResizeObserver(stale).observe(document.documentElement);
export function box(e){let b=bx.get(e);if(!b){const r=e.getBoundingClientRect();b={t:r.top+scrollY,l:r.left,w:r.width,h:r.height};bx.set(e,b)}const top=b.t-V.y;return{top,bottom:top+b.h,left:b.l,right:b.l+b.w,width:b.w,height:b.h}}
/* true while an element is on or close to the screen; the browser works this out by itself */
const seen=new WeakMap(),io=new IntersectionObserver(l=>l.forEach(x=>seen.set(x.target,x.isIntersecting)),{rootMargin:'80px'});export const shown=e=>{if(!seen.has(e)){seen.set(e,true);io.observe(e)}return seen.get(e)};
export const light=()=>lite||Q.k<.8;
/* while the opening plays the page underneath rests, and the heavy drawings wait until it is over */
const wt=[];export const hold={on:document.documentElement.classList.contains('intro'),busy:document.documentElement.classList.contains('intro'),go(){hold.on=false},end(){hold.on=hold.busy=false;wt.splice(0).forEach(([f,ms])=>setTimeout(f,ms*.3))}};export const later=(f,ms)=>hold.busy?(wt.push([f,ms]),0):setTimeout(f,ms);
/* where the statue stands when the page is at the top */
export const spot=(W,H)=>{const as=W/H,mob=as<.8,S=[mob?.02:as*.19,mob?-.5+Math.min(.72,as*1.46)*.5-.01:-.066,mob?Math.min(.72,as*1.46):.93],h=S[2]*H;return{S,x:W/2+S[0]*H-h*.375,y:H*(.5-S[1])-h/2,w:h*.75,h}};
const subs=new Set();let on=false;export function tick(f){subs.add(f);if(!on){on=true;const k=n=>{if(hold.on){requestAnimationFrame(k);return}if(!hold.busy)watch(n);first.f?.(n);V.y=scrollY;V.n++;subs.forEach(s=>s(n));requestAnimationFrame(k)};requestAnimationFrame(k)}return()=>subs.delete(f)}
/* ---- the golden rectangle, shared by the statue canvas and the drawing on top of it ---- */
export const PH=(1+Math.sqrt(5))/2,GS={p:0};
export const SQ=[];(()=>{let x=0,y=0,w=PH,h=1;for(let i=0;i<8;i++){const m=i%4,s=Math.min(w,h);if(m===0){SQ.push([x,y,s]);x+=s;w-=s}else if(m===1){SQ.push([x,y,s]);y+=s;h-=s}else if(m===2){SQ.push([x+w-s,y,s]);w-=s}else{SQ.push([x,y+h-s,s]);h-=s}}SQ.last=[x,y,w,h]})();
export const T={move:[.035,.13],draw:[.07,.27],zoom:[.33,.845]};
export function cam(p,W,H){const L=SQ.last,mob=W<H,s0=mob?W*.80/PH:Math.min(W*.66/PH,H*.64),sf=Math.max(W*1.02/L[2],H*1.02/L[3]),z=ss(...T.zoom,p),s=Math.exp(mx(Math.log(s0),Math.log(sf),z)),q=(1/s-1/sf)/(1/s0-1/sf),cx=mx(L[0]+L[2]/2,PH/2,q),cy=mx(L[1]+L[3]/2,.5,q);return{s,z,q,s0,sf,X:v=>(v-cx)*s+W/2,Y:v=>(v-cy)*s+H/2+H*.03*q}}
export function sentence(W,H){const L=SQ.last,sf=Math.max(W*1.02/L[2],H*1.02/L[3]),w=L[2]*sf,h=L[3]*sf;return W<H?W*.116:Math.min(w*.108,h*.2)}

/* compile a heavy shader without freezing the page: ask for it early, use it once the browser says it is done */
export function build(c,F){const g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,failIfMajorPerformanceCaveat:true});if(!g)return{g:null,u:()=>null,ready:()=>false};g.getExtension('OES_standard_derivatives');const x=g.getExtension('KHR_parallel_shader_compile'),p=g.createProgram(),S=[[g.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}'],[g.FRAGMENT_SHADER,F]].map(([t,s])=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);g.attachShader(p,o);return o});g.bindAttribLocation(p,0,'p');g.linkProgram(p);g.flush();let ok=false;if(x){/* the browser only moves this work forward while it is being asked about it */const ask=setInterval(()=>{if(g.isContextLost()||g.getProgramParameter(p,x.COMPLETION_STATUS_KHR))clearInterval(ask)},120)}const L={};return{g,u:n=>L[n]??(L[n]=g.getUniformLocation(p,n)),ready(){if(ok)return true;if(x&&!g.getProgramParameter(p,x.COMPLETION_STATUS_KHR))return false;if(!g.getProgramParameter(p,g.LINK_STATUS)){S.forEach(o=>console.error(g.getShaderInfoLog(o)));return false}g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);return ok=true}}}
