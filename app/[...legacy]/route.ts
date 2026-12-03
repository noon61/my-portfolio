import {readFile} from 'node:fs/promises';
import path from 'node:path';
export const runtime='nodejs';
export async function GET(_request:Request,{params}:{params:Promise<{legacy:string[]}>}){
const {legacy}=await params;
if(!['images','works','css'].includes(legacy[0])||legacy.some(s=>s==='..'||s.includes('/')||s.includes('\\')))return new Response('Not found',{status:404});
const ext=path.extname(legacy.at(-1)||'').toLowerCase();
const types:Record<string,string>={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.gif':'image/gif'};
if(!types[ext])return new Response('Not found',{status:404});
try{const data=await readFile(path.join(process.cwd(),...legacy));return new Response(new Uint8Array(data),{headers:{'Content-Type':types[ext]}})}catch{return new Response('Not found',{status:404})}
}