import {useEffect,useRef} from 'react';import {P,cl,mx,ss,still,tick,GS,SQ,T as TL,cam,dpr,lite,box,V as view,spot,onSize,chip} from './lib';
import marble from './img/marble.webp';
const V='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
// draws only the statue (see-through around it). The name behind it is real text, and the universe inside the cut is computed per pixel, so nothing is ever stretched.
const F=`precision highp float;varying vec2 v;uniform sampler2D sm;uniform vec2 res,ptr;uniform vec3 s;uniform float t,open;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+17.3));}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,r=0.;for(int i=0;i<6;i++){r+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return r;}
// how much ink is at a point, read smoothly so the edge is a clean curve and never shows the grid of the small simulation
uniform sampler2D dye;uniform float n;
float tx(vec2 u){vec4 c=texture2D(dye,u);return c.r+c.g/255.;}
float ink(vec2 p){vec2 u=(p/1.1+.5)*n-.5,i=floor(u),f=u-i;vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,w2=1.-w0-w1-w3,a=w0+w1,b=w2+w3,o=(i-.5+w1/a)/n,q=(i+1.5+w3/b)/n;return a.y*(a.x*tx(o)+b.x*tx(vec2(q.x,o.y)))+b.y*(a.x*tx(vec2(o.x,q.y))+b.x*tx(q));}
// stars keep their size in screen pixels, so they stay pin sharp on any display
vec3 stars(vec2 p,float n,float keep,float r,float px){/* every layer is turned and pushed about, thinner in some places than others, with few bright stars and many faint ones, so no rows show */float an=n*.37;p=mat2(cos(an),sin(an),-sin(an),cos(an))*p;vec2 g=p*n;g.x+=.5*mod(floor(g.y),2.)+h1(vec2(floor(g.y),n))*.9;vec2 i=floor(g),f=fract(g);vec2 k=h2(i);if(h1(i+91.7)>keep*(.25+1.5*ns(p*9.+n)))return vec3(0.);vec2 d=(f-(.10+.80*k))/n/px;float hb=h1(i+5.1),l=length(d),b=.16+1.05*hb*hb*hb,tw=.78+.22*sin(t*(1.+3.*k.x)+k.y*40.);vec3 c=mix(vec3(.72,.84,1.),vec3(1.,.86,.70),step(.72,k.y));float core=smoothstep(r+.6,r-.6,l),halo=exp(-l*l/(r*r*9.))*.22;float ray=r>1.5?(exp(-abs(d.x)*1.3)*exp(-abs(d.y)*.16)+exp(-abs(d.y)*1.3)*exp(-abs(d.x)*.16))*.75:0.;return c*(core+halo+ray)*b*tw;}
void main(){float asp=res.x/res.y;vec2 q=vec2((v.x-.5)*asp,v.y-.5),p=(q-s.xy)/s.z,uv=p/vec2(.75,1.)+.5,par=ptr-.5;
 float sh=.10*smoothstep(1.05,.2,length((p-vec2(.10,-.02))/vec2(.42,.52)));vec4 bg=vec4(0.,0.,0.,sh);
 if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.){gl_FragColor=bg;return;}
 vec4 k=texture2D(sm,uv);if(k.a<.003){gl_FragColor=bg;return;}
 vec2 e=vec2(.003,.0024);vec3 w=vec3(.33);float lx=dot(texture2D(sm,uv+vec2(e.x,0.)).rgb-texture2D(sm,uv-vec2(e.x,0.)).rgb,w),ly=dot(texture2D(sm,uv+vec2(0.,e.y)).rgb-texture2D(sm,uv-vec2(0.,e.y)).rgb,w);
 vec2 to=vec2(par.x*asp,par.y)-q;float at=smoothstep(.75,.03,length(to));vec3 m=k.rgb*(.94+at*.12)+dot(vec2(lx,ly),normalize(to+1e-4))*at*.5*k.a;
 if(open>0.){float px=1./(res.y*s.z),f=ink(p);
  if(f>.25){vec2 g=vec2(ink(p+vec2(px*1.5,0.))-f,ink(p+vec2(0.,px*1.5))-f)/1.5;float in_=clamp((f-.5)/max(length(g),.0015)+.5,0.,1.);
   if(in_>0.){vec2 z=p-par*vec2(.030,.022);float L=dot(k.rgb,vec3(.30,.59,.11));
    vec2 wv=vec2(fb(z*5.+t*.012),fb(z*5.+9.2-t*.010));float n1=fb(z*7.+wv*2.6),n2=fb(z*15.-wv*2.+4.),dust=smoothstep(.34,.66,fb(z*11.+wv*3.4+20.));
    /* black space: only a breath of silver dust, so the stars stand out sharp and the face is still faintly there */vec3 u=vec3(.55,.60,.68)*(pow(n1,3.)*.42+pow(n2,4.)*.34)*mix(.15,1.,dust);u*=.25+1.5*smoothstep(.15,.9,L);u+=vec3(.006,.007,.009);
    u+=stars(z,170.,.62,.72,px)*1.1+stars(z+3.1,82.,.50,1.10,px)*1.5+stars(z+7.7,24.,.40,1.85,px)*1.9;m=mix(m,u*k.a,in_);}}}
 gl_FragColor=vec4(m,k.a+sh*(1.-k.a));}`;
// the ink itself: a small moving-liquid simulation that lives on the statue. The hand pushes it (each push is a pair of whirls, so nothing is squeezed or lost), and it melts back unevenly.
const FM=`precision highp float;varying vec2 v;uniform sampler2D dye;uniform vec4 I[8];uniform vec2 a,b;uniform float r,k,t,dt;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=(v-.5)*1.1,u=vec2(0.);for(int i=0;i<8;i++){vec2 d=p-I[i].xy;float q=dot(d,d)/.0042;u+=exp(-q*.5)*(I[i].zw*(1.-q)+d*dot(I[i].zw,d)/.0042);}
 u+=.00042*vec2(sin(p.y*19.+t*.9)+cos(p.y*31.-t*.6),cos(p.x*17.-t*.8)+sin(p.x*29.+t*.7));vec4 c=texture2D(dye,v-u*dt/1.1);float o=c.r+c.g/255.;
 vec2 d=b-a;float e=0.;for(int i=0;i<3;i++){float n=float(i),w=t*(.55+.13*n)+n*2.2;vec2 c=vec2(cos(w)+.35*sin(w*1.7),sin(w*.83+n))*r*(1.0+.25*sin(t*.7+n*1.9));float h=length(p-a-d*clamp(dot(p-a-c,d)/(dot(d,d)+1e-7),0.,1.)-c)/(r*(.86-.13*n));e+=exp(-h*h*1.1);}e*=1.+.5*(ns(p*15.+t*.3)-.5);
 o=max(o-dt*.0085*(.35+1.3*ns(p*8.+vec2(4.,t*.3))),smoothstep(.06,.62,e)*k);o=clamp(o,0.,1.)*254.99;gl_FragColor=vec4(floor(o)/255.,fract(o),0.,1.);}`;
export default function Cosmos(){const ref=useRef(),wr=useRef(),nm=useRef(),pic=useRef();useEffect(()=>{const cv=ref.current,g=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true});document.fonts.load('700 100px Melodrama').catch(()=>{}).finally(()=>nm.current&&(nm.current.dataset.in=1));if(g)chip(g);let W,H,q=1,dead=false,T=null,A,B,DY,mi=0,DN=lite?224:320,b;
 const place=(h,W,H)=>{let S=spot(W,H).S;if(h>TL.move[0]){const c=cam(h,W,H),r=SQ[0],e=ss(...TL.move,h),G=[(c.X(r[0]+r[2]*.5)-W/2)/H,.5-c.Y(r[1]+r[2]*.515)/H,c.s*r[2]*.94/H];S=S.map((v,i)=>mx(v,G[i],e))}return S};
 let von,no;const step=()=>{const v=cl(view.y/(box(document.getElementById('top')).height-view.H));GS.p=still?v:GS.p+(v-GS.p)*.16;if(Math.abs(v-GS.p)>.45)GS.p=v;if(Math.abs(v-GS.p)<.00003)GS.p=v;const on=GS.p<.62;const o=1-ss(.03,.095,GS.p);if(on!==von)wr.current.style.visibility=(von=on)?'visible':'hidden';if(o!==no)nm.current.style.opacity=no=o;return on};
 // no usable graphics chip: show the statue as a plain picture that still moves with the page
 if(!g){const e=pic.current;e.src=marble;e.style.display='block';cv.style.display='none';return tick(()=>{if(!step())return;const W=innerWidth,H=view.H,S=place(GS.p,W,H),h=S[2]*H;e.style.transform=`translate(${(W/2+S[0]*H-h*.375).toFixed(1)}px,${(H*(.5-S[1])-h/2).toFixed(1)}px) scale(${(h/1280).toFixed(4)})`})}
 const prog=f=>{const p=g.createProgram();[[g.VERTEX_SHADER,V],[g.FRAGMENT_SHADER,f]].forEach(([y,s])=>{const o=g.createShader(y);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));g.attachShader(p,o)});g.bindAttribLocation(p,0,'p');g.linkProgram(p);const U={};return{p,u:n=>n in U?U[n]:(U[n]=g.getUniformLocation(p,n))}};
 A=prog(FM);B=prog(F);b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const tex=(s,w)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,!!s);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!s);s?g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,s):g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,w,0,g.RGBA,g.UNSIGNED_BYTE,null);[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(a=>g.texParameteri(g.TEXTURE_2D,...a));return t};
 DY=[0,1].map(()=>{const t=tex(null,DN),f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);return{t,f}});g.bindFramebuffer(g.FRAMEBUFFER,null);
 function size(){W=innerWidth;H=view.H;const d=dpr(2)*q;cv.width=Math.round(W*d);cv.height=Math.round(H*d);last=''}
 const im=new Image;im.onload=()=>{if(dead)return;T=tex(im);size();document.documentElement.classList.add('ready')};im.src=marble;
 const onR=()=>T&&size();const offR=onSize(onR);
 let ax=.72,ay=.6,t0=performance.now(),was=false,lp=0,acc=0,fr=0,k=0,live=0,ox=0,oy=0,sx=0,sy=0,sl=0;var last='';const IM=new Float32Array(32);
 const off=tick(now=>{const on=step();if(!on||!T||document.hidden){lp=0;return}const h=GS.p,raw=lp?now-lp:16.7,dt=Math.min(raw/16.7,2.5);lp=now;const t=still?8:(now-t0)/1000,S=place(h,W,H),as=W/H;
  const nx=P.x/W,ny=1-P.y/H,dx=((nx-.5)*as-S[0])/S[2],dy=(ny-.5-S[1])/S[2],over=P.in&&h<.32&&((dx/.27)**2+((dy-.19)/.31)**2<1||(dy<-.02&&dy>-.5&&Math.abs(dx)<.36));
  if(over&&!was){ox=sx=dx;oy=sy=dy}was=over;const e=1-Math.pow(.5,dt);ax+=(nx-ax)*e;ay+=(ny-ay)*e;if(Math.abs(nx-ax)+Math.abs(ny-ay)<.0004){ax=nx;ay=ny}
  if(over)live=190;else if(live>0)live-=dt;const act=live>0;
  // nothing moved: leave the picture as it is and let the device rest
  const key=act?'':[cv.width,cv.height,ax.toFixed(4),ay.toFixed(4),...S.map(v=>v.toFixed(5))].join();if(!act&&key===last)return;last=key;
  if(act){if(raw<200){acc+=raw;if(++fr===30){if(acc/30>22&&q>.6){q=Math.max(.6,q*.85);size()}acc=fr=0}}
   k=over?mx(k,1,1-Math.pow(.78,dt)):0;const px=sx,py=sy;if(over){const f=1-Math.pow(.62,dt);sx=mx(sx,dx,f);sy=mx(sy,dy,f)}
   const f=Math.pow(.90,dt);for(let i=0;i<8;i++){IM[i*4+2]*=f;IM[i*4+3]*=f}if(over&&!still){const vx=(sx-px)/dt,vy=(sy-py)/dt,v=Math.hypot(vx,vy),c=v>.05?.05/v:1;if(v>.0008){IM.set([sx,sy,vx*c*.42,vy*c*.42],sl*4);sl=(sl+1)%8}}
   g.useProgram(A.p);g.bindFramebuffer(g.FRAMEBUFFER,DY[1-mi].f);g.viewport(0,0,DN,DN);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,DY[mi].t);g.uniform1i(A.u('dye'),1);g.uniform4fv(A.u('I'),IM);g.uniform2f(A.u('a'),px,py);g.uniform2f(A.u('b'),sx,sy);g.uniform1f(A.u('r'),.047);g.uniform1f(A.u('k'),k);g.uniform1f(A.u('t'),t);g.uniform1f(A.u('dt'),dt);g.drawArrays(g.TRIANGLES,0,3);mi=1-mi;g.bindFramebuffer(g.FRAMEBUFFER,null)}
  const u=B.u;g.useProgram(B.p);g.viewport(0,0,cv.width,cv.height);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,DY[mi].t);g.uniform1i(u('dye'),1);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,T);g.uniform1i(u('sm'),0);g.uniform1f(u('n'),DN);g.uniform2f(u('res'),cv.width,cv.height);g.uniform2f(u('ptr'),ax,ay);g.uniform3f(u('s'),...S);g.uniform1f(u('t'),t);g.uniform1f(u('open'),act?1:0);g.drawArrays(g.TRIANGLES,0,3)});
 return()=>{dead=true;off();offR()}},[]);return <div id="stage" ref={wr} aria-hidden="true"><div className="nm" ref={nm}><b>Faraz</b><b>Ahmed</b><i>AI systems engineer</i><q lang="la">Dubito, ergo cogito, ergo sum.</q></div><img ref={pic} className="pic" alt=""/><canvas id="cosmos" ref={ref}/></div>}
