#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/.local/bin:$PATH"
echo "Relay · Test di scambio e consumo"
echo "Fino a quattro richieste. I due modelli si scambiano solo codici casuali di prova."
echo "Usa quota dei due account. Il report rimane sul Mac."
read -r "choice?Premi Invio per partire o scrivi stop per uscire. "
[[ -z "$choice" ]] || exit 0
node benchmark.mjs
