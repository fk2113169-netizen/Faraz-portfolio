#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec2 v;uniform vec2 res,off;uniform float sc,gap,yaw,t,vert;uniform float hv[5];
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float cap(vec3 p,vec3 a,vec3 b,float r,float s){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r,s,h);}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}

float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float smx(float a,float b,float k){return -sm(-a,-b,k);}
// ---- column: a fluted shaft, an Ionic capital, a moulded base ----
float shaft(vec3 p){float r=length(p.xz),a=atan(p.z,p.x),R=.405-.028*p.y-.012*p.y*p.y;float f=fract(a*20./6.28318)*2.-1.;float fl=.046*sqrt(max(0.,1.-f*f));return (r-R+fl)*.72;}
float volute(vec3 p){vec3 q=p;q.x=abs(q.x)-.435;q.y-=2.02;float r=length(q.xy),a=atan(q.y,-q.x);float d=max(r-.232,abs(q.z)-.385);d=min(d,max(r-.085,abs(q.z)-.425));float g=abs(fract(log(max(r,.02)/.232)/.62+a/6.28318)-.5);float cut=smoothstep(.13,.26,g)*.034*step(.075,r);return max(d,abs(q.z)-.385-.02+cut*1.2)*.7;}
float column(vec3 p){float d=max(shaft(p),max(p.y-1.86,-.05-p.y));float r=length(p.xz);d=min(d,length(vec2(r-.36,p.y-1.80))-.036);float ec=max(ell(p-vec3(0,1.93,0),vec3(.50,.15,.50)),-(p.y-1.86));float eg=abs(fract(atan(p.z,p.x)*24./6.28318)-.5);d=min(d,(ec+.018*smoothstep(.18,.0,eg))*.8);
 d=min(d,bx(p-vec3(0,2.105,0),vec3(.44,.062,.375),.012));d=min(d,volute(p));d=min(d,bx(p-vec3(0,2.235,0),vec3(.53,.030,.44),.014));d=min(d,bx(p-vec3(0,2.295,0),vec3(.565,.022,.475),.010));
 d=min(d,length(vec2(r-.42,p.y+.03))-.055);d=min(d,max(r-.42,abs(p.y+.11)-.045));d=min(d,length(vec2(r-.47,p.y+.20))-.078);d=min(d,max(r-.47,abs(p.y+.22)-.075));d=min(d,bx(p-vec3(0,-.365,0),vec3(.56,.080,.56),.012));
 d+=(n3(p*7.)-.5)*.010*smoothstep(.45,.7,n3(p*3.+4.));return d;}
float cutAt(int i){if(true){if(i==0)return 1.58;if(i==1)return 1.12;if(i==2)return .66;return .20;}if(i==0)return -1.93;if(i==1)return -1.30;if(i==2)return -1.00;return 1.10;}
vec3 tilt(vec3 p){if(true){p.y-=.95;float c=cos(.24),s=sin(.24);p.yz=mat2(c,-s,s,c)*p.yz;p.y+=.95;}else{float c=cos(.30),s=sin(.30);p.xz=mat2(c,-s,s,c)*p.xz;}return p;}
vec3 rot(vec3 p){float c=cos(yaw),s=sin(yaw);if(true){p.xz=mat2(c,s,-s,c)*p.xz;}else{p.yz=mat2(c,s,-s,c)*p.yz;}return p;}
float body(vec3 p){return column(p);}
// x: distance, y: 1 surface 2 cut face, z: piece
// only the nearest slice is worked out in full; its neighbours are bounded by their cut planes
vec3 mp(vec3 P){vec3 T=tilt(P/sc),lb=T;float c1=1e3,c2=1e3,id=0.;for(int i=0;i<5;i++){vec3 l=T;float fi=float(i),lo=-9.,hi=9.;
 l.y-=(2.-fi)*gap;if(i>0)hi=cutAt(i-1);if(i<4)lo=cutAt(i);float cd=max(l.y+l.x*.20-hi,lo-l.y-l.x*.20)*.98;
 if(cd<c1){c2=c1;c1=cd;lb=l;id=fi;}else c2=min(c2,cd);}
 float d=body(rot(lb)),m=max(d,c1),n=max(c2,d-gap);return vec3(min(m,max(n,.02))*sc,c1>d?2.:1.,id);}
float ln(float c,float w,float a){float f=abs(fract(c)-.5);return smoothstep(w+a,w-a,.5-f);}
void main(){float asp=res.x/res.y;vec2 p=vec2((v.x-.5)*asp,v.y-.5)-off;if(vert>.5&&false)p=vec2(-p.y,p.x);vec3 ink=vec3(.085,.08,.10);vec4 o=vec4(0.);vec2 ex=true?vec2(.95,1.85+2.*gap):vec2(2.75+2.*gap,.95);vec2 c=true?vec2(0.,.95):vec2(0.);if(abs(p.x-c.x*sc)>ex.x*sc||abs(p.y-c.y*sc)>ex.y*sc){gl_FragColor=o;return;}
 vec3 ro=vec3(p,2.);float z=2.-(true?1.35:1.25)*sc,mn=1e3;vec3 m;bool hit=false;for(int i=0;i<100;i++){m=mp(ro-vec3(0,0,z));mn=min(mn,m.x);if(m.x<.0007){hit=true;break;}z+=max(m.x,.0009);if(z>2.+1.3*sc)break;}
 if(hit){vec3 P=ro-vec3(0,0,z);vec3 n=vec3(0.);for(int i=0;i<4;i++){float fi=float(i);vec3 e=vec3(mod(fi+1.,4.)<1.5?-1.:1.,0.,0.);e=fi<.5?vec3(1.,-1.,-1.):fi<1.5?vec3(-1.,-1.,1.):fi<2.5?vec3(-1.,1.,-1.):vec3(1.);n+=e*mp(P+e*.0010).x;}n=normalize(n);vec3 L=normalize(vec3(-.60,.62,.62));float li=clamp(dot(n,L)*.64+.38,0.,1.);if(false){vec3 rf=vec3(2.*n.z*n.x,2.*n.z*n.y,2.*n.z*n.z-1.);float hz=rf.y+rf.x*.25;li=mix(li,.52+.48*smoothstep(.02,.25,hz)-.40*smoothstep(-.6,.0,hz)*(1.-smoothstep(.0,.16,hz)),.55);li+=pow(max(dot(n,normalize(L+vec3(0,0,1.))),0.),40.)*.7;}
  float ao=clamp(mp(P+n*.035*sc).x/(.035*sc),0.,1.);li=clamp(li*(.30+.70*ao),0.,1.);float sh=1.-li;float bend=n.x*1.6-n.y*1.1;vec2 dr=true?vec2(.22,.97):vec2(.80,.60);float w1=clamp((sh-.20)*.78,0.,.46),w2=clamp((sh-.56)*.9,0.,.40);float k=ln(dot(p,dr)*118.+bend*1.8,w1,.09)*step(.02,w1);k=max(k,ln(dot(p,vec2(-dr.y,dr.x))*118.+bend*1.4,w2,.09)*step(.02,w2));k=max(k,smoothstep(.28,.12,n.z));k=max(k,smoothstep(.6,1.05,length(fwidth(n)))*.8);
  float h=0.;for(int i=0;i<5;i++)if(abs(m.z-float(i))<.5)h=hv[i];float cut=step(1.5,m.y);vec3 lo=mix(vec3(.87,.865,.85),vec3(.84,.50,.33),h),up=mix(vec3(1.),vec3(.965,.70,.53),h);lo=mix(lo,mix(vec3(.80,.73,.63),vec3(.74,.36,.20),h),cut);up=mix(up,mix(vec3(.90,.84,.745),vec3(.87,.50,.32),h),cut);vec3 col=mix(mix(lo,up,li),ink,k*(1.-.45*cut));o=vec4(col,1.);}
 else if(mn<.0020)o=vec4(ink,1.)*smoothstep(.0020,.0008,mn);
 gl_FragColor=o;}
