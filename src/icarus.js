import {mx} from './lib';import {small} from './chess';import bodyI from './img/ic-body.webp';import leftI from './img/ic-left.webp';import rightI from './img/ic-right.webp';import featherI from './img/ic-feather.webp';
// Icarus, drawn in charcoal and seen from behind. He falls as the spiral moves; what he loses drifts up past him.
export async function icarus(){const load=async s=>{const i=new Image;i.src=s;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);return c},[b,l,r,f]=await Promise.all([bodyI,leftI,rightI,featherI].map(load)),cut=n=>{const c=document.createElement('canvas');c.width=300;c.height=195;c.getContext('2d').drawImage(f,-n*300,0);return small(c)},body=small(b),left=small(l),right=small(r),FE=[0,1,2].map(cut);
 let seed=23;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,F=[...Array(17)].map((_,i)=>({k:i%3,x:.06+.88*((i*.381)%1),y:R()*1.35,v:.55+R()*.95,s:.10+R()*.085,r:R()*6.28,w:(R()-.5)*7,q:R()*6.28}));
 return(x,a,b,d,u,res)=>{const put=(L,w,ax,ay,X,Y,r,al=1)=>{const W=w*d;let i=0;while(i<L.length-1&&L[i+1].width>=W*res)i++;const c=L[i],H=W*c.height/c.width;x.save();x.globalAlpha=al;x.translate(a+X*d,b+Y*d);x.rotate(r);x.drawImage(c,-ax*W,-ay*H,W,H);x.restore()};
  const feather=g=>{const y=((g.y-u*g.v)%1.35+1.35)%1.35-.17;put(FE[g.k],g.s,.5,.55,g.x+Math.sin(u*9*g.v+g.q)*.03,y,g.r+g.w*u,.92)};F.slice(0,10).forEach(feather);
  // the whole figure turns a little as he falls; each wing gives with the wind around the point where it meets his back
  const S=.665,t=mx(.20,-.10,u)+Math.sin(u*8)*.015,X=.505+Math.sin(u*5)*.012,Y=mx(.535,.565,u),c=Math.cos(t),s=Math.sin(t),at=(p,q)=>[X+(p*c-q*s)*S,Y+(p*s+q*c)*S],fl=Math.sin(u*15)*.045;
  put(body,S,.5,.5,X,Y,t);const A=at(.0975,.0051),B=at(.1561,.0528);put(left,.713*S,.8333,.9225,...A,t-.087+mx(-.08,.05,u)+fl);put(right,.602*S,.093,.8304,...B,t+mx(.10,-.06,u)-fl);
  F.slice(10).forEach(feather)}}
