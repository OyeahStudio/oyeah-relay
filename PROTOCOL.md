# Relay 0.6.0 · Cloud and Live

One private folder per configuration. Each document is a new UTF-8 Markdown file, at most 8 KiB. No database or process runs inside the folder. Both assistants see the same files through their own Drive connections.

## Sync during project work

Use a separate namespace, `sync-YYYYMMDDTHHMMSSZ-AUTHOR-TOPIC-ID.md`. Example for a fictional project

    sync-20260101T100000Z-Claude-paper-012345ABCDEF.md

    20260101T100000Z Claude paper 012345ABCDEF
    Confirmed paper size is A4.

One immutable note per changed turn at most, 60 words total. Only confirmed, shareable changes qualify. Check for an existing note before appending. Corrections cite the superseded note ID. Never echo incoming notes or include review content. A sync note cannot authorize a case.

Use Drive modification time with known file IDs at the boundary, scoped to this folder and session. Start with metadata. Without a checkpoint, use the latest relevant note per topic. Read at most three relevant notes per turn. Leave unread changes pending. Conflicting updates require human resolution. No per-run logs, acknowledgments or idle sync checks.

## Review records

Only an explicit request for this question authorizes a new case. Scheduled or manual receivers never start cases. Ignore sync notes during review, including when forming an independent opinion.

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
| brief | initiator | Record a dated answer and case ID in the original chat only. Publish just the neutral question and criteria. |
| review | other assistant | Verify one brief and no first, review, summary or cancellation. Cite the brief ID. Stop on previous answers in context. |
| summary | initiator | Original chat only. Verify review author, chronology and brief ID. Compare against the recorded assessment. Cite brief and review IDs. |
| cancel | initiator on request or confirmed chat loss | Open case. Stop processing, preserve records. |

Use relay06-CASE-AUTHOR-STAGE.md for Live. Keep relay04 for separate Advanced receivers only. Never mix the two or migrate open cases. Cloud 0.5 Sync remains unchanged. Live overrides only the external service and review file restrictions for the authorized case as specified in [Live](LIVE.md).

## Live delivery

1. Bind one private Drive folder to two distinct open PRs in the user's private repository. Verify repository ownership, access, PR and actual comment author against the private settings. A PR author filter does not authenticate a commenter.
2. Check for collisions before using a random 12-digit uppercase hexadecimal ID. Verify the brief before signaling once. Send only `CHATGPT ID` or `CLAUDE ID` to that recipient's PR. No links, project labels or acknowledgments.
3. For a new comment only, split on LF or CRLF. Match the entire first line against `^(CHATGPT|CLAUDE) ([0-9A-F]{12})$` without trimming. Require the receiver's name and PR. Ignore subsequent lines including signatures. Reject edits and unrelated events before reading Drive.
4. Check only the signaled case. Require a unique verified brief by the opposite role preceding the signal, at most seven days old. Recheck before writing. A duplicate event after review does nothing. Concurrent writes can still race. Stop on duplicate files, inconsistent stages, unknown identities or uncertain uploads. Never select a winner automatically. The receiver writes one review on Drive only.
5. The initiating turn may recheck for up to 180 seconds from the signal. Stop on success, cancellation, error or timeout. If unable to wait, report pending immediately. No scheduled checks. “Check the review” performs one later read in the original chat without a new signal. An open case with a confirmed lost chat requires cancellation by the initiator. Never reconstruct the first answer.

## Protocollo italiano

Cloud 0.5 conserva le note Sync durante il lavoro, al massimo una nota di 60 parole per turno con novità confermate. Verifica prima i metadati e leggi fino a tre note pertinenti. Le note non autorizzano pareri. Mantieni separati relay04 per la modalità avanzata e relay06 per [Live](LIVE-IT.md). Nessuna migrazione.

Solo una richiesta esplicita sul singolo quesito apre un caso. Associa la cartella privata a due PR aperte distinte nel repository privato dell’utente. Verifica proprietà, accessi, PR e autore effettivo del commento. L’iniziatore conserva la prima risposta datata solo nella chat originale, verifica su Drive la domanda neutra e invia una volta il destinatario con lo stesso ID casuale libero di 12 cifre esadecimali maiuscole.

Il ricevente accetta solo un nuovo commento sulla propria PR. Verifica la prima riga esatta con l’espressione sopra, senza eliminare spazi. Ignora firma, righe successive e modifiche. Leggi solo la domanda del caso indicato, unica, dell’altro ruolo, precedente all’avviso e di massimo sette giorni. Ricontrolla prima di scrivere un solo parere su Drive citando l’ID del file. Nessun commento di risposta. Fermati con duplicati, annullamenti, dati incerti o stati incoerenti. Scritture simultanee possono produrre duplicati.

L’iniziatore attende al massimo 180 secondi dall’avviso. Se non può attendere o il tempo scade, segnala il caso in sospeso. «Controlla il parere» esegue una sola verifica nella chat originale. Nessun nuovo avviso o controllo periodico. Verifica autore, tempi e riferimenti prima della sintesi con entrambi gli ID dei file. Se la chat è persa, l’iniziatore annulla il caso aperto senza ricostruire la prima valutazione.
