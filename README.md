# Oyeah Relay 0.5 · Cloud

**Pick up a ChatGPT decision in Claude, or the other way around.** The two projects share short notes through your Drive. Try it from a phone without installing anything on a computer.

[Start on a phone](CLOUD.md) · [Download setup](https://github.com/OyeahStudio/oyeah-relay/archive/refs/heads/release/0.5.0.zip) · [Italiano](GUIDA.md)

Start with **Cloud**. Use the phone guide above or extract the ZIP, open `setup.html` in a browser and paste a private folder link. Copy the same instructions into both projects. The wizard generates both test messages. Choose **Advanced** for skills, Vault and Second Opinion.

**Relay sends no data to Oyeah.** Setup and the Vault preview run locally without telemetry. When you use Sync or request a review, project notes and review records are stored in your private Google Drive. Google, OpenAI and Anthropic process data through the accounts you connect. Connector permissions may extend beyond the selected folder. Any backups you configure follow your own settings.

## Advanced mode

**0.5.0** · [Try the five project sections offline](VAULT.md). Optional, with no change to existing Drive folders.

**Even AI needs a second opinion.**

ChatGPT and Claude share short project notes through Google Drive. Ask for a second opinion and the reviewer is instructed to open only the neutral brief. Shared Drive access cannot enforce blindness. The first assistant compares both assessments and flags what to check. You decide.

[Download ZIP](https://github.com/OyeahStudio/oyeah-relay/archive/refs/heads/release/0.5.0.zip) · [Set up](#set-up) · [First test](#first-test) · [Three business cases](#a-second-opinion-you-can-check) · [Guida in italiano](GUIDA.md)

## What you need

- ChatGPT and Claude accounts with custom skills, project instructions and Google Drive **read and create** access. Scheduled tasks and background access are optional for review follow-up. Check each account first. Some plans, workspaces and regions restrict these features.
- One new, private Google Drive folder owned by the account connected to both assistants. Use a separate test folder, outside shared drives. Start with one project.
- A browser. No terminal, API key, GitHub account or server is needed to configure Relay. Provider limits, subscriptions, permissions and usage charges still apply.

## Set up

Choose **Advanced**. **This project only** is the default. For several projects choose **Selected projects** and tick the rows to include, or **All projects listed here**. Give each row a unique neutral alias like studio-1 and a separate private folder. Select one project at a time in step two. Install and test each before moving on. Keep each SKILL.md in a separate directory. Future projects require explicit setup. To stop a project, remove its instructions, disable its skill and pause its tasks in both apps. The wizard cannot change existing installations.

Extract the ZIP and open **setup.html** locally in your browser. The GitHub preview cannot run the wizard.

1. **Connect.** Connect the same Google Drive account in both apps. Create a private, empty folder you own and paste its link into the wizard. Leave Project Vault enabled for a new project.
2. **Set up.** Download **SKILL.md** once and install it in both apps. Copy the instructions into two new projects, one in each app. Save and tick both boxes. Keep the file and instructions private.
3. **Test.** Send the first prompt to ChatGPT, then the second to Claude in a fresh project chat. Enter only the code Claude returns. Verify that both links point to the same Drive file. The wizard compares the code locally. It cannot verify permissions, accounts or background tasks.

If an app cannot scope different configurations, use only one project. Advanced settings include all four original files. See the example below for a separate review. Scheduled checks are optional and can use quota.

**Upgrading** Existing 0.4 projects can keep their settings. For a separate trial, use a fresh folder and new projects. Finish old cases with their original instructions. Use an empty, private test folder for 0.4 and update both apps and receivers together. Do not mix protocols or migrate historical chats.

### Reverse the test on a phone

In step 3 choose **Reverse and start a new test**. This changes both the topic and the code. Send message 1 to the named writer and wait for its verified link. On your phone open the matching project in the other app and send only message 2 in a fresh thread. Compare the code and both Drive file IDs. Repeat per project. Both apps need cloud Drive access. A successful manual check does not demonstrate background delivery or operation with a computer turned off.

## First test

After setup, paste this into your ChatGPT project.

```text
Use Relay to ask Claude for a second opinion. This test has no project effect.
We’re ordering 800 units at €29 each plus €800 freight.
We need 750 usable units. How many rejects can we accept and what do we pay upfront?
```

Run Claude-task.txt in a fresh Claude session. Once the review is verified, use ChatGPT-task.txt in the original ChatGPT chat.

**Example of agreement.** Both assistants get **50 rejects and €24,000 upfront**. The summary can simply confirm the result. Check it yourself with 800 − 750 and 800 × €29 + €800. A missing review means the comparison is still pending.

Expect three files in order, brief, review and summary. The dated first answer remains in the initiating chat until comparison. A manual test does not verify scheduling.

## How it works

| Mode | When it runs | What crosses between assistants |
| --- | --- | --- |
| **Sync** | Always enabled in the configured project, during work | Confirmed changes only. Up to one note of 60 words per turn. |
| **Second Opinion** | Only when you explicitly ask for one specific comparison | A neutral brief, a separate review and a summary. |

Sync checks metadata before opening relevant notes. It does not copy chats, merge model memories or run an idle background job. A change becomes available to the other assistant when it next checks the project. A fresh chat may reread a small number of notes. Both assistants can make the same mistake.

**Sync.** In a fictional project, tell ChatGPT “We confirmed a limit of 12 participants.” Expect one short sync note. In Claude, ask “How many participants did we agree on?” Expect 12, with no duplicate note or review. Repeat in reverse with a different change. A request like “What do you think?” should not start a case.

[Protocol](PROTOCOL.md) · [Privacy and reporting](SECURITY.md)

![Oyeah Relay. Shared notes. A second opinion when you ask.](assets/relay-cover.png)

## A second opinion you can check

**One launch. Three decisions.** A small team is preparing its first direct sales campaign. It has ten weeks to receive stock, 90 days to recover its investment and six seconds to tell its story. Look at [procurement](#procurement), the [business plan](#business-plan) or the [campaign line](#campaign-line).

These fictional examples use invented figures and scripted assessments. The animations compress the process. To try a case, paste its brief in either configured assistant. The second reviewer is instructed to read only the brief. Both assistants can access the folder. Check the evidence even when they agree.

### Procurement

![Two offers compared on total outlay, accepted units and delivery risk](assets/relay-demo.gif)

> Ask for a second opinion on this fictional case. We need 750 usable units in ten weeks. We must buy one full minimum order upfront. A offers 1,000 at €24 plus €1,200 freight, delivered in week nine, with 4% expected rejects. B offers 800 at €29 plus €800 freight, delivered in week six, with 2% expected rejects. Both meet the same specification. No split orders or guaranteed replacements. Which offer would you sign and what would change your mind?

| Check | A | B |
| --- | ---: | ---: |
| Cash paid including freight | €25,200 | €24,000 |
| Expected usable units | 960 | 784 |
| Cost per expected usable unit | €26.25 | €30.61 |
| Expected units above target | 210 | 34 |
| Time to inspect and replace | 1 week | 4 weeks |

**First assessment.** A saves about €4.36 per usable unit. If another order is likely, having stock on hand could be worth the extra €1,200 today.

**Separate review.** B leaves more time to recover from a failed inspection. But the reject rates are estimates. A can absorb 250 rejects and B can absorb 50. At 51 rejects (6.4% of the order, over three times the expected rate), B delivers only 749 usable units.

**Decision to take back to the supplier.** Ask B to commit in writing to 750 accepted units by week ten, including replacements, at the quoted total. Agree on acceptance criteria and an inspection in week six. If B declines, check whether A can bring inspection forward. Before paying for excess stock, look for confirmed follow-on orders.

### Business plan

![The downside scenario shows a positive operating result and a cash shortfall](assets/business-plan.gif)

> Ask for a second opinion on this fictional case. Assume B delivered 784 usable units for €24,000 prepaid. We expect 700 sales in 90 days. Each brings in €100 net and incurs €28 in variable selling costs, excluding inventory. Launch costs total €16,000, including €4,000 that can be deferred. All receipts and expenses settle within 90 days. Can we recover the full outlay if sales fall 30%? What should trigger the final spend?

The model allocates the batch cost evenly across accepted units. There are no returns, restocks, taxes, financing charges or other overheads in this exercise. Remaining stock retains its allocated cost. Figures use unrounded inputs.

| At day 90 | Plan | Down 30% |
| --- | ---: | ---: |
| Units sold | 700 | 490 |
| Receipts less selling costs (€72 each) | €50,400 | €35,280 |
| Cost allocated to units sold | €21,428.57 | €15,000 |
| Result after €16,000 launch costs | €12,971.43 | €4,280 |
| Cash after paying for the full batch and launch | €10,400 | −€4,720 |

**First assessment.** The launch still shows a positive result at 490 sales. **Separate review.** The company already paid for 294 unsold units. Their €9,000 cost explains the entire gap between the result and cash.

**Spending rule.** Commit €12,000 first. At 490 sales, even this leaves €720 unrecovered. Recovering €36,000 takes 500 sales. Releasing the last €4,000 while preserving full cash recovery takes 556 collected sales at €72 each. If the campaign needs that spend to reach 556, test a smaller tranche against incremental orders. Check payment dates separately for the peak funding need.

### Campaign line

![Two proposed campaign lines for the same six-second film](assets/payoff.gif)

> Ask for a second opinion on this fictional creative brief. People who spend their day on a schedule sometimes take the longer route home by choice. A six-second silent film shows someone leaving work and walking past their usual turn. Write an English line of five words or fewer that makes the detour feel intentional. Avoid performance claims. Give one alternative reading that would undermine your line.

**First assessment — “Off the clock.”** It captures the relief of finishing work. A cut from the last meeting to the street makes that feeling immediate. It could also advertise a time tracker.

**Separate review — “Take the long way home.”** It gives the turn a motive. Let the person pass the corner before the words appear. The line could sound like driving directions.

**Creative decision.** Test the second line first for this film. Reserve the first for a campaign about leaving work behind. These are working lines, with no claim of originality or clearance.

**Test before spending.** Show identical footage with one randomly assigned ending per viewer, without a logo. Ask “What did the person choose, and why?” Count spontaneous mentions of a deliberate detour and record misreadings. If both groups think the person got lost, recut the turn before testing more copy. Only a confirmed decision belongs in Sync.

## Relay 0.3 · Optional Mac scripts

[Local setup and benchmark](local/README.md) · Requires Node.js 22+, Codex CLI and Claude Code with working logins. The Drive setup below remains optional for local runs.

| Mode | CLI runs | What crosses between providers |
| --- | ---: | --- |
| Independent opinions | 2 | Neither sees the other answer |
| Parallel work | 2 | Separate briefs, no draft sharing |
| Exchange | Up to 4 | One revision each using both drafts |

**Idle usage of the local scripts is zero model calls.** They exit after each run. Scheduled Drive checks are separate and may use quota. Sync shares short updates during project work, with no full conversation mirror or delivery guarantee. Local sessions receive only the supplied tasks and any explicitly exchanged drafts from Relay.

### Measured on one Mac · 28 December 2026

Both models returned the other model’s random test string correctly. The second row includes the first.

| Work completed | Elapsed | Input | Cached within input | Output | Total tokens |
| --- | ---: | ---: | ---: | ---: | ---: |
| Two independent drafts | 5.63 s | 13,361 | 7,424 | 20 | 13,381 |
| Drafts plus mutual review | 9.47 s | 26,816 | 14,848 | 42 | 26,858 |

Stopping after the first round would have avoided 13,477 tokens and 3.84 seconds in this test. Use it when you only need independent answers. Codex accounted for 26,447 tokens and Claude Code for 411 across all four runs. CLI context and different tokenizers affect these counts. This single synthetic run measures workload, not model efficiency, price or a typical speedup. [Reproduce the measurement](local/README.md#measurement-method). [Benchmark data](benchmarks/exchange-v1.json).

## If something stops

| Last record | Check |
| --- | --- |
| None | Confirm the skill is enabled, you asked for Relay, and both accounts can verify the folder owner and privacy. |
| Initial answer only | Check for a verified brief in Drive before retrying. |
| Brief | Check the other assistant's task history, connector access, account, file type and approvals. |
| Review | Return to the original chat. If the original assessment is lost, cancel and start a fresh case. |
| Duplicate, wrong folder or unexpected action | Pause both tasks. Inspect IDs and permissions. Restart only with a fresh private folder after resolving the issue. |

If unattended writing is unavailable, run the receiver instructions in each app manually. Do not assume a missing review means agreement. To cancel one pending case ask its author to cancel the Relay case by ID. To stop completely, pause any scheduled tasks, disable the skill in both apps and remove the Relay project instructions. Existing Drive files remain under your control.

## Status

Relay 0.5.0 uses a separate review protocol. Actual invocation, delivery and token usage depend on the apps. This distribution uses a separate file prefix and a single configurable folder. It needs a fresh test on each account. It cannot guarantee delivery, confidentiality between reviewers, exactly-once writes, or correct conclusions.

For contributors with Node.js 20+, run `node tests/check.mjs` to check the generator without accessing Drive. These checks do not test provider integrations. See [Contributing](CONTRIBUTING.md).

I built Relay at [Oyeah](https://oyeah.it/#relay) in Milan because I kept copying answers between chats. I wanted to see how a colleague would approach the same problem before seeing my answer. Independent project, unaffiliated with OpenAI, Anthropic or Google. [MIT license](LICENSE).
