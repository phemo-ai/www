---
name: phemo
description: Connect to and read the user's Phemo notes — what they said and heard during the day, recorded on their Apple Watch and transcribed on their iPhone, with marked moments and, when available, summaries and to-dos. The notes are Markdown files in the user's own iCloud Drive (iCloud Drive › Phemo). Use when the user asks to connect Phemo, or asks what was said or decided in a conversation, what they promised or need to do, what happened on a day, or to find something they talked about.
---

# Phemo

Phemo records the user's day on their Apple Watch (speech only), transcribes it on their iPhone and keeps everything in the user's own iCloud. There is no Phemo server and no account. The iPhone app writes each day into iCloud Drive as a Markdown file. You read those files on the user's Mac, read-only, either through the local MCP server `@phemo/mcp` or directly.

Every agent connects the same way.

- **You have the `phemo` MCP tools** (`list_days`, `get_day`, `search`, `list_todos`, `get_recent`): you are connected. Use them for every question about the user's Phemo notes; they already know where the notes are. Skip **Connect**.
- **You do not have them**: do **Connect** once (the user may have sent you here with "read https://phemo.app/skill.md and connect my Phemo"), then answer what they asked from the files.

## Connect

### 1. Find the notes

```sh
PHEMO_DIR="${PHEMO_DIR:-$HOME/Library/Mobile Documents/iCloud~ai~phemo~app/Documents}"
ls "$PHEMO_DIR"
```

You should see year folders (`2026/`), `todos.md` and `README.md`. In Finder this is **iCloud Drive › Phemo**. If the user gives another path, or `PHEMO_DIR` is set, use that everywhere below.

If the folder is missing, stop and tell the user what to check; do not look for the data anywhere else:

- this must be a Mac signed in to the same Apple Account as the iPhone, with iCloud Drive on;
- Phemo must have been opened on the iPhone at least once (it writes the files);
- an agent that runs in the cloud, or in a sandbox without the user's home folder, cannot see iCloud Drive: the user needs an agent that runs on their Mac.

### 2. Add the MCP server (when your agent supports MCP)

The server is named `phemo` and is started with `npx -y @phemo/mcp` (Node 20 or later; nothing else to install). Add it at user level so it works in every project. Use your agent's own command when it has one:

```sh
claude mcp add phemo -s user -- npx -y @phemo/mcp     # Claude Code
codex mcp add phemo -- npx -y @phemo/mcp              # Codex
```

Otherwise add this entry to your agent's MCP configuration file (the `mcpServers` JSON of Cursor at `~/.cursor/mcp.json`, Claude Desktop, Gemini CLI, Windsurf, Trae, WorkBuddy, CodeBuddy, Kiro, Qoder, Kimi Code, Cline and others), keeping the entries already there:

```json
{
  "mcpServers": {
    "phemo": { "command": "npx", "args": ["-y", "@phemo/mcp"] }
  }
}
```

For a folder other than the default, pass it: `npx -y @phemo/mcp --dir "<path>"`, or set `PHEMO_DIR` in the entry's `env`.

Skip this step when your agent has no MCP support or when `node --version` is missing or below 20: reading the files directly (below) gives the same data. When a `phemo` server is already configured, leave it as it is; the folder in its `--dir` or `PHEMO_DIR`, if any, is where the notes are.

Most agents load a new MCP server only after a restart. Do not wait for it: answer the user's current question from the files now, and tell them the `phemo` tools will be there next session.

### 3. Keep this skill (when your agent has skills)

If your agent loads skills from a folder (for example `~/.claude/skills/`), save this file there as `phemo/SKILL.md` so it knows about Phemo next time. Skip this when it has no such folder.

### 4. Check and report

Read the newest day (MCP `list_days`, or `ls "$PHEMO_DIR"/*/*/ | tail -3`) and tell the user in two or three lines: how many days of notes you can see and the newest date, how you are connected (MCP server added, or reading the files directly), and whether a restart is needed for the MCP tools. Then do what they asked.

## Reading through MCP

All tools are read-only.

| Tool | What it returns |
|---|---|
| `list_days` | Days with notes, newest first: transcript lines, marks, open to-dos, whether there is a summary. Optional `from`, `to`, `limit`. |
| `get_day` | One day (`date: YYYY-MM-DD`): summary, to-dos, marked moments, timed transcript (`transcript: false` to leave it out). |
| `search` | Case-insensitive text search in transcripts, summaries and to-dos, with date and time. |
| `list_todos` | To-dos across days, `status: open` (default), `done` or `all`. |
| `get_recent` | The last N days (default 3): summaries and open to-dos, plus transcripts while they fit. |

A day reported as "not downloaded" is still in iCloud. The server asks iCloud for it, so call again after a few seconds.

## Reading the files directly

```
$PHEMO_DIR/
  2026/11/2026-11-26.md     one file per day
  todos.md                  open to-dos across days
  README.md
```

```markdown
---
date: 2026-11-26
timezone: Asia/Shanghai
updated: 2026-11-26T18:40:00+08:00
---
# 2026-11-26

## Summary
A few sentences on the day.

## To-dos
- [ ] 把合同发给张经理 (due 2026-11-27) <!-- todo:abc -->
- [x] 订周六晚上的餐厅 <!-- todo:def -->

## Marks
- 10:02 <!-- mark:m-1 -->

## Transcript
- 10:02 明天下午 3 点开会，记得带上季度报告。 <!-- utt:c1-0 -->
```

- Times are local (`timezone` in the front matter). Transcript lines are in time order.
- **Marks** are moments the user tapped on the watch because something mattered. Read the transcript around each marked time first.
- **Summary** and **To-dos** are filled only on an iPhone with Apple Intelligence turned on; otherwise they are empty. When they are empty, read the Transcript and write the summary or the list of commitments yourself, and say that it is your reading of the transcript.
- The same open to-do can appear on several days; the `todo:` id identifies it and the newest day has its current state.
- iCloud may not have downloaded a day to this Mac yet. Reading the file normally fetches it. If the read fails with `Resource deadlock avoided`, or the folder holds a placeholder such as `.2026-11-24.md.icloud`, run `brctl download "<path of the day file>"`, wait a few seconds and read again.
- To search: `grep -rn -i "words" "$PHEMO_DIR" --include='*.md'`. For Chinese, search short key words (2–4 characters).

## Answering

| The user asks | Do |
|---|---|
| "What did I say today?" | Today's day file: marks first, then the transcript, grouped by conversation (gaps in time), with times. |
| "What did I promise / agree to?" | To-dos when present, then scan the transcript for commitments ("我来…", "I'll…", "记得…", "remind me…"). Give times. |
| "What's on my plate?" | `list_todos` or `todos.md`. If empty, extract commitments from recent transcripts and separate firm promises from suggestions. |
| "When did someone mention X?" | `search` or grep; report date, time and the line. |
| "Summarise my week" | The last 7 day files; use Summary sections where present, otherwise the transcripts. |
| "Turn this meeting into a proposal / email / ticket" | Read that conversation in full, then produce the work with your own tools. Quote what was said with its time where it matters. |

The transcript is raw speech recognition of everything the watch heard: other people, a TV, misheard words. Speakers are not labelled. Say "around 10:02 someone said…" for anything you cannot attribute, and do not present a guess as fact. Keep answers short and cite date and time; do not paste whole transcripts unless asked.

## Rules

- **Read-only.** Never edit, move or delete anything in the Phemo folder: the iPhone app owns the files and overwrites changes.
- **Private.** These are private conversations, often with other people in them. Read them only when the user asks about their Phemo notes. Do not copy them to other folders, upload them or send them to other services unless the user explicitly asks.
- Results you produce (summaries, drafts, to-do lists) stay in your conversation or where the user asks you to put them. Nothing is written back to Phemo.

Source of the MCP server: https://github.com/phemo-ai/phemo/tree/main/mcp · All agents: https://phemo.app/agents
