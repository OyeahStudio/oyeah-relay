#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/.local/bin:$PATH"
echo "Relay · Misura consumi e qualità"
echo "Quattro richieste per lo scambio di codici casuali e due a Codex per confrontare la qualità."
echo "Dati fittizi, uso delle quote dei due account. Nessuna modifica alle impostazioni globali."
read -r "choice?Premi Invio per partire o scrivi stop per uscire. "
[[ -z "$choice" ]] || exit 0
node benchmark.mjs
node quality.mjs
