import {small} from './chess';import manI from './img/sis-man.webp';import rockI from './img/sis-rock.webp';
// Sisyphus, in the same engraving as the knight. The reader's scroll is what pushes the boulder; scroll back and it rolls down again.
// K: size of one unit of the figure in the square; the rest are measures of the figure (see art: slope, reach, radius, length of two steps)
const K=.0225,TAN=.50953,CO=.89101,SI=.45399,SC=16.9,RB=6.4,HH=6.85,CYC=7.8/.62,PAN=.095,X0=.435,X1=.795,Y0=.945,g=x=>Y0-TAN*x;
function hill(){const c=document.createElement('canvas');c.width=c.height=1100;const x=c.getContext('2d');x.translate(100,0);let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647;
 // the path he walks, a peak he never reaches, and the drop behind it
 const top=[[-110,1000*g(-.11)]];for(let i=-3;i<=33;i++){const u=i/38;top.push([u*1000,1000*g(u)+(R()-.5)*3.2])}top.push([893,474],[914,462],[929,466],[941,488],[950,520],[963,548],[972,590],[986,628],[1010,680]);
 const P=new Path2D;top.forEach((p,i)=>i?P.lineTo(...p):P.moveTo(...p));const F=new Path2D(P);F.lineTo(1010,1110);F.lineTo(-110,1110);F.closePath();
 x.save();x.clip(F);x.strokeStyle=x.fillStyle='#16141a';x.lineCap='round';
 // strata: strokes that follow the slope, close and heavy under the path, thinning out as they go down
 for(let i=0;i<64;i++){const o=7+i*8.6,f=Math.max(0,1-i/60);let u=-120-R()*60;while(u<1000){const l=40+R()*150*(.4+f),y=v=>1000*g(v/1000)+o+Math.sin(v*.012+i*.35)*(3+i*.12);if(R()<.35+f*.62){x.beginPath();x.lineWidth=.9+3.6*f*f*(.6+R()*.5);x.moveTo(u,y(u));for(let k=1;k<=6;k++)x.lineTo(u+l*k/6,y(u+l*k/6));x.stroke()}u+=l+6+R()*26*(1.4-f)}}
 // the shaded far side
 for(let i=0;i<46;i++){const q=i/46;x.lineWidth=2.6*(1-q*.6);x.beginPath();x.moveTo(1010-q*4,560+i*10);x.lineTo(930-q*150-R()*24,520+i*10.5+R()*6);x.stroke()}x.restore();
 x.strokeStyle='#16141a';x.lineWidth=5;x.lineJoin='round';x.stroke(P);
 // loose stones on the way
 for(const[u,r]of[[.10,5],[.235,3.5],[.47,4.5],[.63,3],[.80,6]]){x.beginPath();x.ellipse(u*1000,1000*g(u)-r*.6,r*1.4,r,-.4,0,7);x.fillStyle='#fbfaf7';x.lineWidth=2.4;x.fill();x.stroke()}
 return small(c)}
export async function sisyphus(){const load=async s=>{const i=new Image;i.src=s;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);return small(c)},[man,rock]=await Promise.all([manI,rockI].map(load)),land=hill();
 return(x,a,b,d,u,res)=>{const pick=(L,w)=>{let i=0;while(i<L.length-1&&L[i+1].width>=w*res*.72)i++;return L[i]},cell=(L,i,cx,cy,w,X,Y,W,r=0)=>{const H=L[0].height/cy/(L[0].width/cx)*W,c=pick(L,W*cx),sw=c.width/cx,sh=c.height/cy;x.save();x.translate(X,Y);if(r)x.rotate(r);x.drawImage(c,(i%cx)*sw,(i/cx|0)*sh,sw,sh,-w[0]*W,-w[1]*H,W,H);x.restore()};
  // the eye climbs with him along the slope, so he covers more ground than the square has room for
  a+=PAN*(1-u)*d;b-=PAN*TAN*(1-u)*d;const k=K*d,q=X0+(X1-X0)*u,run=(q-X0)/CO/K,cx=q-SI*RB*K,cy=g(q)-CO*RB*K,hx=q-CO*SC*K-SI*HH*K,hy=g(q)+SI*SC*K-CO*HH*K,h=pick(land,d);
  // the stone turns by exactly as much as it has travelled
  const an=run/RB/Math.PI*180,j=Math.min(19,Math.round(an/8));
  x.drawImage(h,a-.1*d,b,1.1*d,1.1*d);cell(rock,j,5,4,[.5,.5],a+cx*d,b+cy*d,2*1.08*RB*k,(an-j*8)*Math.PI/180);
  cell(man,((Math.round((run/CYC+.08)*24)%24)+24)%24,6,4,[5.4/16,9.4/18.6],a+hx*d,b+hy*d,16*k)}}
