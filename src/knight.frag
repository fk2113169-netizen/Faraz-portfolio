#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec2 v;uniform vec2 res,off;uniform float scale,yaw,t,px_;uniform int pid;uniform float pk;uniform vec3 J[17];
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float cap(vec3 p,vec3 a,vec3 b,float r,float s){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r,s,h);}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float limb(vec3 p,vec3 a,vec3 b,float r,float s,float bul){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r,s,h)-bul*sin(3.14*clamp(h*1.25,0.,1.));}
vec3 fr_(vec3 p,vec3 o,vec3 f){vec3 q=p-o;return vec3(dot(q.xy,f.xy),dot(q.xy,vec2(-f.y,f.x)),q.z);}
float saw(float x){float f=fract(x);return f*(1.-smoothstep(.86,1.,f));}
float face(vec3 p){vec3 q=fr_(p,J[3],normalize(J[16]));return ell(q-vec3(-.020,-.01,0.),vec3(.112,.165,.096));}
float plume(vec3 p){vec3 q=fr_(p,J[3],normalize(J[16]));q-=vec3(-.045,.155,0.);float sw=sin(t*1.7)*.02;float d=1e3;for(int i=0;i<10;i++){float k=float(i)/9.*.86;vec3 c=vec3(-.03-.36*k*k-.05*k,.075+.17*sin(k*2.5)-.36*k*k+sw*k,sw*k);d=sm(d,length((q-c)*vec3(1.,1.,1.5))-(.040+.050*sin(k*2.6))*(1.-.55*k*k*k),.075);}return (d-(n3(vec3(q.x*20.+q.y*14.,q.y*52.-q.x*30.,q.z*40.))-.5)*.024);}
float fig(vec3 p){vec3 hip=J[0],ch=J[1],nk=J[2],hd=J[3];vec3 up=normalize(ch-hip),fw=vec3(up.y,-up.x,0.);float d;
 // mail showing between the plates
 d=cap(p,hip,ch,.135,.155);d=sm(d,cap(p,ch,nk,.13,.075),.05);
 // breastplate with a ridge, cut at the waist
 vec3 q=vec3(dot(p-ch,fw),dot(p-ch,up),p.z-ch.z);float br=ell(q-vec3(.018,-.055,0.),vec3(.186,.270,.205))-.014*exp(-q.z*q.z*900.)*step(0.,q.x);br=max(br,-(q.y+.205));br=max(br,q.y-.155);d=min(d,br);
 // skirt of steel hoops
 vec3 h=vec3(dot(p-hip,fw),dot(p-hip,up),p.z);float y=clamp(h.y,-.235,.135);float rr=mix(.275,.166,(y+.235)/.37)+.016*(1.-saw((y+.235)*13.5));float sk=length(h.xz*vec2(1.05,.98))-rr;sk=max(sk,max(h.y-.135,-.235-h.y));sk=max(sk,-(length(h.xz)-rr+.030));d=min(d,sk*.7);
 for(int s=0;s<2;s++){vec3 sh=s==0?J[4]:J[7],el=s==0?J[5]:J[8],ha=s==0?J[6]:J[9];float sg=s==0?1.:-1.;vec3 a1=normalize(el-sh),a2=normalize(ha-el);
  // shoulder: three overlapping shells
  d=min(d,ell(p-sh-vec3(0.,.012,.012*sg),vec3(.112,.092,.106)));d=min(d,ell(p-mix(sh,el,.20),vec3(.098,.090,.094)));d=min(d,length(p-mix(sh,el,.36))-.074);d=min(d,length(p-mix(sh,el,.50))-.066);
  d=min(d,cap(p,sh,el,.056,.050));d=min(d,length(p-el)-.062);d=min(d,ell(p-el-vec3(0.,0.,.045*sg),vec3(.084,.084,.024)));
  d=min(d,cap(p,mix(el,ha,.10),mix(el,ha,.70),.054,.042));d=min(d,cap(p,mix(el,ha,.60),mix(el,ha,.88),.041,.066));d=min(d,ell(p-ha,vec3(.053,.050,.047)));
  vec3 lh=s==0?J[10]:J[13],kn=s==0?J[11]:J[14],ft=s==0?J[12]:J[15];
  d=min(d,cap(p,lh,mix(lh,kn,.5),.070,.074));d=min(d,limb(p,mix(lh,kn,.40),kn,.092,.072,.012));d=min(d,ell(p-kn-vec3(.018,0.,0.),vec3(.092,.080,.080)));d=min(d,length(p-mix(kn,lh,.19))-.084);d=min(d,length(p-mix(kn,ft,.19))-.074);d=min(d,ell(p-kn-vec3(0.,0.,.060*sg),vec3(.105,.105,.026)));
  d=min(d,limb(p,kn,ft+vec3(0,.03,0),.064,.043,.022));
  vec3 g=p-ft;float tx=clamp(g.x,-.04,.23);d=min(d,(cap(p,ft+vec3(-.045,-.005,0.),ft+vec3(.250,-.040,0.),.050,.010)-.006*(1.-saw((g.x+.05)*22.)))*.85);}
 // pointed helmet: skull, visor, eye slit, breathing holes, mail collar
 vec3 e=fr_(p,hd,normalize(J[16]));d=min(d,cap(p,hd-vec3(.03,.06,0.),nk+vec3(-.01,-.03,0.),.098,.160));
 float keel=.011*exp(-e.z*e.z*1500.);float he=ell(e-vec3(-.020,.040,0.),vec3(.132,.170,.118))-keel;float jw=ell(e-vec3(-.006,-.060,0.),vec3(.128,.175,.114))-keel;he=sm(he,jw,.05);he=max(he,-(e.y+.178-.05*smoothstep(-.02,-.14,e.x)*-1.));
 vec2 fz=vec2(abs(e.z),e.y);float eye=length(max(abs(fz-vec2(.040,.042+fz.x*.10))-vec2(.030,.005),0.))-.0165;float ns=max(fz.x-.0150-.013*smoothstep(.0,-.16,fz.y),max(fz.y-.045,-.30-fz.y));float op=max(min(eye,ns),-(e.x-.025));he=max(he,-op);he-=.007*smoothstep(.016,.010,abs(e.y+.160))*step(.0,-min(eye,ns)+1.)*step(.016,ns);
 d=min(d,he);return d;}

float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cyl(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xy),p.z))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
vec3 ax(vec3 p,vec3 o,vec3 u,vec3 w){vec3 q=p-o;vec3 s=cross(u,w);return vec3(dot(q,u),dot(q,w),dot(q,s));}
float prop(vec3 p){vec3 a=J[6],b=J[9];float d=1e3;
 if(pid==0){d=min(ell(p-a-vec3(.02,0,0),vec3(.135,.115,.11)),ell(p-b-vec3(.02,0,0),vec3(.135,.115,.11)));d=min(d,min(cap(p,a-vec3(.06,.02,0.),a-vec3(.13,.05,0.),.062,.058),cap(p,b-vec3(.05,.03,0.),b-vec3(.10,.08,0.),.062,.058)));}
 else if(pid==1){vec3 q=p-(a+b)*.5;q.z=abs(q.z);d=cyl(q,.020,.92);d=min(d,cyl(q-vec3(0,0,.74),.30,.034)-.006);d=min(d,cyl(q-vec3(0,0,.83),.225,.030)-.006);d=max(d,-(cyl(q-vec3(0,0,.70),.20,.035)));}
 else if(pid==2){vec3 u=normalize(vec3(.80,-.60,.0));vec3 q=ax(p,(a+b)*.5,u,vec3(0,0,1));d=cap(q,vec3(-.10,0,0),vec3(.20,0,0),.022,.024);d=min(d,bx(q-vec3(.52,0,0),vec3(.33,.066,.018),.016));d=min(d,length(p-vec3(1.12,.32+.05*sin(t*3.),.0))-.055);}
 else if(pid==3){vec3 u=normalize(vec3(.42,.90,.0));vec3 q=ax(p,a,u,vec3(0,0,1));d=cap(q,vec3(-.06,0,0),vec3(.34,0,0),.017,.012);vec3 e=q-vec3(.52,0,0);float rr=length(vec2(e.x*.80,e.y));d=min(d,length(vec2(rr-.145,e.z))-.013);vec2 g=abs(fract(e.xy*24.)-.5);if(rr<.145)d=min(d,max(abs(e.z)-.002,(min(g.x,g.y)-.07)/24.));vec3 k=p-vec3(1.02,2.30-.10*sin(t*2.4),0.);d=min(d,cap(k,vec3(0),vec3(.13,.09,0),.030,.075)-.0);}
 else if(pid==4){vec3 q=p-vec3(.62,0.,.10);float r=length(q.xz);float y=q.y;float w=.075+.17*exp(-y*7.)+.06*smoothstep(.62,.74,y)*step(y,.80);d=max(r-w,max(-y,y-.76))*.65;d=min(d,length(vec2(max(r-.12,0.),y-.77))-.028);d=min(d,ell(q-vec3(0,.90,0),vec3(.13,.13,.13)));d=min(d,min(bx(q-vec3(0,1.08,0),vec3(.022,.075,.022),.006),bx(q-vec3(0,1.09,0),vec3(.022,.020,.060),.006)));}
 else if(pid==5){vec3 c=(a+b)*.5+vec3(.07,.06,0.);vec3 q=ax(p,c,normalize(vec3(.72,.70,0.)),vec3(0,0,1));q.y=abs(q.y);float fl=.028*sin(q.y*9.);d=bx(q-vec3(0.,.135,fl*0.+.0),vec3(.165,.125,.018),.006);}
 else {vec3 c=(a+b)*.5+vec3(.0,.03,0.);d=bx(p-c,vec3(.055,.075,.125),.012);d=min(d,length(vec2(max(length((p-c-vec3(.12,0.,0.)).yz)-.062,0.),max(abs(p.x-c.x-.12)-.075,0.)))-.008);d=min(d,bx(p-c-vec3(0.,.095,.0),vec3(.032,.022,.045),.006));}
 return d+(1.-pk)*.5;}
vec2 mp(vec3 P){vec3 l=P/scale;float c=cos(yaw),s=sin(yaw);l.xz=mat2(c,s,-s,c)*l.xz;float f=fig(l),q=prop(l),w=plume(l),fc=face(l);vec2 o=f<q?vec2(f*scale*.82,1.):vec2(q*scale*.82,2.);if(fc*scale*.82<o.x)o=vec2(fc*scale*.82,4.);return w*scale*.82<o.x?vec2(w*scale*.82,3.):o;}
float ln(float c,float w,float a){float f=abs(fract(c)-.5);return smoothstep(w+a,w-a,.5-f);}
void main(){float asp=res.x/res.y;vec2 p=vec2((v.x-.5)*asp,v.y-.5)-off;vec3 ink=vec3(.085,.08,.10);vec4 o=vec4(0.);
 float sd=length(vec2(p.x-.04*scale,p.y*4.2)/scale);float hs=smoothstep(.95,.1,sd);o=vec4(ink,1.)*ln(p.y*170.+sin(p.x*16.)*.4,.42*hs,.10)*step(.02,hs)*step(p.y,.012*scale);
 if(abs(p.x)<scale*1.35&&p.y>-.16*scale&&p.y<scale*2.95){vec3 ro=vec3(p,2.);float z=2.-1.3*scale,mn=1e3;vec2 m;bool hit=false;for(int i=0;i<96;i++){m=mp(ro-vec3(0,0,z));mn=min(mn,m.x);if(m.x<.0008){hit=true;break;}z+=max(m.x,.0010);if(z>2.+1.3*scale)break;}
  if(hit){vec3 P=ro-vec3(0,0,z);vec3 n=vec3(0.);for(int i=0;i<4;i++){float fi=float(i);vec3 e=vec3(mod(fi+1.,4.)<1.5?-1.:1.,0.,0.);e=fi<.5?vec3(1.,-1.,-1.):fi<1.5?vec3(-1.,-1.,1.):fi<2.5?vec3(-1.,1.,-1.):vec3(1.);n+=e*mp(P+e*.0013).x;}n=normalize(n);vec3 LL=normalize(vec3(-.55,.72,.60));float li=clamp(dot(n,LL)*.62+.40,0.,1.);if(m.y<1.5){vec3 rf=vec3(2.*n.z*n.x,2.*n.z*n.y,2.*n.z*n.z-1.);float hz=rf.y+rf.x*.22;float env=.50+.50*smoothstep(.02,.20,hz)-.42*smoothstep(-.55,.0,hz)*(1.-smoothstep(.0,.14,hz))-.14*smoothstep(.55,1.,hz);li=mix(li,env,.58);li+=pow(max(dot(n,normalize(LL+vec3(0,0,1.))),0.),42.)*.8;}float ao=clamp(mp(P+n*.035*scale).x/(.035*scale*.82),0.,1.);li*=.25+.75*ao;li=clamp(li,0.,1.);float sh=1.-li;float bend=n.x*1.5-n.y*1.1;float w1=clamp((sh-.20)*.75,0.,.46),w2=clamp((sh-.55)*.9,0.,.40);vec2 dr=m.y>1.5?vec2(.86,.5):vec2(.30,.95);float fq=122.;float k=ln(dot(p,dr)*fq+bend*1.9,w1,.09)*step(.02,w1);k=max(k,ln(dot(p,vec2(-dr.y,dr.x))*fq+bend*1.5,w2,.09)*step(.02,w2));k=max(k,smoothstep(.30,.14,n.z));float dz=length(vec2(dFdx(z),dFdy(z))),dn=length(fwidth(n));k=max(k,smoothstep(.55,1.0,dn)*step(m.y,1.5));k=max(k,smoothstep(.012,.022,dz)*.0);vec3 b=m.y>1.5?mix(vec3(.80,.30,.05),vec3(.96,.46,.14),li):mix(vec3(.86,.87,.88),vec3(1.),li);vec3 oc=mix(b,ink,k*(m.y>1.5?.85:1.));if(m.y>3.5)oc=vec3(.045,.043,.055);else if(m.y>2.5)oc=mix(vec3(.075,.072,.088),vec3(.62,.63,.66),ln(dot(p,vec2(.55,.83))*122.+bend*2.6,clamp((li-.30)*.52,0.,.34),.09)*step(.31,li));o=vec4(oc,1.);}
  else if(mn<.0022)o=mix(o,vec4(ink,1.),smoothstep(.0022,.0009,mn));}
 gl_FragColor=o;}