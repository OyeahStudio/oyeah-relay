#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/.local/bin:$PATH"
echo "Relay 0.3 · Prova locale"
echo "Due richieste reali a Codex e Claude Code. Possono consumare quota."
echo "Test senza dati di progetto. Risultati in una nuova cartella nella Home."
auth_result=0
node --input-type=module -e 'import {checkClaude} from "./relay.mjs";try{checkClaude()}catch(e){if(e.message.includes("non connesso")){console.log("Claude Code non connesso.");process.exit(1)}console.log(e.message);process.exit(2)}' || auth_result=$?
if [[ $auth_result != 0 && $auth_result != 1 ]]; then exit "$auth_result"; fi
if [[ $auth_result == 1 ]]; then
  echo "Si aprirà il browser per autorizzare Claude Code con il tuo abbonamento."
  echo "Dopo l’accesso torna qui. La prova partirà automaticamente."
fi
while true; do
  read -r "choice?Premi Invio o scrivi login per continuare. Scrivi stop per uscire. " || exit 0
  case "${choice:l}" in
    ""|login) break ;;
    stop) exit 0 ;;
    *) echo "Comando non riconosciuto. Riprova." ;;
  esac
done
if [[ $auth_result == 1 ]]; then
  claude_bin="$HOME/.local/bin/claude"
  [[ -x "$claude_bin" ]] || claude_bin=claude
  "$claude_bin" auth login --claudeai || { echo "Accesso a Claude Code non completato. Prova interrotta."; exit 1; }
fi
node smoke.mjs
