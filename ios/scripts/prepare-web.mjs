import { cp, rm, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root=new URL('../',import.meta.url), src=new URL('../../dist/',root), dest=new URL('www/',root);
// Resolve shared dist relative to the script (ios/scripts -> repository root).
const shared=new URL('../../dist/',import.meta.url);
await rm(dest,{recursive:true,force:true});
await cp(shared,dest,{recursive:true});
const htmlPath=new URL('index.html',dest);
let html=await readFile(htmlPath,'utf8');
if(!html.includes('width=device-width,initial-scale=1')) throw Error('Viewport marker missing');
html=html.replace('width=device-width,initial-scale=1','width=device-width,initial-scale=1,viewport-fit=cover');
html=html.replace('</head>','<link rel="stylesheet" href="native.css"></head>');
html=html.replace('</body>','<script type="module" src="native.js"></script></body>');
await writeFile(htmlPath,html);
await cp(new URL('native.css',root),new URL('native.css',dest));
await cp(new URL('native.js',root),new URL('native.js',dest));
