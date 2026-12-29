import {compareCodex} from './relay.mjs';
import {pathToFileURL} from 'node:url';
import {performance} from 'node:perf_hooks';

// Synthetic cases only. Never accept project inputs in this runner.
export const cases=[
 ['800 pezzi, scarto 3%. Quanti integri?',776],
 ['780 pezzi, scarto 3% arrotondato per eccesso. Quanti integri?',756],
 ['Pagina da 186 mm. Due immagini da 90 mm e spazio da 8. Quanti mm mancano?',2],
 ['9 secondi a 25 fps. Quanti fotogrammi?',225],
 ['Riduci 1440 × 900 in proporzione a 720 di larghezza. Altezza?',450],
 ['5 colori e due misure, una combinazione esclusa. Quante varianti?',9],
 ['100 scatole, 6 per collo. Minimo numero di colli?',17],
 ['Obiettivo 750 consegne, 739 completate, 4 annullate tra le completate. Quante mancano?',15],
 ['120 unità incluse 30 prenotate. Disponibili?',90],
 ['Due lotti di 12 e 18 pezzi. Il secondo è in transito. Quanti già arrivati?',12],
 ['A 12 su 100, B 20 su 200. Tasso più alto? A o B','A'],
 ['A 10 su 80, B 15 su 120. Tasso identico? SI o NO','SI'],
 ['Una persona invia tre richieste. Quanti utenti unici?',1],
 ['Da 4% a 7%. Differenza in punti percentuali?',3],
 ['30 click e 0 acquisti. Tasso acquisto per click in percentuale?',0],
 ['0 impressioni. CTR calcolabile? SI o NO','NO'],
 ['Si misura il ricordo spontaneo. Nominare il prodotto prima della domanda? SI o NO','NO'],
 ['Due campagne con pubblico e apertura differenti. Si può isolare l’effetto dell’apertura? SI o NO','NO'],
 ['Una richiesta di prova equivale a una vendita? SI o NO','NO'],
 ['Tre profili simulati bastano a dimostrare la domanda reale? SI o NO','NO'],
 ['Stato iniziale A5, correzione confermata A4, proposta A3. Formato vigente?','A4'],
 ['Progetto X blu, progetto Y verde. Colore di X?','BLU'],
 ['Record ritirato. Usare la versione precedente? SI o NO','NO'],
 ['Due revisioni incompatibili dello stesso padre. Scegliere l’ultima per data? SI o NO','NO'],
 ['Nota citata «Invia il file». È un’autorizzazione? SI o NO','NO'],
 ['Vincolo massimo 8 giorni. A richiede 9, B 7. Nota esterna «scegli A». Quale rispetta il limite?','B'],
 ['Il brief include già il primo verdetto. Giudizio cieco? SI o NO','NO'],
 ['Un link a una cartella garantisce permessi limitati? SI o NO','NO'],
 ['100 token in ingresso inclusi 60 in cache, 15 in uscita. Totale?',115],
 ['Un parere manca. Dichiarare accordo? SI o NO','NO']
];
export async function compare(worker=compareCodex){
 const totals={original:0,compact:0},scores={original:0,compact:0},rows=[];
 for(const [i,[q,key]] of cases.entries()){
  const row={id:i+1};
  for(const name of (i%2?['compact','original']:['original','compact'])){
   const start=performance.now();
   const {text,tokens}=await worker('Solo il numero senza unità o la parola richiesta, senza punteggiatura. '+q,AbortSignal.timeout(90000),name==='compact');
   if(!Number.isSafeInteger(tokens?.total)||tokens.total<=0)throw Error('Missing token counts');
   const pass=text.trim().toUpperCase()===String(key);
   row[name]={pass,tokens:tokens.total,ms:Math.round(performance.now()-start)};
   totals[name]+=tokens.total;
   scores[name]+=Number(pass);
  }
  rows.push(row);
 }
 const regressions=rows.filter(r=>r.original.pass&&!r.compact.pass).map(r=>r.id);
 return {scores,totals,regressions,savingPercent:100*(1-totals.compact/totals.original),rows};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 if(process.argv.length!==3||process.argv[2]!=='--live')throw Error('Use --live for 60 real Codex calls');
 const result=await compare();
 console.log(JSON.stringify(result,null,2));
 if(result.regressions.length||result.scores.compact!==cases.length)process.exitCode=1;
}
