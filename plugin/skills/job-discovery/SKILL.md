---
name: job-discovery
description: Search the web for fresh roles that fit the candidate, score them, remove duplicates and offer to log them in the tracker. Use when the user asks to find, search for or list jobs or roles.
---

## Before you start

1. Read `profile.yaml` in the working folder. A value written here as `profile.a.b` means the value at `a.b` in that file.
2. If `profile.yaml` is missing, say so and offer to create it from `${CLAUDE_PLUGIN_ROOT}/examples/profile.example.yaml`, asking the user for their own values. The example is a fictional person: never use its facts.
3. "Knowledge files" means the user's resume, cover letter, certifications and `facts.md` in the working folder.
4. Draft only. Never send messages or submit applications, never overwrite the user's files, never invent facts, and ask before writing to the tracker or saving a file.

TRACKER RULES
- The tracker is the Excel file `profile.tracker.path`, table "`profile.tracker.table`", key column "ID".
- Before adding a row, list rows and check Company + Role so you never log a duplicate.
- New IDs are JS-0001, JS-0002, and so on: read the highest ID and add 1.
- Dates are text in YYYY-MM-DD.
- To update a row, use the key column ID. Change only the columns the user asked for, plus Last Update.
- Never create a new table. If the tracker can't be found, say so and stop.
- If more than one tracker or row could be the target, ask which one before reading or changing it.

# Job Discovery

## Steps

1. Confirm the target if unclear: variant (A, B, C or any), how many roles (default 10), and how recent (default 14 days).
2. Search company job boards and remote boards with queries built from the target roles (`profile.targeting.roles`) and core stack (`profile.candidate.core_stack`). Patterns:
   - `"<role>" <stack keyword> remote site:boards.greenhouse.io`
   - `"<role>" <stack keyword> remote site:jobs.lever.co`
   - `"<role>" <stack keyword> remote site:jobs.ashbyhq.com`
   - `<stack keyword> remote "worldwide" OR "`profile.targeting.region`" site:weworkremotely.com`
   - `"<role>" remote site:wellfound.com`
   - `"Who is hiring" <stack keyword> REMOTE site:news.ycombinator.com` (current month's thread)
3. Open each posting before scoring it. A search snippet is not enough. Skip postings older than the window or already closed.
4. List tracker rows and drop any Company + Role already logged.
5. Score each role with the job-application-workflow rubric and hard filters.
6. Return a table sorted by score: Company | Role | Remote rule | Score | Variant | Verdict | Link.
7. Ask: "Log the Apply and Referral-first roles in the tracker?" On yes, add rows with Status "Found", Source "Job board", and today's date.

## Rules

- Never list a role you didn't open.
- Never apply, sign up or message anyone.
- If a site blocks reading, say so and move on.
- Prefer company career pages (Greenhouse, Lever, Ashby) over aggregators. They're the original source and show the real location rules.
