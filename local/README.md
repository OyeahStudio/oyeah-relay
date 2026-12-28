# Oyeah Relay 0.3 · local prototype

## Prova sul Mac

Apri Prova-Relay.command e premi Invio. Puoi anche scrivere login e premere Invio. Se Claude Code risulta disconnesso, completa l’accesso nel browser con il tuo abbonamento e torna al Terminale. Il controllo si ripete prima di avviare i modelli. Il test chiede a entrambi i programmi di sommare 12 e 23. La prova passa solo con due risposte pari a 35. I risultati restano in una nuova cartella relay-run- nella Home. Il test può consumare quota su entrambi gli account.

Servono Node.js 22 o successivo, Codex CLI e Claude Code già autenticati. Il prototipo cerca prima Codex incluso nell’app ChatGPT e Claude Code in ~/.local/bin, poi usa il PATH. Le versioni devono supportare tutte le opzioni indicate in relay.mjs. L'accesso dalle app desktop da solo non garantisce quello dai comandi.

Dopo il collaudo apri Avvia-Relay.command per scegliere la modalità e inserire i testi su una riga. Solo VIA conferma l’avvio. Lo scambio invia entrambe le bozze ai due fornitori.

## Misurare lo scambio

Apri Test-Scambio.command e premi Invio. Ogni modello riceve una stringa casuale diversa. Nel secondo turno deve restituire esattamente quella ricevuta dall’altro. Il test supera il controllo solo se tutte e quattro le risposte corrispondono. Il file benchmark.json contiene misure aggregate e l’esito. Controlla questo esito anche quando il report indica che le richieste sono complete.

## Measurement method

Run `node local/benchmark.mjs` for one exchange with random, non-sensitive strings. Up to four CLI invocations may use quota. No background polling. Compare firstMs with elapsedMs for the extra round within this one run. Both clocks start after the login check and output folder creation. They include worker setup and response file writes and exclude HTML rendering. Concurrent times overlap. Avoid inferring speedup versus serial work or a typical latency from one observation.

Codex JSONL turn usage already includes cached input. Claude JSON usage adds uncached input, cache writes and cache reads to obtain input. Total is input plus output. Never add cache hits or reasoning twice. Missing counters remain unavailable. Distinct tokenizers, CLI system context and cache state affect totals. Actual model requests may differ from the CLI invocation count. See [Codex events](https://github.com/openai/codex/blob/main/sdk/typescript/src/events.ts) and [Claude caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching).

To limit usage, prompts request at most 100 words, Codex uses low reasoning effort and Claude uses a short system prompt. The word target is advisory. Exchange stops before forwarding either draft if one exceeds 2,048 UTF-8 bytes. No automatic retries or summarization calls.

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
node --test tests/*.test.mjs
```

Offline tests simulate provider responses. The reported exchange ran on macOS with Node.js 26.15.0, Claude Code 2.1.87 and Codex CLI 0.180.0-alpha.5.1. Default model selections were not recorded. Timings and token counts vary by machine, account and version.

## Compact Codex profile experiment

For standalone text work, Relay asks Codex to skip its automatic skill catalog and use the short reviewer instructions in text-mode.md for this invocation. These two CLI settings leave the installed skills, user configuration, model selection, low reasoning effort, output target and read-only sandbox untouched. No CLI session is reused between providers or rounds. For tasks requiring tools, project files or specialist skills, use a normal project session.

On macOS open Confronta-Consumi.command. It runs the original four-call exchange with fresh random strings, then submits the same fictional Italian quality brief to the original and compact Codex profiles. The second test uses two additional Codex calls. Look for benchmark.json and quality.json in the newly created folders under your home directory. Keep these files private.

The quality check covers supplier choice, cost, surplus, lateness, page fit, an unsupported claim and a short explanation. Read the explanations as well as the scores. One trial cannot establish equal performance on other work. The original published exchange did not pin the model or cache state. Compare input and output totals, cache reads and noncached input separately. Timing changes include network and provider variability.
