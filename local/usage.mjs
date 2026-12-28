const count=n=>Number.isSafeInteger(n)&&n>=0;
export function usage(name,u){
  if(!u||!count(u.input_tokens)||!count(u.output_tokens))return null;
  const read=name==='claude'?u.cache_read_input_tokens:u.cached_input_tokens;
  const write=name==='claude'?u.cache_creation_input_tokens:0;
  if(!count(read)||!count(write))return null;
  const input=u.input_tokens+(name==='claude'?read+write:0);
  const total=input+u.output_tokens;
  if(!count(total)||read>input)return null;
  return {input,output:u.output_tokens,cacheRead:read,cacheWrite:name==='claude'?write:null,total};
}

export function parse(name,raw){
  let text,tokens;
  try{
    if(name==='claude'){
      const r=JSON.parse(raw);
      if(r.type!=='result'||r.subtype!=='success'||r.is_error)throw Error();
      text=r.result;
      tokens=usage(name,r.usage);
    }else{
      const events=raw.split(/\r?\n/).filter(Boolean).map(line=>JSON.parse(line));
      const ends=events.filter(e=>e.type==='turn.completed');
      if(ends.length!==1||events.some(e=>e.type==='turn.failed'))throw Error();
      text=events.findLast(e=>e.type==='item.completed'&&e.item?.type==='agent_message')?.item.text;
      tokens=usage(name,ends[0].usage);
    }
    if(typeof text!=='string'||!text.trim())throw Error();
    return {text:text.trim(),tokens};
  }catch{throw Error(name+' invalid or failed CLI result')}
}

export function summary(results){
  if(!results.length||results.some(r=>!r.ok||!r.tokens))return null;
  return Object.fromEntries(['input','output','cacheRead','total'].map(k=>[k,results.reduce((a,r)=>a+r.tokens[k],0)]));
}
