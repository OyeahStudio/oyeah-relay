# Oyeah Relay · Guida italiana

Relay chiede a ChatGPT e Claude due valutazioni dello stesso problema. Il primo assistente salva la propria proposta e un quesito neutro separati. Il secondo legge il quesito e aggiunge un parere. Il primo confronta le risposte e segnala i punti ancora da verificare. La decisione resta tua.

## Prima di cominciare

Servono skill personalizzate, attività pianificate e un collegamento a Google Drive che possa leggere e creare file anche durante le esecuzioni in background su entrambi gli account. I piani e i limiti di utilizzo possono variare. Anche un controllo senza nuove richieste può consumare quota.

1. Crea una cartella vuota e privata di tua proprietà in Google Drive. Usa lo stesso account Drive in entrambe le app. Non usare dati reali durante la prova.
2. [Scarica il pacchetto](https://github.com/OyeahStudio/oyeah-relay/archive/refs/heads/main.zip), estrailo e apri **setup.html** nel browser. Incolla l’indirizzo della cartella e premi **Generate files**. La pagina lavora in locale e non può verificare i permessi.
3. Scarica i tre file. Contengono l’identificativo della cartella. Tienili privati. Su ChatGPT vai in **Plugin → Skill → Aggiungi skill**. Su Claude vai in **Esplora → Aggiungi → Carica plugin**. Importa lo stesso **SKILL.md** in entrambe le app. Se usi l’editor, separa nome e descrizione dalle istruzioni sotto il secondo delimitatore.
4. Crea un’attività ogni ora in ciascuna app. Incolla **il contenuto** di ChatGPT-task.txt in ChatGPT e quello di Claude-task.txt in Claude. Controlla che l’attività abbia accesso a Drive e verifica il prossimo avvio. Evita di autorizzare modifiche automatiche a tutto Drive per far funzionare Relay.
5. Prova in una delle due chat.

> Usa Oyeah Relay per un test fittizio, senza effetti sul progetto. Un foglio largo 210 mm ha due margini da 12 mm. Quale soluzione entra nello spazio disponibile fra due colonne da 92 mm con 10 mm di spazio centrale e una colonna da 180 mm?

Controlla nella cartella la comparsa di first e brief, poi review, infine summary, tutti con lo stesso codice. Restano 186 mm, quindi la doppia colonna da 194 mm non entra. Ripeti in senso inverso con un quesito diverso. Il ciclo può richiedere due intervalli orari più eventuali ritardi. Verifica gli esiti nelle attività pianificate. Le chat rimangono separate.

## Consulto automatico facoltativo

Dopo la prova, solo nelle istruzioni del progetto pertinente in ciascuna app, puoi aggiungere questa frase.

> Usa Oyeah Relay quando una decisione progettuale importante o un dubbio sostanziale giustifica un secondo parere. Condividi solo un breve quesito privo di informazioni riservate. Escludi attività ordinarie, private o senza salvataggio.

L’attivazione dipende dall’assistente. La separazione dei pareri è affidata alle istruzioni. Entrambi possono accedere alla cartella. Evita dati personali, materiali riservati e credenziali.

Se manca un passaggio, controlla il registro dell’attività del destinatario, le autorizzazioni e l’account collegato. Se la scrittura automatica è bloccata puoi eseguire le istruzioni nella chat. Per interrompere il servizio, sospendi entrambe le attività, disattiva le skill e rimuovi l’eventuale istruzione di progetto. I documenti restano su Drive. Nessuna copia viene inviata a GitHub dal kit.
