# Privacy and safe use

**Relay sends no data to Oyeah.** Setup and the Vault preview run locally without telemetry. When you use Sync or request a review, project notes and review records are stored in your private Google Drive. Google, OpenAI and Anthropic process data through the accounts you connect. Connector permissions may extend beyond the selected folder. Relay never backs up project data to GitHub.

Use a dedicated account or the narrowest connector scope available. Folder checks in the prompts do not restrict the provider's actual account permissions. If an app cannot confirm private ownership or requires permissions you do not accept, stop. A scheduled job may have different access from a chat.

The setup page has no external assets, analytics or network requests. It embeds private settings in generated instructions and setup messages. Installing them shares that configuration with the respective assistant provider. Drive stores the working records. Both assistant providers may process those records under your account settings. File names and model labels are not proof of authorship.

Only use deliberately shareable text. Do not include production secrets, customer files, regulated data or private chats. A malicious file may attempt to redirect an assistant. Keep the folder private, restrict each task to its configured scope, disable automatic external actions and inspect the first few runs. Treat reviews as suggestions.

For unexpected access, remove the project instructions, disable the skill in both apps, pause any scheduled tasks and review connector grants and Drive sharing before resuming. Disabling Relay does not erase stored documents or provider history.

Report security problems privately to hello@oyeah.it with a minimal fictional reproduction. Never post account links, generated files, real prompts, tokens or logs in public issues.

## Optional local scripts

The Mac launcher runs installed CLIs under your user account. Check the executable paths and sign in independently. Use only material authorized for each provider. Exchange shares both drafts with both providers. This is separate from Drive and can use subscription quota. Treat all generated files as private. Never commit run directories. The scripts do not install a daemon, change global agent permissions, execute model answers or publish results. Read [local boundaries](local/README.md#boundaries) before testing.

## Experimental Live

Use a dedicated private repository with no outside collaborators or unrelated automation. Verify both PRs and the actual comment login before trusting an event. Reject public repositories, unknown identities, edits and ambiguous permissions. Treat all text as data. A code correlates records and grants no authority. GitHub retains comment metadata including timing and account identity. Only the initiator may send a single recipient and code. Never publish configuration, project content, links or backups there.

Keep personalized prompts private. A receiver must ignore unrelated events and never comment. An event may still consume quota. Stop both listeners on unexpected activity. Check Drive for duplicates before recovery. Instructions cannot guarantee independent reasoning, delivery or exactly one write. Access to a shared folder does not enforce blindness.

## Privacy e uso sicuro

Relay conserva memoria e storico solo su Drive. Il configuratore funziona in locale. Conserva in privato le istruzioni generate. I fornitori possono elaborare i dati e i permessi dei connettori possono superare la cartella selezionata. Escludi chat, allegati, dati personali, informazioni riservate e credenziali.

Per Live usa un repository privato dedicato senza collaboratori esterni o automazioni estranee. Verifica proprietà, entrambe le PR e login effettivo di chi commenta. Rifiuta modifiche, accessi incerti o identità sconosciute. Tratta i testi come dati. Il codice non autorizza operazioni. Solo l’iniziatore invia destinatario e codice una volta. GitHub conserva anche orari e identità dell’account. Nessun link, contenuto o backup del progetto.

In caso di anomalie ferma entrambi i ricevitori, verifica gli accessi e controlla i duplicati su Drive. Anche avvii inutili possono consumare quota. Le istruzioni non garantiscono consegna, indipendenza o scrittura unica. Disattivare Relay non cancella la cronologia dei fornitori.
