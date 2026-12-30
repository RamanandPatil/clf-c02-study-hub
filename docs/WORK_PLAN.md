# CLF-C02 STUDY HUB: WORK PLAN

The full requirement is in `docs/SPEC.md`. This file splits it into packages that threads can build at the same time without touching the same files.

**What is different from the AIF-C01 plan.** The site code is copied, not built. So the packages ENGINE, EXAM-UI and EXTRAS-UI are gone, and FOUNDATION adapts the copy. The time goes into content: 97 objectives instead of 69, and 111 services instead of 51.

# SETUP

Only I can do these steps.

1. Create the GitHub repo `clf-c02-study-hub`, **public**.
2. Create a Claude project with this repo, and add `SPEC.md` and `WORK_PLAN.md` to it.
3. Paste this as the project instructions:

```
This project builds and maintains my study website for the AWS Certified Cloud
Practitioner (CLF-C02) exam, and helps me study for it.

SPEC.md is the full requirement. WORK_PLAN.md has the work packages. Once they
are in the repo under docs/, the repo copy counts.

- When I type "wave N", start the packages of that wave, each in its own thread
  with its prompt from WORK_PLAN.md. Check first that the packages it needs are
  merged.
- When I type "check-updates", follow Layer 2 of the exam update monitor.
- When I paste a prompt from the site (explain differently, go deeper, grade my
  explanation, challenge this answer, my progress), act as my tutor.
- Official AWS pages beat memory. Say so when you could not check something.
- Never change the aif-c01-study-hub repo from this project.
- Work on a branch and open a pull request. I review and merge.
```

4. The cloud environment of the project must allow `docs.aws.amazon.com` and `aws.amazon.com`. My Default environment allows both since 26 December 2026.
5. After wave 1 is merged: **Settings > Pages > Source: GitHub Actions**.

# WAVES

Start a wave only when the packages it depends on are merged to `main`. In the project conversation, type the command.

| Command | Packages that run together | Needs |
|---|---|---|
| `wave 1` | FOUNDATION (alone) | Setup steps 1 to 4 |
| `wave 2` | MONITOR, DIAGNOSTIC, CONTENT-D1, CONTENT-D2A | FOUNDATION |
| `wave 3` | CONTENT-D2B, CONTENT-D3A, CONTENT-D3B | FOUNDATION |
| `wave 4` | CONTENT-D3C, CONTENT-D4, SERVICES | FOUNDATION |
| `wave 5` | REFERENCE, MOCKS-A, MOCKS-B | All CONTENT packages, SERVICES and DIAGNOSTIC |
| `wave 6` | AUDIT-A, AUDIT-B, AUDIT-C | Everything above |
| `wave 7` | AUDIT-SITE (alone) | Wave 6 |

I can start studying D1 when wave 2 is merged.

# WHO OWNS WHICH FILES

A thread changes only its own files, plus its own `docs/status/<PACKAGE>.md` and its own `tests/<area>/`.

| Package | Owns |
|---|---|
| FOUNDATION | Everything, because it runs alone. Afterwards nobody changes the shared files without asking me: all of `site/` except `site/data/`, plus `syllabus.json`, `package.json`, `CLAUDE.md`, `docs/`, `scripts/`, `.github/workflows/` |
| MONITOR | `monitor/`, `scripts/check-exam-updates.mjs`, `exam-monitor.yml`, `data/monitor-status.json`, `data/changelog.json`, `data/review-flags.json`, page files for updates |
| DIAGNOSTIC | `data/diagnostic.json` |
| CONTENT-D1 | `data/lessons/`, `data/flashcards/`, `data/questions/` for tasks 1.1, 1.2, 1.3, 1.4 |
| CONTENT-D2A | The same folders, tasks 2.1, 2.2 |
| CONTENT-D2B | The same folders, tasks 2.3, 2.4 |
| CONTENT-D3A | The same folders, tasks 3.1, 3.2, 3.3 |
| CONTENT-D3B | The same folders, tasks 3.4, 3.5, 3.6 |
| CONTENT-D3C | The same folders, tasks 3.7, 3.8 |
| CONTENT-D4 | The same folders, tasks 4.1, 4.2, 4.3 |
| SERVICES | `data/services.json` |
| REFERENCE | `data/comparisons.json`, `glossary.json`, `cheatsheets.json`, `mnemonics.json`, `labs.json`, `beyond.json` |
| MOCKS-A | `data/mocks/mock-1.json`, `mock-2.json` |
| MOCKS-B | `data/mocks/mock-3.json`, `mock-4.json` |
| CONFIDENCE | `data/mocks/mock-5.json`, `mock-6.json`, `data/domain-tests/`, page files for domain-tests |
| AUDIT-A | Content files for D1 and D2 |
| AUDIT-B | Content files for D3 |
| AUDIT-C | Content files for D4, all mocks, the diagnostic, and the SERVICES and REFERENCE files |
| AUDIT-SITE | All site code, `README.md` |

"Page files" means `site/js/pages/<page>.js` and `site/css/pages/<page>.css`.

# PACKAGES

Each block can also be pasted by itself into a new thread or a separate session.

## FOUNDATION

```
You are working on package FOUNDATION. You run alone, and every later thread
builds on your work, so correctness matters more than speed.

First: check the AWS revisions page. If the exam guide is newer than 1.3, tell
me what changed and wait. Then look at the AIF-C01 repo (address and commit are
in SPEC.md, "Approach") and show me a short plan.

Build:
1. Copy the site, scripts, monitor, tests, workflows and CONTENT_SCHEMA.md from
   the AIF-C01 repo. Do not copy its Git history, docs/status/,
   monitor/snapshots/, or any content in site/data/.
2. Copy the two project files into the repo as docs/SPEC.md and
   docs/WORK_PLAN.md, without changing the text.
3. Change the exam everywhere: name, code, sub-path, titles, manifest, icons if
   they show the exam, copied prompts, export and Anki file names, README,
   CLAUDE.md. Then search the whole repo for "AIF", "AI Practitioner", "69",
   "five domain" and "D5", and explain every hit that stays.
4. Use new browser storage names: clfc02.progress in store.js AND
   theme-init.js, and clfc02- for the cache in sw.js (two places). Add a test
   that no code uses a name that starts with aifc01.
5. site/data/syllabus.json with all 4 domains, 19 tasks, 97 objectives, 111
   in-scope services and 34 confused sets. Domain numbers for the mocks are
   16 / 19 / 22 / 8 and for the diagnostic 5 / 6 / 7 / 2.
6. monitor/objective-map.json from the K and S codes in the spec. Write a test:
   every AWS point has one objective, and every objective has at least one.
7. Fix the tests and code that assume 5 domains, 14 tasks, 69 objectives or
   sheets CS-D1 to CS-D5. Read numbers from syllabus.json where you can.
8. Empty starting versions of every other data file, so nothing fails to load
   and old AIF text cannot appear.
9. One complete sample objective, 1.1.1: lesson, 4 cards, 5 questions. This is
   the quality standard that every content thread must match. Set task 1.1 to
   "complete": false.
10. README.md with the first-time setup steps from the spec.

Done when: npm test, npm run validate, npm run status and npm run smoke pass;
every page opens under /clf-c02-study-hub/ with almost no content; the site
works at 380 pixels wide; progress saved by the AIF site in the same browser is
unchanged. Then open the PR and tell me the exact steps to turn on GitHub Pages.
```

## MONITOR

```
You are working on package MONITOR: the exam update checker.

It is copied from the AIF-C01 repo. Adapt it to this exam: follow "What must
change in the copied monitor" in docs/SPEC.md, line by line. Add the page
"Technologies and concepts" as a new source.

Test every source URL from this session. Write new sample pages for the tests,
with the "Knowledge of" and "Skills in" layout, in your own words.

Done when: tests pass for no change, new version, changed point, service added,
error page and empty page; CLF-C02 raises no alarm and CLF-C03 does; a change
to the 3rd point of task 1.4 flags objective 1.4.1; --dry-run against the live
pages reads 4 weightings, 19 tasks and 111 in-scope services and changes
nothing; and you give me steps to run it once on GitHub and what I should see.
```

## DIAGNOSTIC

```
You are working on package DIAGNOSTIC: the 20 questions in data/diagnostic.json
(5 / 6 / 7 / 2 by domain, IDs DG-01 to DG-20).

Cover 20 different objectives and as many tasks as you can. Mix easy and medium
questions: this test finds my starting point before I have studied anything.
Follow the question rules in docs/SPEC.md. Solve every question again with the
answers hidden.

Done when: validation passes, and the Diagnostic page gives a score per domain
and builds a plan.
```

## CONTENT-D1

```
You are working on package CONTENT-D1: Cloud Concepts.
Tasks 1.1, 1.2, 1.3, 1.4. 15 objectives.
Minimum: 15 lessons, 60 flashcards, 75 practice questions.
```

Then add the CONTENT RULES block below.

## CONTENT-D2A

```
You are working on package CONTENT-D2A: Security and Compliance,
shared responsibility and compliance.
Tasks 2.1, 2.2. 12 objectives.
Minimum: 12 lessons, 48 flashcards, 60 practice questions.

Logs, governance and "which service secures this" are easy to mix up. Keep
the deciding clue clear in every question.
```

Then add the CONTENT RULES block below.

## CONTENT-D2B

```
You are working on package CONTENT-D2B: Security and Compliance,
access management and security resources.
Tasks 2.3, 2.4. 10 objectives.
Minimum: 10 lessons, 40 flashcards, 50 practice questions.

GuardDuty, WAF and Cognito are in scope here, unlike in AIF-C01.
```

Then add the CONTENT RULES block below.

## CONTENT-D3A

```
You are working on package CONTENT-D3A: Cloud Technology and Services,
ways to operate, global infrastructure, compute.
Tasks 3.1, 3.2, 3.3. 13 objectives.
Minimum: 13 lessons, 52 flashcards, 65 practice questions.
```

Then add the CONTENT RULES block below.

## CONTENT-D3B

```
You are working on package CONTENT-D3B: Cloud Technology and Services,
databases, networking, storage.
Tasks 3.4, 3.5, 3.6. 17 objectives.
Minimum: 17 lessons, 68 flashcards, 85 practice questions.

This is the largest content package. If it gets too long for one session,
open a PR after each finished task.
```

Then add the CONTENT RULES block below.

## CONTENT-D3C

```
You are working on package CONTENT-D3C: Cloud Technology and Services,
AI/ML, analytics and other categories.
Tasks 3.7, 3.8. 11 objectives.
Minimum: 11 lessons, 44 flashcards, 55 practice questions.

Several services here changed name or status. Read "AWS changes that make
older study material wrong" in the spec first.
```

Then add the CONTENT RULES block below.

## CONTENT-D4

```
You are working on package CONTENT-D4: Billing, Pricing, and Support.
Tasks 4.1, 4.2, 4.3. 19 objectives.
Minimum: 19 lessons, 76 flashcards, 95 practice questions.

The Support plans change on 1 January 2027. Teach only the new plans, and
name the old ones once as history. Check every price on the AWS page.
```

Then add the CONTENT RULES block below.

## CONTENT RULES (for every CONTENT package)

```
Read docs/SPEC.md (CONTENT REQUIREMENTS), docs/CONTENT_SCHEMA.md and the
sample objective 1.1.1. Match its quality.

Work on one task statement at a time:
1. Check the facts in current AWS documentation. Save the source links. Look
   for each service in the AWS lists of services in maintenance, sunset and
   shutdown (links in the spec).
2. Write the lessons, then the cards, then the questions.
3. Solve every question again without looking at the saved answer. Rewrite
   any question where more than one option could be defended.
4. Run npm run validate and npm run status.
5. Set the task to "complete": true only when it meets the minimum.
6. Commit, push, and update your status file.

Never copy a lesson, card or question from the AIF-C01 site.

Before you write all the content, finish one objective, show me the lesson
and its questions, and continue unless I stop you.

Done when: every task you own is complete, validation passes, and your status
file lists every fact marked needs-review.
```

## SERVICES

```
You are working on package SERVICES: data/services.json.

One entry for every one of the 111 in-scope services in the spec. Work through
one category at a time, and commit after each. For every service:
1. Open its AWS page. Check the current name, and whether it is in the AWS
   maintenance, sunset or shutdown list. If it is, say so in the entry.
2. Write the one-line purpose, when to use, when not to use, similar services
   and exam clue words. At this level the exam asks "which service", so the
   clue words matter most.
3. Link it to the objective that the spec gives for it.

Add one line, labelled Legacy or unlisted, for services that older courses
teach but the exam list does not have: the Snow Family, CodeDeploy, CodeCommit,
OpsWorks. Check the status of each one first.

An AIF entry may be a starting draft. Check every fact again.

Done when: validation passes, and your status file lists every fact marked
needs-review and every service with a changed name or status.
```

## REFERENCE

```
You are working on package REFERENCE: comparisons, glossary, cheat sheets,
mnemonics, labs and beyond-the-exam topics.

- One comparison for every line in "Commonly confused sets", with the
  deciding clue and 3 test questions.
- 4 domain cheat sheets and 1 full sheet. Each fits one printed page.
- Labs: check the current cost of each service and the current Free Tier
  rules. Give a cost warning and full clean-up steps. Prefer labs that are free
  or cost very little. Start with a lab that protects the root user and sets a
  budget alert.
- Label every topic in beyond.json [BEYOND EXAM]. Good topics are what comes
  next: Solutions Architect Associate ideas that build on this exam.

Done when: validation passes, and your status file lists every fact marked
needs-review.
```

## MOCKS-A

```
You are working on package MOCKS-A: mock-1.json and mock-2.json.
Two mocks of 65 original questions, each split 16 / 19 / 22 / 8.

Use business settings from banking, retail, healthcare and travel. Read the
practice and diagnostic questions first, so you do not repeat a scenario.
Cover as many different objectives as you can. Match the level of the real
exam: foundational, but with careful wording.

Finish one domain at a time. Re-solve everything with the answers hidden.
Done when: validation passes and you report how many answers you corrected.
```

## MOCKS-B

```
You are working on package MOCKS-B: mock-3.json and mock-4.json.
Two mocks of 65 original questions, each split 16 / 19 / 22 / 8.

Use business settings from manufacturing, media, education, insurance and the
public sector. Read the practice and diagnostic questions first, so you do not
repeat a scenario. Make mock-4 slightly harder than the real exam.

Finish one domain at a time. Re-solve everything with the answers hidden.
Done when: validation passes and you report how many answers you corrected.
```

## AUDIT-A, AUDIT-B, AUDIT-C

```
You are working on package AUDIT-<A, B or C>. You did not write this content.
Your job is to find what is wrong with it. Assume mistakes exist.

1. Hide the saved answers. Solve every question yourself, then compare.
2. Check every service fact against current AWS documentation, and every
   service against the AWS maintenance, sunset and shutdown lists.
3. Look for: more than one defensible answer, clues that give the answer
   away, repeated scenarios, outdated service names, weak explanations.
4. Clear needs-review only after you check the fact.
5. Compare with the AIF-C01 repo. Rewrite any question or lesson that is the
   same or nearly the same.
6. Fix what you find. Keep the IDs.

Report: items checked, answers corrected, facts corrected, items still not
verified, and the 3 weakest objectives.
```

## AUDIT-SITE

```
You are working on package AUDIT-SITE: the final check of the whole website.

Test every page as a first-time user, on a 380-pixel screen and on desktop,
in light and dark theme, with keyboard only, and offline. Check that progress
survives a content update. Check every link. Resolve the open "Requests" in
docs/status/. Confirm that the monitor ran in the last 7 days.

Also open the AIF-C01 site and this site in the same browser. Saved progress
and offline copies of one must not change when I use, update or reset the other.
No page may still name AIF-C01, its domains or its numbers.

Fix what you find, update the README, and give me a short report: what you
tested, what you fixed, and what remains.
```

# WEEKLY CLAUDE CHECK (OPTIONAL)

The GitHub script finds changes. This check tells me in plain words what they mean. After wave 2 is merged, paste this into the project conversation:

```
Create a scheduled task for every Saturday at 9:50 AM India time:

Check for changes to the AWS Certified Cloud Practitioner (CLF-C02) exam.
1. Open https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-revisions.html
   and note the newest version and date.
2. In the repo, read site/data/monitor-status.json and the open issues
   labelled "exam-update" and "monitor-broken". Compare the guide version
   with the one on the site.
3. Check https://aws.amazon.com/certification/coming-soon/ for news about the
   Cloud Practitioner exam. Also check whether a service from the in-scope
   list is new in
   https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html
   or https://docs.aws.amazon.com/general/latest/gr/sunset_services.html
4. Report in under 150 words: current version, what changed, whether my study
   content is out of date, and whether the monitor ran in the last 7 days.
   If nothing changed, say so in one line.
Do not change the repo. If content needs updating, tell me to type
"check-updates".
```
