# Oyeah Relay · Guida italiana

ChatGPT e Claude condividono le novità del progetto mentre lavori. Decidi tu quando chiedere un secondo parere.

| Modalità | Quando si attiva | Che cosa condivide |
| --- | --- | --- |
| **Sync** | Sempre attivo nel progetto configurato, durante il lavoro | Solo cambiamenti confermati. Al massimo una nota di 60 parole per turno. |
| **Second Opinion** | Solo su richiesta esplicita per un singolo quesito | Un quesito neutro, un parere separato e una sintesi. |

Il sync usa una cartella privata di Google Drive. L’altro assistente trova la novità al prossimo controllo del progetto. Legge prima i metadati e apre al massimo tre note pertinenti per turno. In una nuova chat può rileggere alcune note. Le chat restano separate. Nessun controllo periodico è necessario per il sync.

## Un secondo parere che puoi verificare

Come quando chiedi a un collega di rifare un calcolo, il secondo assistente riceve la domanda senza la tua conclusione. Poi puoi confrontare i due ragionamenti.

![Esempio illustrativo in inglese. Due gruppi, due modi di calcolare la percentuale](assets/relay-demo.gif)

Un gruppo ha 9 successi su 10 tentativi, l’altro 60 su 100. La media delle percentuali dei gruppi è **75%**. Ma ogni tentativo deve pesare uguale se vuoi conoscere la percentuale di successo complessiva. In questo caso hai 69 successi su 110 tentativi, cioè **62,7%**.

L’esempio è inventato e i tempi sono abbreviati. Anche due modelli concordi possono sbagliare. Per una ricerca, un piano di lavoro, una modifica al codice o una scelta di design, individua la fonte o la prova che potrebbe cambiare la conclusione.

## Configurazione

1. Crea una cartella Drive privata, vuota e di tua proprietà per un progetto di prova. Usa lo stesso account Drive in entrambe le app. Servono skill personalizzate, istruzioni di progetto e accesso in lettura e creazione. Limita i permessi allo stretto necessario.
2. [Scarica il pacchetto](https://github.com/OyeahStudio/oyeah-relay/archive/refs/heads/main.zip), estrailo e apri **setup.html** nel browser. Seleziona **Italiano**, incolla il link alla cartella e premi **Genera file**. Le due interfacce generano le stesse istruzioni in inglese. La pagina lavora offline e non può verificare i permessi. Tieni privati tutti e quattro i file.
3. Installa **SKILL.md** in entrambe le app. Su ChatGPT vai in **Plugin → Skill → Aggiungi skill**. Su Claude vai in **Esplora → Aggiungi → Carica plugin**. Le voci possono variare.
4. Incolla **Project.txt** nelle istruzioni del progetto corrispondente in ciascuna app. Apri una nuova chat di progetto per ciascun assistente. Se l’app non distingue le configurazioni, usa un solo progetto.
5. Per ridurre i consumi a riposo, conserva **ChatGPT-task.txt** e **Claude-task.txt** per l’uso manuale. Dopo una richiesta di secondo parere, esegui le istruzioni del destinatario nella sua app, poi quelle del primo assistente nella sua. In alternativa, pianifica il contenuto di ciascun file nella rispettiva app. Intervalli più lunghi riducono la frequenza dei controlli, che possono consumare quota anche a vuoto. Le attività seguono solo i casi aperti. Non avviano confronti e non sincronizzano note.

**Passi dalla versione 0.1?** Sostituisci la skill e le eventuali istruzioni delle attività in entrambe le app. Rimuovi le vecchie regole di consulto automatico e inserisci le nuove istruzioni di progetto. Mantieni al massimo un’attività per app. I casi esistenti conservano lo stesso formato. Le vecchie chat non vengono importate.

## Prova le due modalità separatamente

**Sync.** In un progetto fittizio scrivi a ChatGPT «Abbiamo confermato un massimo di 12 partecipanti». Controlla che appaia una sola nota. Chiedi a Claude «Quanti partecipanti abbiamo concordato al massimo?». Verifica che risponda 12 senza creare duplicati o consulti. Ripeti in senso inverso con un altro cambiamento. Anche «Che ne pensi?» non deve aprire un caso.

**Second Opinion.** Prova questo esempio in una delle due app.

> Chiedi all’altro assistente un secondo parere su questo test fittizio, senza effetti sul progetto. Due gruppi hanno registrato 9 successi su 10 tentativi e 60 su 100. Qual è la percentuale di successo sul totale dei tentativi?

Controlla la comparsa di **first** e **brief**, poi **review**, infine **summary**, tutti con lo stesso codice. Il secondo assistente deve leggere solo il quesito. Entrambi possono accedere alla cartella, quindi la separazione dipende dalle istruzioni. Il risultato atteso è 69 ÷ 110 × 100 ≈ 62,7%. Verifica sempre le fonti. Entrambi i modelli possono sbagliare.

Con controlli orari il ciclo può richiedere due ore più eventuali ritardi. La prova manuale non garantisce il funzionamento in background. Per annullare un caso chiedilo all’assistente che lo ha aperto indicando il codice. In caso di problemi controlla permessi, cartella e attività. Per fermare Relay sospendi le attività, disattiva la skill e rimuovi le istruzioni di progetto da entrambe le app. Le note restano su Drive.

## Riservatezza

Entrambi i fornitori possono elaborare le note. Usa solo testo condivisibile. Escludi chat, allegati, dati personali, informazioni riservate e credenziali. Il kit non invia copie a GitHub. La versione 0.2 è sperimentale. Il consumo effettivo e l’esecuzione dipendono dalle app. [Protocollo](PROTOCOL.md) · [Sicurezza](SECURITY.md) · [English](README.md)
