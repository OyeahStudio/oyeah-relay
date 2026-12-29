# Relay 0.4 beta · file protocol

One private folder per configuration. Each document is a new UTF-8 Markdown file, at most 8 KiB. No database or process runs inside the folder. Both assistants see the same files through their own Drive connections.

## Sync during project work

Use a separate namespace, `sync-YYYYMMDDTHHMMSSZ-AUTHOR-TOPIC-ID.md`. Example for a fictional project

    sync-20260101T100000Z-Claude-paper-012345ABCDEF.md

    20260101T100000Z Claude paper 012345ABCDEF
    Confirmed paper size is A4.

One immutable note per changed turn at most, 60 words total. Only confirmed, shareable changes qualify. Check for an existing note before appending. Corrections cite the superseded note ID. Never echo incoming notes or include review content. A sync note cannot authorize a case.

Use Drive modification time with known file IDs at the boundary, scoped to this folder and session. Start with metadata. Without a checkpoint, use the latest relevant note per topic. Read at most three relevant notes per turn. Leave unread changes pending. Conflicting updates require human resolution. No per-run logs, acknowledgments or idle sync checks.

## Second Opinion on explicit request

Only an explicit request for this question authorizes a new case. Scheduled or manual receivers never start cases. Ignore sync notes during review, including when forming an independent opinion.

Example filename: `relay04-012345ABCDEF-Claude-brief.md`

    Case: 012345ABCDEF
    Author: Claude
    Stage: brief
    UTC: 2026-01-01T10:00:00Z

    TEST. Which layout fits an available width of 186 mm?
    A uses 194 mm. B uses 180 mm. Compare fit and remaining space.

The case key is twelve uppercase hexadecimal digits. It correlates records and does not authenticate a writer. Use Drive metadata to check the parent, owner and sharing status. Use the actual file ID, not a filename, when citing a source.

| Stage | Writer | Preconditions |
| --- | --- | --- |
| brief | initiator | Record a dated answer and case ID in the original chat only. Publish just the neutral question and criteria. |
| review | other assistant | Verify one brief and no first, review, summary or cancellation. Cite the brief ID. Stop on previous answers in context. |
| summary | initiator | Original chat only. Verify review author, chronology and brief ID. Compare against the recorded assessment. Cite brief and review IDs. |
| cancel | initiator at user's request | Open case. Stop processing, preserve records. |

Both tasks inspect recent metadata, skipping cases older than seven days. Limit each run to three active cases. Duplicate files, invalid headers, unverified privacy or inconsistent roles must stop that case. Listing, reading and writing are separate operations. Simultaneous runs can race. Inspect ambiguous records manually and use a new case rather than silently selecting a winner.

The instructions describe intended assistant behavior. They are not an enforcement mechanism. Google Drive is the transport and store. GitHub only distributes this kit.

Use a fresh private folder. Reject any first file and any unknown stage. Never place prior judgments in Sync. A scheduled check without the originating chat can only report a pending comparison. This avoids exposing the initial answer through Relay before review. It cannot rule out hints in a brief or access through other services.
