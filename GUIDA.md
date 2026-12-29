# Oyeah Relay 0.5 · Cloud

**Continua su Claude una decisione presa in ChatGPT, o viceversa.** I due progetti si scambiano brevi note su Drive. Puoi provare dal telefono senza installare nulla sul computer.

[Inizia dal telefono](CLOUD-IT.md) · [Scarica il configuratore](https://github.com/OyeahStudio/oyeah-relay/archive/refs/heads/release/0.5.0.zip) · [English](README.md)

Per iniziare basta **Cloud**. Apri la guida qui sopra oppure estrai lo ZIP, apri `setup.html` in un browser e incolla il link alla cartella privata. Copia lo stesso testo nelle istruzioni dei due progetti. Il configuratore genera anche i due messaggi di prova. Usa **Avanzata** per skill, Vault e secondo parere.

**Relay non invia alcun dato a Oyeah.** Il configuratore e l’anteprima del Vault funzionano sul dispositivo, senza telemetria. Quando attivi la sincronizzazione, note e pareri vengono salvati nel tuo Google Drive privato. Google, OpenAI e Anthropic elaborano i dati attraverso gli account collegati. Le autorizzazioni dei connettori possono superare l’ambito del progetto. Anche eventuali copie di backup seguono le impostazioni che hai scelto.

## Modalità avanzata

**Relay 0.5.0** · [Prova le cinque sezioni del progetto](VAULT.md). La prova locale lascia inalterate le cartelle Drive esistenti.

ChatGPT e Claude condividono brevi note di progetto su Google Drive. Quando chiedi un secondo parere, il revisore ha istruzioni di aprire solo la domanda neutra. L’accesso condiviso a Drive non garantisce che la prima risposta sia nascosta. Il primo confronta le valutazioni e indica cosa verificare. Decidi tu.

**Per iniziare** servono una cartella Drive privata e due account con skill personalizzate, istruzioni di progetto e accesso a Drive in lettura e creazione.

[Scarica lo ZIP](https://github.com/OyeahStudio/oyeah-relay/archive/refs/heads/release/0.5.0.zip) · [Configurazione](#configurazione) · [Prima prova](#prima-prova) · [Tre casi aziendali](#un-lancio-tre-decisioni) · [English](README.md)

## Configurazione

Seleziona **Avanzata**. Il valore iniziale è **Solo questo progetto**. Per più progetti scegli **Progetti selezionati** e spunta le righe desiderate, oppure **Tutti i progetti elencati qui**. Ogni riga richiede un alias diverso e una cartella privata distinta. Usa un alias neutro come studio-1, senza nomi di clienti. Seleziona un progetto alla volta al secondo passaggio e completane installazione e prova prima di passare al successivo. Ogni file si chiama SKILL.md, quindi tienili in cartelle separate. I progetti futuri vanno aggiunti esplicitamente. Per disattivare un progetto, rimuovi le sue istruzioni, disattiva la skill associata e interrompi le relative attività in entrambe le app. Il configuratore non modifica le installazioni esistenti.

Estrai lo ZIP e apri **setup.html** nel browser. Il configuratore funziona in locale. Per iniziare bastano tre passaggi.

1. **Collega.** Collega lo stesso account Drive in entrambe le app. Crea una cartella privata vuota di tua proprietà e incolla il link nel configuratore. Per un progetto nuovo lascia attivo Project Vault.
2. **Configura.** Scarica **SKILL.md** una volta e installalo in entrambe le app. Copia le istruzioni e incollale nelle impostazioni di due nuovi progetti, uno per app. Salva e spunta le due caselle. Conserva file e istruzioni in privato.
3. **Verifica.** Invia il primo messaggio a ChatGPT, poi il secondo a Claude in una chat nuova. Inserisci solo il codice restituito da Claude. Controlla che i link indichino lo stesso file. La pagina confronta il codice in locale. Non accede agli account né verifica permessi o attività in background.

Se un’app non separa le configurazioni, limita la prova a un progetto. Le opzioni avanzate includono i quattro file originali. Per un secondo parere segui la prova qui sotto. I controlli programmati sono facoltativi e possono consumare quota.

**Aggiornamento** Chi usa la 0.4 può mantenere le impostazioni. Prova Cloud separatamente in nuovi progetti. Chiudi i casi precedenti col vecchio protocollo. Usa una cartella di prova vuota e privata. Aggiorna entrambe le app e le attività insieme. Non mescolare versioni.

### Prova inversa da telefono

Al passaggio 3 scegli **Inverti e avvia una nuova prova**. Cambiano sia il codice sia l’argomento. Invia il primo messaggio al mittente indicato e attendi il link verificato. Sul telefono apri il progetto corrispondente nell’altra app e invia solo il secondo messaggio in un nuovo thread. Verifica il codice e confronta gli ID dei due link. Ripeti per ogni progetto. Il test richiede accesso cloud a Drive in entrambe le app. Non dimostra che i controlli si avviino automaticamente o che il Mac possa restare spento.

## Prima prova

Dopo la configurazione, copia questo messaggio nella chat di progetto di ChatGPT.

```text
Chiedi a Claude un secondo parere con Relay. È una prova senza effetti sul progetto.
Ordiniamo 800 unità a 29 € ciascuna più 800 € di trasporto.
Servono 750 unità conformi. Quanti scarti possiamo accettare e quanto anticipiamo?
```

Esegui Claude-task.txt in una nuova chat Claude. A parere ricevuto, esegui ChatGPT-task.txt nella chat ChatGPT originale. Se la prima risposta manca, annulla il caso.

**Esempio di accordo.** Entrambi arrivano a **50 scarti e 24.000 €**. La sintesi può limitarsi a confermare il risultato. Verificalo con 800 − 750 e 800 × 29 € + 800 €. Se manca il secondo parere, il confronto è ancora aperto.

Su Drive cerca tre note con lo stesso codice, in ordine brief, review e summary. La prima valutazione datata rimane nella chat iniziale fino al confronto. Questa prova non verifica le attività programmate.

## Come funziona

| Modalità | Quando si attiva | Che cosa condivide |
| --- | --- | --- |
| **Sync** | Sempre attivo nel progetto configurato, durante il lavoro | Solo cambiamenti confermati. Al massimo una nota di 60 parole per turno. |
| **Second Opinion** | Solo su richiesta esplicita per un singolo quesito | Un quesito neutro, un parere separato e una sintesi. |

Il sync usa una cartella privata di Google Drive. L’altro assistente trova la novità al prossimo controllo del progetto. Legge prima i metadati e apre al massimo tre note pertinenti per turno. In una nuova chat può rileggere alcune note. Le chat restano separate. Nessun controllo periodico è necessario per il sync.

**Sync.** In un progetto fittizio scrivi a ChatGPT «Abbiamo confermato un massimo di 12 partecipanti». Controlla che appaia una sola nota. Chiedi a Claude «Quanti partecipanti abbiamo concordato al massimo?». Verifica che risponda 12 senza creare duplicati o consulti. Ripeti in senso inverso con un altro cambiamento. Anche «Che ne pensi?» non deve aprire un caso.

## Un lancio, tre decisioni

Un piccolo team prepara la prima campagna di vendita diretta. Ha dieci settimane per ricevere la merce, 90 giorni per recuperare l’investimento e sei secondi per raccontare la propria idea.

I casi, le cifre e le valutazioni sono inventati. Le GIF in inglese abbreviano i passaggi. Per ripetere la prova, incolla uno dei tre quesiti in un assistente configurato. Il secondo dovrebbe leggere solo il quesito, anche se entrambi hanno accesso alla cartella. Verifica le conclusioni anche quando concordano.

### Acquisti

![Confronto fra costo unitario, esborso e tempi di consegna](assets/relay-demo.gif)

> Chiedi un secondo parere su questo caso fittizio. Servono 750 unità conformi entro dieci settimane. Paghiamo in anticipo un intero lotto minimo. A offre 1.000 unità a 24 € più 1.200 € di trasporto, consegna alla nona settimana e scarti stimati al 4%. B offre 800 unità a 29 € più 800 € di trasporto, consegna alla sesta settimana e scarti stimati al 2%. Stesse specifiche, nessuna consegna frazionata o sostituzione garantita. Quale offerta firmeresti e a quali condizioni cambieresti idea?

| Verifica | A | B |
| --- | ---: | ---: |
| Esborso con trasporto | 25.200 € | 24.000 € |
| Unità conformi attese | 960 | 784 |
| Costo per unità conforme attesa | 26,25 € | 30,61 € |
| Margine sul fabbisogno | 210 | 34 |
| Tempo per controlli e sostituzioni | 1 settimana | 4 settimane |

**Prima valutazione.** A fa risparmiare circa 4,36 € per unità conforme. Se ci sono già ordini successivi, può valere la pena anticipare 1.200 € in più.

**Secondo parere.** B lascia più tempo per rimediare a una consegna difettosa. Gli scarti però sono stime. A può assorbire 250 scarti e B solo 50. Con 51 scarti (il 6,4% del lotto, oltre il triplo del tasso previsto) B scende a 749 unità.

**Trattativa.** Chiedere a B un impegno scritto per 750 unità conformi entro la decima settimana, sostituzioni incluse nel prezzo. Fissare criteri di accettazione e controllo alla sesta settimana. Se B rifiuta, verificare se A può anticipare l’ispezione e quanti ordini giustificano le scorte extra.

### Piano di lancio

![Risultato positivo e liquidità ancora da recuperare](assets/business-plan.gif)

> Chiedi un secondo parere su questo caso fittizio. B ha consegnato 784 unità conformi per 24.000 € già pagati. In 90 giorni prevediamo 700 vendite. Incassiamo 100 € netti per vendita e spendiamo 28 € per servirla, esclusa la merce. Il lancio costa 16.000 €, di cui 4.000 € rinviabili. Tutti gli incassi e pagamenti si chiudono nei 90 giorni. Con vendite inferiori del 30% recuperiamo l’esborso? Quando sbloccare gli ultimi 4.000 €?

Ripartiamo il costo del lotto sulle unità conformi, senza arrotondamenti intermedi. Le rimanenze conservano il costo attribuito. La simulazione esclude resi, riordini, imposte, oneri finanziari e altre spese generali.

| Al giorno 90 | Piano | −30% |
| --- | ---: | ---: |
| Vendite | 700 | 490 |
| Incassi meno costi di vendita (72 € ciascuna) | 50.400 € | 35.280 € |
| Costo della merce venduta | 21.428,57 € | 15.000 € |
| Risultato dopo 16.000 € di lancio | 12.971,43 € | 4.280 € |
| Saldo dopo il pagamento dell’intero lotto e del lancio | 10.400 € | −4.720 € |

**Prima valutazione.** A 490 vendite il risultato resta positivo. **Secondo parere.** Le 294 unità invendute sono già pagate. I 9.000 € in magazzino spiegano l’intera differenza fra risultato e cassa.

**Regola di spesa.** Impegnare prima 12.000 €. A 490 vendite restano comunque 720 € da recuperare. Ne servono 500 per coprire 36.000 € e 556 incassate per coprire tutti i 40.000 €. Se per arrivare a 556 serve pubblicità, provare una quota ridotta e misurare gli ordini aggiuntivi. Per capire quando serve più liquidità occorre anche il calendario dei pagamenti.

### Payoff

![Due proposte per lo stesso film di sei secondi](assets/payoff.gif)

> Chiedi un secondo parere su questo caso creativo fittizio. Chi vive fra appuntamenti e scadenze a volte sceglie la strada più lunga per tornare a casa. In sei secondi senza audio vediamo una persona uscire dal lavoro e superare a piedi la svolta abituale. Scrivi un payoff inglese di massimo cinque parole che renda intenzionale la deviazione. Evita promesse sulle prestazioni. Indica un possibile fraintendimento.

**Prima valutazione — “Off the clock.”** Racconta il sollievo di finire la giornata. Il passaggio dall’ultima riunione alla strada lo rende immediato. Potrebbe però sembrare una pubblicità per un sistema di rilevazione delle presenze.

**Secondo parere — “Take the long way home.”** Dà un senso alla scelta di proseguire. Il testo compare appena superato l’incrocio. Può sembrare un’indicazione stradale.

**Scelta creativa.** Per questo film proverei prima la seconda. Terrei la prima per una campagna sulla libertà dopo il lavoro. Sono proposte di prova, senza verifiche di originalità o disponibilità.

**Test prima di investire.** Mostrare lo stesso montaggio senza logo, assegnando a caso una sola frase a ogni spettatore. Chiedere «Che cosa ha scelto di fare e perché?». Contare chi riconosce spontaneamente una deviazione volontaria e annotare i fraintendimenti. Se entrambi i gruppi pensano che la persona si sia persa, rimontare la scena prima di cambiare di nuovo le parole. Solo la decisione confermata entra in Sync.

## Relay 0.3 · Opzione per Mac

[Avvio e misurazione](local/README.md) · Servono Node.js 22 o successivo, Codex CLI e Claude Code autenticati. Puoi usare gli strumenti locali senza collegare Drive.

| Modalità | Avvii delle CLI | Condivisione |
| --- | ---: | --- |
| Pareri indipendenti | 2 | Stessa domanda, risposte separate |
| Lavoro parallelo | 2 | Due incarichi separati |
| Scambio | Fino a 4 | Entrambi leggono le due bozze e le rivedono una volta |

**A riposo gli script locali fanno zero chiamate ai modelli.** I controlli programmati di Drive sono separati e possono consumare quota. Sync condivide brevi aggiornamenti durante il lavoro. Non copia le conversazioni e non conferma la lettura. Le sessioni locali ricevono da Relay i compiti inseriti e le sole bozze di cui autorizzi lo scambio.

### Prova su un Mac · 28 dicembre 2026

Entrambi i modelli hanno restituito il codice casuale dell’altro. La seconda riga include la prima.

| Lavoro svolto | Tempo | Input | Di cui da cache | Output | Token totali |
| --- | ---: | ---: | ---: | ---: | ---: |
| Due bozze indipendenti | 5,63 s | 13.361 | 7.424 | 20 | 13.381 |
| Bozze e revisione reciproca | 9,47 s | 26.816 | 14.848 | 42 | 26.858 |

In questa prova fermarsi al primo turno avrebbe evitato 13.477 token e 3,84 secondi. Conviene quando bastano due risposte indipendenti. Sulle quattro esecuzioni Codex ha registrato 26.447 token e Claude Code 411. I conteggi dipendono anche dal contesto delle CLI e dai diversi sistemi di tokenizzazione. Una singola prova sintetica non permette di confrontare l’efficienza dei modelli, stimare il prezzo o prevedere il tempo medio. [Come ripetere la prova](local/README.md#misurare-lo-scambio). [Dati della prova](benchmarks/exchange-v1.json).

## Riservatezza

Entrambi i fornitori possono elaborare le note. Usa solo testo condivisibile. Escludi chat, allegati, dati personali, informazioni riservate e credenziali. Il kit non invia copie a GitHub. La beta 0.4 usa un protocollo separato per i pareri. Il consumo effettivo e l’esecuzione dipendono dalle app. [Protocollo](PROTOCOL.md) · [Sicurezza](SECURITY.md) · [English](README.md)

## Contesto e verifiche della 0.4

Le 60 parole riguardano il singolo aggiornamento. Conserva decisione, motivo, vincolo e riferimento alla revisione sostituita. Se mancano elementi essenziali, fornisci nella conversazione una scheda approvata con obiettivo, fatti e fonti, vincoli, decisioni motivate e dubbi aperti. In genere bastano 250–400 parole. Caricala solo quando serve e lascia fuori dati riservati e pareri precedenti.

Per il marketing usa un solo autore e un formato alla volta. Il convertitore locale descritto nella [guida tecnica](local/README.md#manual-brief) prepara un brief senza inviarlo. Il secondo parere richiede una richiesta esplicita. Per provare un nuovo modello usa solo l’esempio fittizio, in una sessione nuova e senza connettori. Registra eventuali vincoli persi o fatti inventati. Non dare accesso alla cartella di progetto.

Prima del rilascio controlla i permessi di ogni app e attività pianificata. Verifica lettura e correzione di una nota fittizia in entrambe le direzioni su un progetto di prova. Il test locale simula gli assistenti. Le autorizzazioni Drive e il comportamento delle app reali richiedono un controllo separato.

### Misurazione facoltativa

Dalla radice del progetto usa `node benchmarks/pilot.mjs --live claude` oppure `node benchmarks/pilot.mjs --live codex`. Ogni comando invia nove richieste fittizie e può consumare quota. Il rapporto include tempi, token e qualità. Non comprende le chiamate Drive. Senza conteggi completi non viene calcolato il risparmio.
