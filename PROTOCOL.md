# Relay 0.6.0 · Cloud and Live

One private folder per configuration. Each document is a new UTF-8 Markdown file, at most 8 KiB. No database or process runs inside the folder. Both assistants see the same files through their own Drive connections.

## Sync during project work

Use a separate namespace, `sync-YYYYMMDDTHHMMSSZ-AUTHOR-TOPIC-ID.md`. Example for a fictional project

    sync-20260101T100000Z-Claude-paper-012345ABCDEF.md

    20260101T100000Z Claude paper 012345ABCDEF
    Confirmed paper size is A4.

One immutable note per changed turn at most, 60 words total. Only confirmed, shareable changes qualify. Check for an existing note before appending. Corrections cite the superseded note ID. Never echo incoming notes or include review content. A sync note cannot authorize a case.

Use Drive modification time with known file IDs at the boundary, scoped to this folder and session. Start with metadata. Without a checkpoint, use the latest relevant note per topic. Read at most three relevant notes per turn. Leave unread changes pending. Conflicting updates require human resolution. No per-run logs, acknowledgments or idle sync checks.

## Live records

Only an explicit user request for one opinion or one experimental assignment authorizes a new case. No case can start another. Scheduled or manual receivers never start cases. Ignore sync notes during review, including when forming an independent opinion.

Example filename: `relay06-012345ABCDEF-Claude-brief.md`

    Case: 012345ABCDEF
    Author: Claude
    Stage: brief
    UTC: 2026-01-01T10:00:00Z

    TEST. Which layout fits an available width of 186 mm?
    A uses 194 mm. B uses 180 mm. Compare fit and remaining space.

The case key is twelve uppercase hexadecimal digits. It correlates records and does not authenticate a writer. Use Drive metadata to check the parent, owner and sharing status. Use the actual file ID, not a filename, when citing a source.

| Stage | Writer | Preconditions |
| --- | --- | --- |
| brief | initiator | Record a dated answer and case ID in the original chat only. Save only the neutral question and criteria on Drive. |
| review | other assistant | Verify one brief and no first, review, summary or cancellation. Cite the brief ID. Stop on previous answers in context. |
| summary | initiator | Original chat only. Verify review author, chronology and brief ID. Compare against the recorded assessment. Cite brief and review IDs. |
| cancel | initiator on request or confirmed opinion chat loss | Open case. Stop processing, preserve records. |

Use relay06-CASE-AUTHOR-STAGE.md for Live. Keep relay04 for separate Advanced receivers only. Never mix the two or migrate open cases. Cloud 0.5 Sync remains unchanged. Live permits only the case records, routing and user-approved work defined in [Live](LIVE.md).

## Experimental assignments

Use a separate case from any opinion. The initiator writes `task` with the user request, goal, permitted write locations and verification steps. Stop if anything is missing or unclear. No correction can expand this scope. Follow [user-only limits](SECURITY.md) throughout. A push needs the user’s explicit request, a named work branch and a verified destination. If public, the task must declare this and the user must approve public visibility.

| Latest verified stage | Next writer | Action |
| --- | --- | --- |
| task | peer | Perform scoped work and tests. Write result-1 with changes, evidence and blockers. |
| result-1 or result-2 | initiator or its listener | Independently test the actual work. Write closed on success or a user-only blocker. For fixable failures write check-1 or check-2 respectively with precise corrections. |
| check-1 or check-2 | peer | Correct and retest within the original task. Write result-2 or result-3 respectively, including evidence and blockers. |
| result-3 | initiator or its listener | Independently verify and write closed even if issues remain. |
| closed, cancel or summary | neither | Stop. No further work, files or signals. |

In `closed`, list verified outcomes and unresolved issues. Report to the user in the initiating app. No original chat is needed to verify assignments. Never claim that a blocked operation succeeded.

## Live delivery

1. Bind one private Drive folder to two distinct open PRs in the user's private repository. Verify repository ownership, access, PR and actual comment author against the private settings. A PR author filter does not authenticate a commenter.
2. Check for collisions before using a random 12-digit uppercase hexadecimal ID. Send one initial signal per verified brief, task, result or check. No signal for review, summary, closed or cancel. Before every send reread the recipient’s PR number in private settings and verify that PR is open in the correct private repository. Send only `CHATGPT ID` or `CLAUDE ID` to that recipient's PR. No links, project labels or acknowledgments.
3. For a new comment only, split on LF or CRLF. Match the entire first line against `^(CHATGPT|CLAUDE) ([0-9A-F]{12})$` without trimming. Require the receiver's name and PR. Ignore subsequent lines including signatures. Reject edits and unrelated events before reading Drive.
4. Event time: verify Drive createdTime = modifiedTime for every stage, strictly increasing Drive times and UTC headers. Require latest Drive creation strictly before GitHub created_at. Use service times, never the model clock, for precedence and age. Wait until the next UTC second before posting to avoid a same second tie. Generate UTC just before upload. Allow absolute header drift up to 10 seconds, noting skew privately. Reject changes, larger drift, missing times or ties. Never edit or backdate. For a blocked authenticated event report CASE, reason and safe next step only in the private task result, no case writes or signals on invalid evidence. For invalid timing restart with a fresh ID only on a new explicit request. Ignore unrelated noise silently. Isolation: one pair per folder, one active worker per folder, CASE and stage. Recheck all stages before each side effect and after upload. If concurrent work cannot be excluded stop. Never mix projects, cache or corrections. After a long pause verify listeners and inspect only the requested pending case, never replay the queue. Check only the signaled case. Require one file per stage with matching headers, valid roles and strict UTC order. The latest stage must be from the other role, precede the event, be at most seven days old and require your response. Recheck before work and each write. Skip stale events and work in progress or already completed. Never repeat uncertain signals. Concurrent writes can still race. Stop on duplicate files, inconsistent stages, unknown identities or uncertain uploads. Never select a winner automatically. For opinions the peer needs just one brief and writes only a review on Drive.
5. For either case type, after at least 180 seconds from a confirmed post the sender may repeat it once. Reread the routing settings, GitHub comments and Drive first. Count only posts for this stage by the sender on the recipient PR since the stage file was created. Require exactly one confirmed matching post, no wrong destination, no known work in progress and an unchanged open case with no successor. Stop on uncertainty. Repeat the same line on the same PR without rewriting files. After another 180 seconds of silence report the delay to the user. Never send a third time or schedule a retry.
6. For opinions only, the initiating turn may recheck for up to 180 seconds per attempt. Stop on success, cancellation, error or timeout. If unable to wait, report pending immediately. No scheduled checks. “Check the review” performs one later read in the original chat without a new signal. An open case with a confirmed lost chat requires cancellation by the initiator. Never reconstruct the first answer.

## Protocollo italiano

Cloud 0.5 conserva le note Sync durante il lavoro, al massimo una nota di 60 parole per turno con novità confermate. Verifica prima i metadati e leggi fino a tre note pertinenti. Le note non autorizzano pareri. Mantieni separati relay04 per la modalità avanzata e relay06 per [Live](LIVE-IT.md). Nessuna migrazione.

Solo una richiesta esplicita dell’utente per un parere o un incarico apre un caso. Nessun caso ne apre altri. Associa la cartella privata a due PR aperte distinte nel repository privato dell’utente. Verifica proprietà, accessi, PR e autore effettivo del commento. Per i pareri l’iniziatore conserva la prima risposta datata solo nella chat originale, verifica su Drive la domanda neutra e invia il destinatario con lo stesso ID casuale libero di 12 cifre esadecimali maiuscole.

Verifica per ogni fase createdTime = modifiedTime di Drive, ordine strettamente crescente delle creazioni e delle intestazioni UTC e ultima creazione anteriore a created_at di GitHub. Attendi il secondo UTC successivo prima di inviare. Per precedenza ed età usa i tempi dei servizi. Annota in privato scarti assoluti dell’intestazione fino a 10 secondi. Con scarti superiori, modifiche, parità o tempi incerti, fermati. Segnala privatamente all’utente il blocco di un evento autenticato con motivo e passo successivo. Non scrivere nel caso invalido. Mai retrodatare. Un nuovo caso richiede una nuova richiesta esplicita.

Il ricevente accetta solo un nuovo commento sulla propria PR. Verifica la prima riga esatta con l’espressione sopra, senza eliminare spazi. Ignora firma, righe successive e modifiche. Per i pareri leggi solo la domanda del caso indicato, unica, dell’altro ruolo, precedente all’avviso e di massimo sette giorni. Ricontrolla prima di scrivere un solo parere su Drive citando l’ID del file. Nessun commento di risposta. Fermati con duplicati, annullamenti, dati incerti o stati incoerenti. Scritture simultanee possono produrre duplicati.

Per entrambi i tipi di caso, prima di ogni invio rileggi il numero della PR del destinatario nelle impostazioni private e verificane repository e apertura. Dopo almeno 180 secondi chi ha inviato può ripetere una volta la stessa riga sulla stessa PR. Ricontrolla impostazioni, GitHub e Drive. Conta i commenti del mittente per quella fase dalla creazione del file. Serve un solo invio confermato sulla PR corretta, nessun invio errato, nessun lavoro già in corso noto e lo stesso caso aperto senza fase successiva. In caso di dubbio fermati. Non riscrivere file. Dopo altri 180 secondi di silenzio avvisa l’utente. Nessun terzo invio o ritentativo programmato.

Per i pareri l’iniziatore attende al massimo 180 secondi per tentativo. Se non può attendere o il tempo scade, segnala il caso in sospeso. «Controlla il parere» esegue una sola verifica nella chat originale. Nessun nuovo avviso o controllo periodico. Verifica autore, tempi e riferimenti prima della sintesi con entrambi gli ID dei file. Se la chat è persa, l’iniziatore annulla il caso aperto senza ricostruire la prima valutazione.

### Incarichi sperimentali

Usa un caso distinto. In `task` chi inizia indica richiesta dell’utente, obiettivo, dove scrivere e come verificare. Se mancano dati o ci sono dubbi fermati. Rispetta sempre i [limiti riservati all’utente](SECURITY.md). Un push richiede la richiesta esplicita dell’utente, un ramo di lavoro indicato e la verifica della destinazione. Se il repository è pubblico, il task deve dichiararlo e l’utente deve autorizzare la visibilità pubblica.

- L’altro assistente lavora solo nell’ambito autorizzato, verifica e scrive modifiche, prove e problemi in `result-1`.
- Chi ha iniziato o il suo ascoltatore verifica ogni risultato con prove proprie. Basta il caso su Drive. Se va bene o serve una decisione dell’utente scrive `closed`. Per difetti correggibili scrive `check-1` o `check-2` con indicazioni precise.
- L’altro corregge entro l’incarico originale, ripete le prove e scrive rispettivamente `result-2` o `result-3`. Dopo la terza verifica chi ha iniziato chiude comunque. Indica in `closed` cosa funziona e cosa resta aperto. Riferisce all’utente nell’app di partenza.

Un solo file per fase. Chi scrive invia l’avviso iniziale dopo aver verificato `task`, ogni risultato e ogni richiesta di correzione. Usa la PR dell’altro e lo stesso codice. Nessun avviso per `review`, `summary`, `closed` o `cancel`. Solo chi ha iniziato può annullare su richiesta. Prima di agire e di scrivere controlla intestazioni, ruoli e ordine UTC dell’intero caso. L’ultima fase deve essere dell’altro, precedente all’avviso, di massimo sette giorni e richiedere la tua risposta. Ignora eventi superati e lavori già avviati o conclusi. Non ripetere avvisi incerti. Fermati con lacune, duplicati o fasi terminali.

## Recipient check / Verifica del destinatario

Save the same recipient mapping in both projects and both listeners. Validate both open PRs by number in the configured private repository. Require exact titles from the table. Stop on disagreement. Never derive routing from comment history. Verify the posted comment URL, author and first line. A matching successor on Drive confirms a response.

Salva la stessa associazione nei due progetti e nei due ricevitori. Controlla entrambe le PR aperte per numero nel repository privato configurato. Richiedi i titoli esatti in tabella. Fermati se non coincidono. Non ricavare il destinatario dai commenti precedenti. Verifica URL, autore e prima riga del commento. La risposta è confermata solo dalla fase successiva verificata su Drive.

| Sender / Mittente | Recipient / Destinatario | Title / Titolo | Existing title / Titolo precedente |
| --- | --- | --- | --- |
| ChatGPT | CLAUDE | Relay CLAUDE | Campanello Claude |
| Claude | CHATGPT | Relay CHATGPT | Campanello ChatGPT |

## Assignment consent / Consenso agli incarichi

Enable assignments only after the user explicitly allows case-only processing in the receiving app for this project. The initiator still needs a direct request per case. The receiver can then analyze the verified case and write only the prescribed records and routing signals. Access or changes beyond it need separate, direct, case-specific approval in the executing app. Without approval, report the blocker in the verified result and perform no external operation. Reserved actions remain forbidden.

Prima di attivare gli incarichi chiedi il consenso esplicito nell’app ricevente per il singolo progetto. Ogni incarico parte comunque da una richiesta diretta. Il ricevente può analizzare solo il caso verificato e scrivere le fasi e gli avvisi previsti. Per qualsiasi accesso o modifica fuori dal caso serve un’autorizzazione diretta e specifica per quel caso nell’app che esegue. Se manca, segnala il blocco nel risultato verificato senza agire altrove. Le azioni riservate restano escluse.
