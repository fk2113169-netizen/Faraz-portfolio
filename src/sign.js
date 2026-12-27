import {cl,mx,ss} from './lib';
// "intj" in small letters, with the orange dot of the opening on the i and the j. As the reader scrolls the four letters
// close up into one sign: the i is the left leg of the n; the t and the j share its right leg.
const INK='#16141a',PAPER='#fbfaf7',OR='#e25c16',W=.046,N=48;
const bounce=t=>t<.62?(t/.62)**2:t<.86?1-.10*(1-((t-.74)/.12)**2):1-.025*(1-((t-.93)/.07)**2);
// a curved stroke, given by its two edges; the crease runs down the middle, so one half can lie in the shade
const band=(a,b)=>{const P=new Path2D,H=new Path2D;a.forEach((p,i)=>i?P.lineTo(...p):P.moveTo(...p));for(let i=b.length-1;i>=0;i--)P.lineTo(...b[i]);P.closePath();a.forEach((p,i)=>i?H.lineTo(...p):H.moveTo(...p));for(let i=b.length-1;i>=0;i--)H.lineTo((a[i][0]+b[i][0])/2,(a[i][1]+b[i][1])/2);H.closePath();return[P,H]};
const stem=(x,y0,y1)=>{const P=new Path2D,H=new Path2D;P.rect(x-W/2,y0,W,y1-y0);H.rect(x,y0,W/2,y1-y0);return[P,H]};
// the shoulder of the n: hair-thin where it leaves the left leg, full where it becomes the right one
const arch=(l,r,t,y)=>{const a=[],b=[],x0=l+W/2-.004,o=r+W/2,n=r-W/2,k=.112;for(let i=0;i<=N;i++){const q=Math.PI*(1-i/N*.5)-0,f=i/N,c=(x0+o)/2,R=(o-x0)/2,c2=(x0+n)/2,R2=(n-x0)/2,g=Math.PI*(1-f);a.push([c+R*Math.cos(g),t+k-k*1.06*Math.sin(g)**.9]);b.push([c2+R2*Math.cos(g),t+k+.012*(1-f)-(k*1.06-.013)*Math.sin(g)**.9])}a.push([o,y]);b.push([n,y]);return band(a,b)};
const hook=(x,y0,y1)=>{const a=[[x+W/2,y0]],b=[[x-W/2,y0]],c=x-.041,o=x+W/2-c,n=x-W/2-c;for(let i=0;i<=N;i++){const g=i/N*Math.PI*.985;a.push([c+(i/N<.5?o:mx(o,.047,(i/N-.5)*2))*Math.cos(g),y1+.078*Math.sin(g)]);b.push([c+(i/N<.5?n:mx(n,.036,(i/N-.5)*2))*Math.cos(g),y1+(.078-.017)*Math.sin(g)-.004*i/N])}return band(a,b)};
export function sign(x,a,b,d,u){
 const m=ss(.40,.76,u),e=ss(.74,1,u),B=.649,T=.376,dot=.0272;
 const l=mx(.357,.418,m),r=mx(.516,.582,m),i=mx(.257,l,m),t=mx(.632,r,m),j=mx(.744,r,m),s=mx(1,1.17,m),tt=mx(.306,.334,m),dy=mx(.290,.268,m);
 x.save();x.translate(a+mx(.465,.485,m)*d,b+mx(.615,.602,m)*d);x.scale(d*s,d*s);x.translate(-.5,-.53);
 const S=[stem(i,T,B),stem(l,T,B),arch(l,r,T,B),stem(t,tt,B),hook(j,T,mx(.712,.706,m))];const bar=new Path2D;bar.rect(t-.054,T,.108,.0085);
 x.fillStyle=INK;for(const[P]of S)x.fill(P);x.fill(bar);
 // once it is one sign it turns to engraved metal: a light runs down it and leaves one half of every stroke bright
 if(e>0){x.save();x.beginPath();x.rect(0,T-.08,1,.48*e);x.clip();const lw=.0048;x.lineWidth=lw*2;x.strokeStyle=INK;x.lineJoin='miter';const E=[S[1],S[2],hook(j,tt,.706)];for(const k of[0,1,2]){x.save();x.clip(E[k][0]);x.fillStyle=PAPER;x.fill(E[k][0]);x.fillStyle=INK;x.fill(E[k][1]);
   // fine strokes across the bright half
   x.save();x.lineWidth=.0019;x.beginPath();for(let y=T-.08;y<.82;y+=.0074){x.moveTo(0,y+.12);x.lineTo(1,y-.28+.0)}x.globalAlpha=k?.8:.55;x.stroke();x.restore();x.stroke(E[k][0]);x.restore()}x.fillStyle=INK;x.fill(bar);x.restore()}
 // the dots: they fall in, one after the other, and ride along
 x.fillStyle=OR;[[i,.02],[j,.12]].forEach(([X,at])=>{const f=bounce(cl((u-at)/.20)),g=dot*ss(0,.08,u-at);if(g<=0)return;x.beginPath();x.ellipse(X,dy-(1-f)*.036,g,g,0,0,7);x.fill()});x.restore()}
