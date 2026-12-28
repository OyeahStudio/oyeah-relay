# Oyeah Relay 0.3 · local prototype

## Prova sul Mac

Apri Prova-Relay.command e premi Invio. Puoi anche scrivere login e premere Invio. Se Claude Code risulta disconnesso, completa l’accesso nel browser con il tuo abbonamento e torna al Terminale. Il controllo si ripete prima di avviare i modelli. Il test chiede a entrambi i programmi di sommare 12 e 23. La prova passa solo con due risposte pari a 35. I risultati restano in una nuova cartella relay-run- nella Home. Il test può consumare quota su entrambi gli account.

Servono Node.js 22 o successivo, Codex CLI e Claude Code già autenticati. Il prototipo cerca prima Codex incluso nell’app ChatGPT e Claude Code in ~/.local/bin, poi usa il PATH. Le versioni devono supportare tutte le opzioni indicate in relay.mjs. L'accesso dalle app desktop da solo non garantisce quello dai comandi.

Dopo il collaudo apri Avvia-Relay.command per scegliere la modalità e inserire i testi su una riga. Solo VIA conferma l’avvio. Lo scambio invia entrambe le bozze ai due fornitori.

## Manual runs

From the repository root, use a private output directory outside any shared project. Each invocation starts new CLI sessions. These sessions do not read an existing desktop conversation. Use only fictional or deliberately shareable text.

```sh
echo '{"brief":"Which is wider, 18 mm or 20 mm?"}' | node local/relay.mjs opinion "$HOME"
echo '{"codex":"Draft a title for a fictional map.","claude":"Draft a legend for a fictional map."}' | node local/relay.mjs parallel "$HOME"
echo '{"codex":"Propose a name for a fictional map.","claude":"Propose a name for a fictional map."}' | node local/relay.mjs exchange "$HOME"
```

- **opinion** sends one neutral brief independently to both providers. Two calls. No peer draft is forwarded. This is a local comparison only. It does not open or close a Drive case.
- **parallel** sends different tasks concurrently. Two calls.
- **exchange** sends different tasks concurrently, then forwards both drafts to each provider for one revision. Up to four calls. Only use this mode if both drafts may be shared across providers.

Open report.html in the printed directory. Plain text answers and status.json are saved alongside it. Complete means every process returned nonempty text successfully. It does not validate accuracy. Exit code 1 means an invalid request or incomplete run. Partial drafts remain available. No automatic retries. Each process has a 120 second limit and 64 KiB output cap. Interrupt with Ctrl+C.

## Boundaries

Relay only writes fixed output files in a new directory. No listener, Drive watcher, arbitrary command field, remote login, or permission changes. The model text is never executed. The renderer escapes markup and blocks external resources. Local output is not encrypted. Remove the run folder when finished.

Workers have separate temporary working directories. CLI restrictions reduce available tools but do not constitute OS isolation. Workers receive a limited set of environment variables, including HOME and PATH. API keys from the shell are excluded. Workers may still use stored account settings and provider services. Do not run with unrelated secrets or untrusted CLI installations. Never pipe Drive notes into the program. The existing 0.2 workflow remains independent.

## Offline verification

```sh
node tests/check.mjs
node --test tests/local.test.mjs
```

Offline tests simulate provider responses. Before release, verify both real logins, separate projects, quota consumption, cancellation and all three modes on the intended Mac.
