#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/.local/bin:$PATH"
echo "Relay 0.3 · Prova locale"
echo "Due richieste reali a Codex e Claude Code. Possono consumare quota."
echo "Test senza dati di progetto. Risultati in una nuova cartella nella Home."
read "choice?Premi Invio per partire o scrivi stop per uscire. "
[[ -z "$choice" ]] || exit 0
node smoke.mjs
