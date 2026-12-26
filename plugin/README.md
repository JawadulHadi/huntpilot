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

Job discovery needs web search. Updating an Excel tracker needs a tool that can edit spreadsheets; without one, Claude gives you the row to paste.

See [PRIVACY.md](PRIVACY.md) for what happens to your data.

The files under `skills/` are generated from `templates/agent/`. Edit the templates, then run `npm run plugin`.
