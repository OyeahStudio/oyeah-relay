import {execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {readFileSync,lstatSync} from 'node:fs';
import {join} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
export function check(name,bytes){
 if(!/^(?:\.gitignore|LICENSE|(?:README|GUIDA|(?:START|INSTALL|CLOUD|LIVE|ADVANCED)(?:-IT)?|PROTOCOL|SECURITY|VAULT|CONTRIBUTING)\.md|(?:setup|vault)\.html|assets\/(?:business-plan|payoff|relay-demo)\.gif|assets\/relay-cover\.png|benchmarks\/(?:exchange-v1\.json|pilot\.mjs)|local\/(?:README|text-mode)\.md|local\/(?:Avvia-Relay|Prova-Relay|Confronta-Consumi|Test-Scambio)\.command|local\/(?:benchmark|brief|compare30|menu|preflight|quality|relay|report|smoke|usage)\.mjs|tests\/(?:check|(?:brief|compare30|launcher|local|preflight|text-mode|usage|vault)\.test)\.mjs)$/.test(name))
  throw Error('Unexpected release file');
 if(name.startsWith('assets/'))return;
 const s=new TextDecoder('utf-8',{fatal:true}).decode(bytes);
 if(/Drive folder\s+[\w-]{16,}|Private GitHub [\w-]+\/[\w.-]+ \| CHATGPT PR \d+|docs\.google\.com\/(?:document|spreadsheets|presentation)\/d\/[\w-]{16,}|drive\.google\.com\/open\?id=[\w-]{16,}/i.test(s))
  throw Error('Possible personalized configuration in '+name);
 if(/\x00|\/Users\/[^/\s]+\/|drive\.google\.com\/(?:drive\/(?:u\/\d+\/)?folders|file\/d)\/[\w-]{16,}|-----BEGIN (?:RSA |OPENSSH )?PRIVATE KEY-----|\b(?:ghp_|github_pat_|sk-)[\w-]{16,}/i.test(s))
  throw Error('Possible private data in '+name);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'});
 if(git('status','--porcelain','--untracked-files=all').trim())throw Error('Check a clean commit only');
 const paths=git('ls-files','-z').split('\0').filter(Boolean);
 for(const name of paths){
  const path=join(root,name);
  if(!lstatSync(path).isFile())throw Error('Not a regular file');
  check(name,readFileSync(path));
 }
 console.log('Checked '+paths.length+' tracked files. Package only with git archive HEAD. Review content and media manually.');
}
