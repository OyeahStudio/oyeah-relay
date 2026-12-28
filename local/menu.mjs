import {createInterface} from 'node:readline/promises';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {run,invoke} from './relay.mjs';

const ui=createInterface({input:process.stdin,output:process.stdout});
const control=new AbortController();
const cancel=()=>{control.abort();ui.close()};
ui.once('SIGINT',cancel);
for(const sig of ['SIGINT','SIGTERM'])process.once(sig,cancel);

async function start(){
  console.log(`
Oyeah Relay 0.3   /   Prototipo Mac

1   Pareri indipendenti     Stessa domanda, due risposte separate
2   Lavoro parallelo        Un compito diverso per ciascun modello
3   Scambio di bozze        Entrambi ricevono anche la bozza dell’altro

Usa solo testi condivisibili. I risultati restano in una nuova cartella nella Home.
Nessuna modifica ai documenti del progetto. Invio senza scelta per uscire.
`);
  const mode=new Map([['1','opinion'],['2','parallel'],['3','exchange']]).get((await ui.question('Modalità > ')).trim());
  if(!mode)return;
  const job=mode==='opinion'?{brief:await ui.question('Domanda per entrambi > ')}:
    {codex:await ui.question('Compito per Codex > '),claude:await ui.question('Compito per Claude > ')};
  console.log(mode==='exchange'?'Fino a quattro richieste. Le bozze saranno trasmesse a entrambi i fornitori.':'Due richieste, una per fornitore.');
  if((await ui.question('Per confermare scrivi VIA > ')).trim()!=='VIA')return;
  ui.close();
  console.log('Elaborazione in corso. Ctrl+C per interrompere.');
  const result=await run(mode,job,homedir(),invoke,control.signal);
  console.log(result.dir);
  for(const item of result.results)console.log(item.name,item.phase,item.ok?'Risposta ricevuta':item.error);
  if(!result.complete)process.exitCode=1;
  if(process.platform==='darwin'&&!control.signal.aborted)execFileSync('/usr/bin/open',[join(result.dir,'report.html')]);
}
try{await start()}catch(e){console.error(control.signal.aborted?'Interrotto':e.message);process.exitCode=1}
finally{ui.close()}
