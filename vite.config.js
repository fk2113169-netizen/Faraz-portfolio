import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import {viteSingleFile} from 'vite-plugin-singlefile';import {createHash} from 'node:crypto';
// The fonts are served from this site, so the page never waits for somebody else's server. Each build fetches the original,
// unchanged files, because their licence allows hosting them for this site but not sharing them in a public repository.
// If a file cannot be fetched during a build, the page simply keeps using its original address.
const fonts=()=>{const own=new Map();return{name:'own-fonts',apply:'build',async buildStart(){const{readFile}=await import('node:fs/promises'),html=await readFile('index.html','utf8');
  for(const u of new Set(html.match(/https:\/\/[^"')\s]+\.woff2/g)||[]))for(let n=0;n<4&&!own.has(u);n++)try{const r=await fetch(u,{signal:AbortSignal.timeout(20000)}),b=Buffer.from(await r.arrayBuffer());if(!r.ok||b.toString('latin1',0,4)!=='wOF2')throw Error('status '+r.status);
   const name=`assets/font-${createHash('sha256').update(b).digest('hex').slice(0,10)}.woff2`;this.emitFile({type:'asset',fileName:name,source:b});own.set(u,'/'+name)}catch(e){this.warn(`font not fetched (try ${n+1}): ${e.message}`)}},
 transformIndexHtml:{order:'post',handler:h=>{for(const[u,n]of own)h=h.split(u).join(n);return h}}}};
export default defineConfig(({mode})=>({plugins:[react(),...(mode==='single'?[viteSingleFile()]:[fonts()])],build:mode==='single'?{outDir:'single',assetsInlineLimit:1e8}:{}}));
