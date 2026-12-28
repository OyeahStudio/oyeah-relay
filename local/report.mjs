import {readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';

const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export async function render(dir,{mode,complete,results,elapsedMs,tokens,firstMs,firstTokens,stop}){
  const metrics=(ms,t)=> (ms/1000).toFixed(2)+' s · '+(t?
    t.total+' tokens ('+t.input+' in, '+t.output+' out, '+t.cacheRead+' cached within input)':'tokens unavailable');
  const blocks=await Promise.all(results.map(async r=>{
    const file=r.name+'-'+r.phase+'.txt';
    const text=r.ok?await readFile(join(dir,file),'utf8'):'Nessuna risposta. '+r.error;
    return '<article><h2>'+r.name+' · '+r.phase+'</h2><small>'+metrics(r.ms,r.tokens)+'</small><pre dir="auto">'+escape(text)+'</pre></article>';
  }));
  const html=`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>Relay · ${mode}</title><style>
body{font:17px/1.5 system-ui;color:#191919;margin:5vw auto;width:min(90vw,1160px)}
header{display:flex;justify-content:space-between;border-bottom:2px solid;padding-bottom:1em}
b{color:${complete?'#1436d2':'#aa3200'}}main{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2em}
h2{font:600 14px monospace;text-transform:uppercase;border-bottom:1px solid #ccc;padding:1em 0}
pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;unicode-bidi:plaintext}
@media(max-width:680px){main{grid-template-columns:1fr;gap:0}}
</style><header><strong>Oyeah Relay / ${mode}</strong><b>${complete?'Complete':'Incomplete'}</b></header>
<p>Run · ${metrics(elapsedMs,tokens)}</p>
${mode==='exchange'?'<p>First round · '+metrics(firstMs,firstTokens)+'</p>':''}
${stop?'<b>'+escape(stop)+'</b>':''}
<main>${blocks.join('')}</main></html>`;
  await writeFile(join(dir,'report.html'),html,{flag:'wx',mode:0o600});
}
