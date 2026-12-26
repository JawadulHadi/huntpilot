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
- an Excel tracker that Claude can read. Discovery checks its rows for duplicate roles.

To create a tracker, use Node.js 24 or newer and run:

```bash
git clone https://github.com/JawadulHadi/huntpilot.git
cd huntpilot
npm ci
npm run tracker
```

Move `out/JobTracker.xlsx` to your private folder or a location accessible to your spreadsheet connector. It contains an Excel table named `Applications`, an `ID` key column and a fictional sample row; delete the sample row after testing. In `profile.yaml`, set the path to the workbook's actual location as seen by Claude or the connector, and set the table name:

```yaml
tracker:
  path: /path/to/your/JobTracker.xlsx
  table: Applications
```

Make sure Claude can list the table's rows before trying discovery. If the tracker cannot be found, the tracker rules require it to stop.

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

Job discovery needs web search and access to read the tracker. Updating it needs a tool that can edit spreadsheets; if Claude can read the tracker but cannot edit it, Claude gives you the row to paste.

See [PRIVACY.md](PRIVACY.md) for what happens to your data.

The files under `skills/` are generated from `templates/agent/`. Edit the templates, then run `npm run plugin`.
