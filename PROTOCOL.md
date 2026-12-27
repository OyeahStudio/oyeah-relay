# Relay 0.1 · file protocol

One private folder per configuration. Each document is a new UTF-8 Markdown file, at most 8 KiB. No database or process runs inside the folder. Both assistants see the same files through their own Drive connections.

Example filename: `relay-012345ABCDEF-Claude-brief.md`

    Case: 012345ABCDEF
    Author: Claude
    Stage: brief
    UTC: 2026-01-01T10:00:00Z

    TEST. Which layout fits an available width of 186 mm?
    A uses 194 mm. B uses 180 mm. Compare fit and remaining space.

The case key is twelve uppercase hexadecimal digits. It correlates records and does not authenticate a writer. Use Drive metadata to check the parent, owner and sharing status. Use the actual file ID, not a filename, when citing a source.

| Stage | Writer | Preconditions |
| --- | --- | --- |
| first | initiator | New ID. Short provisional recommendation. |
| brief | initiator | Verified first. Neutral question, criteria and constraints only. |
| review | other assistant | Valid pair and no review. Read brief only. Cite brief ID. |
| summary | initiator | Verified review for this brief. Link the two positions and identify disagreements. |
| cancel | initiator at user's request | Open case. Stop processing, preserve records. |

Both tasks inspect recent metadata, skipping cases older than seven days. Limit each run to three active cases. Duplicate files, invalid headers, unverified privacy or inconsistent roles must stop that case. Listing, reading and writing are separate operations. Simultaneous runs can race. Inspect ambiguous records manually and use a new case rather than silently selecting a winner.

The instructions describe intended assistant behavior. They are not an enforcement mechanism. Google Drive is the transport and store. GitHub only distributes this kit.
