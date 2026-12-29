# HuntPilot plugin

A referral-first job search copilot for Claude. It finds roles, scores your fit, tailors your resume, drafts referral asks and cover letters, prepares you for interviews and keeps your application tracker. It drafts everything and sends nothing.

## Install

```bash
claude plugin marketplace add JawadulHadi/huntpilot
claude plugin install huntpilot@huntpilot
```

## Set up

Work in a private folder that holds:

- `profile.yaml`: your facts and targets. Copy [examples/profile.example.yaml](examples/profile.example.yaml), or ask Claude to create it with you.
- your resume, base cover letter and, if you have one, `facts.md`.
- your tracker workbook.

### Create the tracker

Job discovery and logging need the tracker: it is how roles you already saved are skipped. With Node.js 24 or newer, run this in that folder:

```bash
npx huntpilot tracker --out .
```

It writes `JobTracker.xlsx`, with a table named `Applications`, an `ID` key column and a sample row you can delete. Then point `profile.yaml` at the workbook, using the path as Claude or your spreadsheet connector sees it:

```yaml
tracker:
  path: ./JobTracker.xlsx
  table: Applications
```

If you already keep a tracker, set `path` and `table` to yours. It needs an `ID` column and the same columns as the generated one. Make sure Claude can list its rows before you try discovery; if the tracker can't be found, Claude stops.

## Try it

- "Here's a job description. Score my fit and pick the resume variant: [paste it]"
- "Find 10 remote backend roles posted in the last 14 days and score them."
- "Find a referral route for the top role in my tracker and draft the ask."

## Skills

| Skill | What it does |
| --- | --- |
| `job-search` | Core rules, modes and tracker safety |
| `job-application-workflow` | Fit analysis, resume, cover letter, interview prep |
| `job-discovery` | Finds and scores fresh roles |
| `referral-first` | Finds a warm route in and drafts the ask |

Job discovery needs web search and access to read the tracker. Updating it needs a tool that can edit spreadsheets; if Claude can read the tracker but not edit it, Claude gives you the row to paste.

## Data that leaves your machine

The plugin has no server of its own. While you use it:

- Claude processes your profile, documents and tracker under your agreement with Anthropic.
- Web searches and page visits send search terms, such as role names, technologies and company names, to search and site providers.
- Email or spreadsheet connectors that you turn on receive what you approve.

See [PRIVACY.md](PRIVACY.md) for details.

The files under `skills/` are generated from `templates/agent/`. Edit the templates, then run `npm run plugin`.
