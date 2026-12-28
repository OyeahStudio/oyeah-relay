#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/.local/bin:$PATH"
echo "Relay 0.3 · Prova locale"
echo "Due richieste reali a Codex e Claude Code. Possono consumare quota."
echo "Test senza dati di progetto. Risultati in una nuova cartella nella Home."
read "choice?Premi Invio per partire o scrivi stop per uscire. "
[[ -z "$choice" ]] || exit 0
auth_result=0
node --input-type=module -e 'import {checkClaude} from "./relay.mjs";try{checkClaude()}catch(e){if(e.message.includes("non connesso")){console.log("Claude Code non connesso.");process.exit(1)}console.log(e.message);process.exit(2)}' || auth_result=$?
if [[ $auth_result == 2 ]]; then exit 2; fi
if [[ $auth_result == 1 ]]; then
  claude_bin="$HOME/.local/bin/claude"
  [[ -x "$claude_bin" ]] || claude_bin=claude
  read "login_choice?Per accedere con il tuo abbonamento Claude scrivi LOGIN, altrimenti premi Invio per uscire. "
  [[ "$login_choice" == LOGIN ]] || exit 0
  "$claude_bin" auth login --claudeai
fi
node smoke.mjs
