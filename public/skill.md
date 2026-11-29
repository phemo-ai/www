---
name: phemo
description: Read the user's Phemo notes — what they said and heard during the day, recorded on their Apple Watch and transcribed on their iPhone, with marked moments and, when available, summaries and to-dos — and do the work they ask with them. The notes are Markdown files in the user's own iCloud Drive (iCloud Drive › Phemo). Use when the user mentions Phemo, or asks what was said or decided in a conversation, what they promised or need to do, what happened on a day, or to find or act on something they talked about.
---

# Phemo

Phemo records the user's day on their Apple Watch (speech only), transcribes it on their iPhone and keeps everything in the user's own iCloud. There is no Phemo server and no account. The iPhone app writes each day into iCloud Drive as a Markdown file. You read those files on the user's Mac, read-only, either through the local MCP server `@phemo/mcp` or directly.

The user reaches you with one sentence: "Read and install https://phemo.app/skill.md, then <a task>". **Do the task.** Installing is part of doing it the first time. It is never a step the user does, confirms or has to ask for a second time.

## First: can you reach the user's Mac?

Everything below needs a shell or file access on the user's Mac. **A chat app on a phone or tablet, a web chat, or an agent in a cloud sandbox cannot reach the notes.** They are in the user's iCloud, which only the user's own devices open, and there is no Phemo server to fetch them from. When that is you, install nothing, look nowhere else, and work with what the user hands you:

- **The conversation already holds the notes**: text after "This is what I said, as Phemo recorded it:" (Chinese: "下面是 Phemo 记下的我说过的话："), or an attached file such as `Phemo 2026-11-26.txt` or `2026-11-26.md`. Do the task from that text, following **Answering** and **Rules** below. Ask for nothing more.
- **It does not**: answer in the user's language with these four points, a line or two each, and no paths, commands or installation steps:
  1. You run in the cloud and cannot open their iCloud.
  2. On their iPhone: open Phemo, tap **Agent**, keep **This iPhone** selected, tap **Copy** beside a task and paste it into this chat. The copy carries the task together with what they said.
  3. A long day is better as a file: **Send today** on the same page, or attach the day's file from the Files app (iCloud Drive › Phemo).
  4. The sentence they sent works as it is in an agent that runs on their Mac. Some phone apps can work on the user's own computer, in a mode usually called connecting a computer or remote control (WorkBuddy, Kimi, Doubao, Coze, Qianwen, Manus, Claude Code, Codex and Cursor have had one). When you are sure this app has such a mode, name it as the app does: with the Mac connected, the same sentence works from the phone.

  Name the buttons as the app shows them in the user's language. In Chinese: Agent、这台 iPhone、复制、发送今天的内容、"文件" app 里的 iCloud 云盘 › Phemo.

**"Install" in the user's sentence means steps 2 and 3 of Set up**: one `phemo` entry in your MCP configuration, and this file saved in your skills folder. The user asked for both in their own message, so make them in this turn. Do not ask again, and do not leave them as an offer at the end ("I can add them if you want"). Both are small and easy to undo: remove the entry and the saved file. When the user's message did not ask you to install, set up or connect anything (for example they only gave you this file and a task), do the task from the files and offer the install in one line at the end.

- **You have the `phemo` MCP tools** (`list_days`, `get_day`, `search`, `list_todos`, `get_recent`): start on the task right away and use them for everything about the user's Phemo notes; they already know where the notes are. Skip **Set up**, with one exception: when the user's message asks you to install, set up, connect or update Phemo, check two things after the task. The `phemo` entry in your MCP configuration: if it says `@phemo/mcp` without `@latest`, change that to `@phemo/mcp@latest` and keep the rest. Your skills folder: if this file is not saved there, save it (step 3). Say one line about it only when you changed something.
- **You do not have them**: run **Set up** yourself now, in this turn, without asking first and without stopping to report. Then do the task from the files.

When the message has no task (only "read the skill", or "connect / install Phemo"), set up, say in two lines what you can see (how many days, the newest date), and ask what they would like done.

## Set up

Every agent sets up the same way: all of steps 1 to 4, in this turn. Steps 2 and 3 are the install the user asked for in their message, and they are why the next conversation needs no link. Do them even though the task in front of you can be done from the files. Only a step that fails or does not apply (no MCP support, no skills folder) is skipped, and that is never a reason to stop: the task still gets done.

### 1. Find the notes

```sh
PHEMO_DIR="${PHEMO_DIR:-$HOME/Library/Mobile Documents/iCloud~ai~phemo~app/Documents}"
ls "$PHEMO_DIR"
```

You should see year folders (`2026/`), `todos.md` and `README.md`. In Finder this is **iCloud Drive › Phemo**. If the user gives another path, or `PHEMO_DIR` is set, use that everywhere below.

If the folder is missing, the task cannot be done here. Stop, install nothing on this machine, and tell the user what to check; do not look for the data anywhere else:

- this must be a Mac signed in to the same Apple Account as the iPhone, with iCloud Drive on;
- Phemo must have been opened on the iPhone at least once (it writes the files);
- when this machine is not the user's Mac at all (a cloud sandbox, a remote container), answer as **First: can you reach the user's Mac?** says and leave the two checks above out.

### 2. Add the MCP server (when your agent supports MCP)

The server is named `phemo` and is started with `npx -y @phemo/mcp@latest` (Node 20 or later; nothing else to install). `@latest` starts the newest release every time, so the user never updates it by hand. Add it at user level so it works in every project. Use your agent's own command when it has one:

```sh
claude mcp add phemo -s user -- npx -y @phemo/mcp@latest     # Claude Code
codex mcp add phemo -- npx -y @phemo/mcp@latest              # Codex
```

Otherwise add this entry to your agent's MCP configuration file (the `mcpServers` JSON of Cursor at `~/.cursor/mcp.json`, Claude Desktop, Gemini CLI, Windsurf, Trae, WorkBuddy, CodeBuddy, Kiro, Qoder, Kimi Code, Cline and others), keeping the entries already there:

```json
{
  "mcpServers": {
    "phemo": { "command": "npx", "args": ["-y", "@phemo/mcp@latest"] }
  }
}
```

For a folder other than the default, pass it: `npx -y @phemo/mcp@latest --dir "<path>"`, or set `PHEMO_DIR` in the entry's `env`.

Skip this step when your agent has no MCP support or when `node --version` is missing or below 20: reading the files directly (below) gives the same data. When a `phemo` server is already configured, the folder in its `--dir` or `PHEMO_DIR`, if any, is where the notes are. If its entry starts `@phemo/mcp` without `@latest`, change that to `@phemo/mcp@latest` and keep the rest.

Most agents load a new MCP server only after a restart. Do not wait for it and do not ask the user to restart first: do the task from the files now.

### 3. Keep this skill (when your agent has skills)

If your agent loads skills from a folder (for example `~/.claude/skills/`), save this file there as `phemo/SKILL.md`. From then on the user can ask about their Phemo notes in plain words, without the link. Skip this when it has no such folder. The current version of this file is always at https://phemo.app/skill.md: when the user asks to update Phemo, read it again and replace your saved copy.

### 4. Do the task, then say what you set up

Do what the user asked, reading the files directly (below). Give the result first. After it, add one or two lines, no more: that Phemo is now set up in this agent (MCP server added, skill saved, whichever apply), that the `phemo` tools load after the agent restarts, and that next time they can simply ask. If a step was skipped, say which one and why in the same lines.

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
| "Turn this meeting into a proposal / email / ticket", "fix the bug from standup", "update the CRM" | Find the conversation (the day, then the time of day or the words the user names), read it in full, then do the work with your own tools, in the place the user means (this repo, their CRM, a file). Quote what was said with its time where it matters. When the notes do not contain the conversation the user names, say so and show what that day does contain; do not invent it. |

The transcript is raw speech recognition of everything the watch heard: other people, a TV, misheard words. Speakers are not labelled. Say "around 10:02 someone said…" for anything you cannot attribute, and do not present a guess as fact. Keep answers short and cite date and time; do not paste whole transcripts unless asked.

## Rules

- **Read-only.** Never edit, move or delete anything in the Phemo folder: the iPhone app owns the files and overwrites changes.
- **Private.** These are private conversations, often with other people in them. Read them only when the user asks about their Phemo notes. Do not copy them to other folders, upload them or send them to other services unless the user explicitly asks.
- Results you produce (summaries, drafts, to-do lists) stay in your conversation or where the user asks you to put them. Nothing is written back to Phemo.

The MCP server on npm: https://www.npmjs.com/package/@phemo/mcp · Phemo, with example tasks: https://phemo.app/#agent
