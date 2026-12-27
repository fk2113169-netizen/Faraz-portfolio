// a match being struck, made on the spot: a short scratch and a soft flame. Fuller on things you can press, shorter and quieter everywhere else
let c,o,nb;const rnd=a=>1+(Math.random()-.5)*a;
const start=()=>{c=new(window.AudioContext||window.webkitAudioContext)();o=c.createGain();o.gain.value=.62;o.connect(c.destination);nb=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1};
// one breath of noise through a filter that slides from f to to; a: how it rises, d: how it dies away
const hiss=(t,f,q,v,d,a=.001,to=f)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=nb;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(to,t+a+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);s.connect(b).connect(g).connect(o);s.start(t,Math.random()*.6,a+d+.05)};
const strike=e=>{try{if(!c)start();if(c.state!=='running')c.resume();const hot=!!e.target.closest?.('a,button,input,textarea,label,[role=button],.pn,.cd'),t=c.currentTime+.004,v=hot?1:.45;
 hiss(t,2600,.9,.24*v,.050,.016,4300);for(let i=0;i<4;i++)hiss(t+.012+i*.011*rnd(.5),4200*rnd(.4),4,.12*v,.006);hiss(t+.070,1300,.5,.26*v,hot?.24:.12,.030,520)}catch{}};
addEventListener('click',strike,{capture:true,passive:true});
