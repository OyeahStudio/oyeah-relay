# Oyeah Relay

**I got ChatGPT and Claude to give each other a second opinion. Automatically.**

I run [Oyeah](https://oyeah.it/#relay), a creative studio in Milan. I got tired of copying answers back and forth between ChatGPT and Claude. I also wanted to know what each would recommend before seeing the other's answer.

So I built Relay. Start a design review in either assistant. It saves its own assessment separately from a neutral brief in Google Drive. On its next scheduled check, the other assistant reads just the brief and writes an independent review. The first assistant then compares both opinions on its next check and tells you where they disagree. You make the final call.

**No API keys. No server to run. Open source.**

[See the example](https://oyeah.it/#relay) · [Guida in italiano](GUIDA.md) · [Protocol](PROTOCOL.md) · [Privacy and reporting](SECURITY.md)

## A sample exchange

> A folded leaflet has to fit a 297 mm sheet. Which layout leaves room for a map?

| Record | What it contains |
| --- | --- |
| First assessment | Claude favours three panels to fit six sections on two sides. |
| Brief | Compare 100 + 100 + 97 mm with four equal panels. Allow 7 mm on each edge. Can every panel hold 60 mm of text? |
| Independent review | ChatGPT finds both layouts work. The narrowest usable width is 83 mm vs 60.25 mm. The four-panel version has only 0.25 mm to spare. |
| Summary | Try three panels first. Print at actual size, fold, and check map labels and reading order. |

Illustrative, fictional example. Only the brief should be read by the second reviewer. Both assistants can access the folder, so this separation is procedural, not a technical access barrier.

## What you need

- ChatGPT and Claude accounts with custom skills, scheduled tasks and Google Drive **read and create** access during background runs. Check each account first. Some plans, workspaces and regions restrict these features.
- One new, private Google Drive folder owned by the account connected to both assistants. Use a separate test folder, outside shared drives. Start with one project.
- A browser. No terminal, API key, GitHub account or server is needed to configure Relay. Provider limits, subscriptions, permissions and usage charges still apply.

## Set up

1. [Download the source ZIP](https://github.com/OyeahStudio/oyeah-relay/archive/refs/heads/main.zip), extract it and open **setup.html** locally in a browser. The GitHub file preview will not run it.
2. Paste the private folder URL from the address bar. Select **Generate files**. Review the text and download **SKILL.md**, **ChatGPT-task.txt** and **Claude-task.txt**. Keep all three out of public repositories. The page processes the input locally and cannot inspect Drive permissions.
3. In ChatGPT, open **Plugins → Skills → Add skill** and upload SKILL.md. If using the editor, enter the name and description from the top of the file, then the instructions below the second separator. In Claude, open **Explore → Add → Upload plugin** and choose the same SKILL.md. Check that *oyeah-relay* appears in both installed lists. Labels can vary by version.
4. Connect Google Drive in each app. Keep the narrowest permissions that work. Verify the account and folder with a harmless test. Do not grant account-wide unattended write access solely for Relay.
5. In each assistant's scheduled tasks, create **one** recurring task named Oyeah Relay. Paste the full text of the corresponding task file into its instructions. Choose hourly, or a slower interval to reduce usage. If you have a choice, select a cloud run with Drive only. Save and check the next run. Background tasks may consume quota even with an empty folder.
6. In a dedicated project in each app, start explicitly with **Use Oyeah Relay**. For optional automatic requests, add the following sentence to that project's instructions only after testing.

> Use Oyeah Relay automatically for significant design decisions or material uncertainty in this project. Send only a short, non-confidential brief. Skip routine questions, private work and anything I ask you not to save.

Skill invocation is model-dependent. Installing the skill alone does not create schedules, send existing chats or sync project history. The generated kit has no GitHub backup and does not require the studio's private infrastructure.

## Check the whole loop

Start in Claude with this request, then repeat in ChatGPT with a different example.

> Use Oyeah Relay for a fictional test. Compare an A4 poster with two 92 mm columns and a 10 mm gutter against a single 180 mm column. The sheet is 210 mm wide with 12 mm margins on each side. Which fits? Mark this as a test with no project effect.

Expect **first** and **brief** with one case ID. The next check in the other app should add **review**. The following check in the original app should add **summary**. Check the links and arithmetic yourself. The available width is 186 mm. Two columns plus gutter require 194 mm.

An hourly schedule can take about two hours plus processing and delays. To test sooner, run the receiving task once, then the original task. A manual run checks the instructions but does not prove a future unattended run will work.

## If something stops

| Last record | Check |
| --- | --- |
| None | Confirm the skill is enabled, you asked for Relay, and both accounts can verify the folder owner and privacy. |
| First only | The brief did not arrive. Check Drive and the original chat before retrying. Never fabricate a missing record. |
| Brief | Check the other assistant's task history, connector access, account, file type and approvals. |
| Review | Check the initiating assistant's next run and the brief ID in the review. The result may be in the task output rather than the original chat. |
| Duplicate, wrong folder or unexpected action | Pause both tasks. Inspect IDs and permissions. Restart only with a fresh private folder after resolving the issue. |

If unattended writing is unavailable, run the receiver instructions in each app manually. Do not assume a missing review means agreement. To cancel one pending case ask its author to cancel the Relay case by ID. To stop completely, pause both tasks, disable the skill in both apps and remove the optional project instruction. Existing Drive files remain under your control.

## Status

Experimental v0.1. The underlying workflow was piloted in both directions. This distribution uses a separate file prefix and a single configurable folder. It needs a fresh test on each account. It cannot guarantee delivery, confidentiality between reviewers, exactly-once writes, or correct conclusions.

For contributors with Node.js 20+, run `node tests/check.mjs` to check the generator without accessing Drive. These checks do not test provider integrations. See [Contributing](CONTRIBUTING.md).

Developed by [Oyeah](https://oyeah.it/#relay) in Milan. Independent project, unaffiliated with OpenAI, Anthropic or Google. [MIT license](LICENSE).
