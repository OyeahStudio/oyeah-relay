# Oyeah Relay

![Oyeah Relay. Shared notes. A second opinion when you ask.](assets/relay-cover.png)

**ChatGPT and Claude share project updates as you work. Ask for a second opinion when you want one.**

I run [Oyeah](https://oyeah.it/#relay), a creative studio in Milan. I got tired of copying answers back and forth between ChatGPT and Claude. I also wanted to know what each would recommend before seeing the other's answer.

So I built Relay. Both assistants use the same private Google Drive folder for one project. Think of asking a colleague to work through a problem before showing them your answer. Relay keeps both assessments so you can see which assumption changed the result. You decide what to adopt.

| Mode | When it runs | What crosses between assistants |
| --- | --- | --- |
| **Sync** | Always enabled in the configured project, during work | Confirmed changes only. Up to one note of 60 words per turn. |
| **Second Opinion** | Only when you explicitly ask for one specific comparison | A neutral brief, a separate review and a summary. |

Sync checks metadata before opening relevant notes. It does not copy chats, merge model memories or run an idle background job. A change becomes available to the other assistant when it next checks the project. A fresh chat may reread a small number of notes. Both assistants can make the same mistake.

**No API keys. No server to run. Open source.**

[Watch the demo](#a-second-opinion-you-can-check) · [Guida in italiano](GUIDA.md) · [Protocol](PROTOCOL.md) · [Privacy and reporting](SECURITY.md)

## A second opinion you can check

![Illustrative exchange comparing the average group rate with the overall success rate](assets/relay-demo.gif)

A team reports **9 successes in 10 attempts** and **60 in 100**. You ask for a second opinion on the overall success rate.

- The first answer gives both groups equal weight and gets **75%** from (90% + 60%) ÷ 2.
- The other assistant sees the question and counts each attempt equally. **69 out of 110** gives **62.7%**.
- You can check which answer fits the question. For the share of *all attempts* that succeeded, divide total successes by total attempts.

This is a fictional example with timing compressed. The second reviewer is instructed to read only the brief. Both assistants can access the folder. **Agreement alone proves nothing.** Check the calculation, open the original source or run a test.

Try the same approach on a research claim, a software change, a project deadline or a design decision. Ask what evidence would change the recommendation.

## What you need

- ChatGPT and Claude accounts with custom skills, project instructions and Google Drive **read and create** access. Scheduled tasks and background access are optional for review follow-up. Check each account first. Some plans, workspaces and regions restrict these features.
- One new, private Google Drive folder owned by the account connected to both assistants. Use a separate test folder, outside shared drives. Start with one project.
- A browser. No terminal, API key, GitHub account or server is needed to configure Relay. Provider limits, subscriptions, permissions and usage charges still apply.

## Set up

1. [Download the source ZIP](https://github.com/OyeahStudio/oyeah-relay/archive/refs/heads/main.zip), extract it and open **setup.html** locally in a browser. The GitHub file preview will not run it.
2. Paste the private folder URL and select **Generate files**. The offline page generates four files. The English and Italian interfaces produce the same instructions. Keep all four files private. The page cannot check Drive permissions.
3. Install **SKILL.md** in both apps. In ChatGPT, open **Plugins → Skills → Add skill**. In Claude, open **Explore → Add → Upload plugin**. Labels may vary. Connect the same Drive account in both apps with the narrowest permissions that work.
4. Paste **Project.txt** into the matching project's instructions in each app. Keep the same folder for both. Start a new project chat in each app and test with fictional data. Keep separate configurations isolated. If an app cannot scope the skill to the right project, use one project only.
5. For the lowest idle usage, keep **ChatGPT-task.txt** and **Claude-task.txt** for manual use. After requesting a second opinion, run the other assistant's task instructions there, then the original assistant's instructions in the original app. For automatic follow-up, schedule each file's contents in its own app instead. Choose a slow interval if the wait is acceptable. Scheduled checks may consume quota even with no open cases. They never start a case or sync notes.

**Upgrading from 0.1?** Replace the skill and any old task instructions in both apps. Remove prior rules allowing automatic reviews and install the new project instructions. Keep only one receiver per app. Existing cases retain their file format. No historical chats are imported.

## Test the two modes separately

**Sync.** In a fictional project, tell ChatGPT “We confirmed a limit of 12 participants.” Expect one short sync note. In Claude, ask “How many participants did we agree on?” Expect 12, with no duplicate note or review. Repeat in reverse with a different change. A request like “What do you think?” should not start a case.

**Second Opinion.** Try this in either app.

> Ask the other assistant for a second opinion on this fictional test. Two groups recorded 9 successes in 10 attempts and 60 in 100. What percentage of all attempts succeeded? Mark this as a test with no project effect.

The first assistant saves **first** and a neutral **brief** with one case ID. The other reads only the brief and writes **review**. The first compares both assessments in **summary**. Check the source IDs and arithmetic yourself. Expect 69 ÷ 110 × 100 ≈ 62.7%. With hourly checks the exchange can take two hours plus delays. A manual run does not prove unattended access works.

## If something stops

| Last record | Check |
| --- | --- |
| None | Confirm the skill is enabled, you asked for Relay, and both accounts can verify the folder owner and privacy. |
| First only | The brief did not arrive. Check Drive and the original chat before retrying. Never fabricate a missing record. |
| Brief | Check the other assistant's task history, connector access, account, file type and approvals. |
| Review | Check the initiating assistant's next run and the brief ID in the review. The result may be in the task output rather than the original chat. |
| Duplicate, wrong folder or unexpected action | Pause both tasks. Inspect IDs and permissions. Restart only with a fresh private folder after resolving the issue. |

If unattended writing is unavailable, run the receiver instructions in each app manually. Do not assume a missing review means agreement. To cancel one pending case ask its author to cancel the Relay case by ID. To stop completely, pause any scheduled tasks, disable the skill in both apps and remove the Relay project instructions. Existing Drive files remain under your control.

## Status

Experimental v0.2. These are instructions for the assistants. Actual invocation, delivery and token usage depend on the apps. This distribution uses a separate file prefix and a single configurable folder. It needs a fresh test on each account. It cannot guarantee delivery, confidentiality between reviewers, exactly-once writes, or correct conclusions.

For contributors with Node.js 20+, run `node tests/check.mjs` to check the generator without accessing Drive. These checks do not test provider integrations. See [Contributing](CONTRIBUTING.md).

Developed by [Oyeah](https://oyeah.it/#relay) in Milan. Independent project, unaffiliated with OpenAI, Anthropic or Google. [MIT license](LICENSE).
