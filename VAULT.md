# Project Vault · Relay 0.4 preview

## Prova in italiano

Apri [vault.html](vault.html) nel browser dalla cartella scaricata. L’esempio contiene cinque note fittizie. Per preparare una prova colore, seleziona **format**, **print** e **cover**. Vedrai il formato confermato, il lavoro in sospeso e il nome della copertina approvata. Il pulsante di download crea un file di testo locale. Svuota rimuove la selezione dalla pagina.

Per provare Drive usa una cartella privata di test vuota e [setup.html](setup.html). Seleziona le cinque sezioni e genera i file. Installa le regole solo nel progetto di prova su entrambi gli assistenti. Le attività di ricezione restano identiche alla 0.3. Per verificare l’intero percorso, chiedi al primo assistente di registrare una decisione fittizia sul formato, poi chiedi all’altro di ritrovarla e citare il file Drive. Verifica che il secondo assistente legga la revisione corretta dopo una modifica. Non disattivare la configurazione precedente finché il test non riesce.

Il visualizzatore apre la cartella locale sincronizzata o una copia completa delle note 0.4 di un solo progetto. Non può certificare che la copia sia aggiornata, completa o privata. La cartella non viene inviata online. I nomi degli argomenti sono visibili prima di aprirne il contenuto. Le note legacy e i pareri restano fuori dall’anteprima. Una selezione manuale per un terzo assistente richiede la tua verifica e la tua scelta di condividerla. Non collega il terzo assistente a Drive.

## English quick start

Open vault.html locally and select up to three subjects. The demo is fictional. To try the Drive workflow, open setup.html and enable the five sections for a new private test folder. Install the generated instructions for that test project only. Confirm a fictional decision with one assistant, then ask the other for the exact Drive record and check it again after a correction. The page itself uses no model calls. Drive connector reads and model use in the assistants may consume quota. The CLI has no automatic access to these notes.

## Data model

Use one private, user-owned project folder and the ordinary Sync envelope in [PROTOCOL.md](PROTOCOL.md). These are five logical sections. No global user profile or central index is created.

| Section | Key example | Content |
| --- | --- | --- |
| Identity | style | Approved work preference in this project |
| Memory | format | Confirmed decision and scope |
| Projects | print | Current status and next action |
| Skills | layout | Capability label and approved version only |
| Artifacts | cover | Approved filename and revision only |

A topic is section-key-parent. Reserve those five section prefixes for the new format. The key is stable, lowercase alphanumeric, 1–32 characters. Use root for the first note and the previous 12-digit note ID in lowercase for a successor. Example fictional filename and complete two-line file below.

    sync-20260101T100000Z-Claude-memory-format-root-AAAABBBB0001.md

    20260101T100000Z Claude memory-format-root AAAABBBB0001
    ACTIVE The confirmed print format is A5.

A replacement has topic memory-format-aaaabbbb0001 and a fresh ID. Each revision is self-contained. To withdraw a fact on explicit request, append a new revision with RETIRED alone on line two. Withdrawal does not erase older records or exported copies. Use the actual Drive ID for citations. The short note ID only links versions and cannot establish authorship.

Reject competing roots or successors, missing links, duplicate IDs, malformed data and cycles. Never silently pick the newest timestamp. On conflict, ask the owner to resolve it and use a new unambiguous key for a confirmed resolution. If a folder is incomplete, a missing successor may go undetected. A local preview is never proof of current approval.

Read at most three relevant note bodies per ordinary Sync turn across old and new formats combined, and write at most one confirmed update. Older topics remain historical data. Do not mix private custom naming conventions into the public format. Keep review records, scripts, attachment contents, credentials and sensitive data out of the viewer. For independent opinions use a neutral brief with neither prior answers nor this export.

## Activation and limits

Keep both pages together. The setup option is off by default. Existing Sync users can leave it off. Use matching Vault rules on both sides before enabling it in an existing folder. Older readers cannot reliably resolve withdrawals or branches. Do not revert to an older reader on a populated Vault folder without isolating the records first. The downloaded relay-context.txt is plain text. Review it locally and keep it outside repositories and shared folders. No automatic third-party integration, installation, scheduled job, live permission check or read receipt is included.
