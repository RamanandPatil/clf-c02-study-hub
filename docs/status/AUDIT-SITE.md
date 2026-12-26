# AUDIT-SITE

Status: finished on 26 December 2026, except the points under "Open".

## Tested

- All 365 addresses in Chromium, at 380 px and 1280 px, light and dark: console errors, sideways scrolling, tap targets, contrast, names of controls, headings, and links inside the site.
- Keyboard: Tab forwards and back through every page, a question answered with the keyboard only, the menu.
- The first days of a new learner, a full mock exam, printing (5 sheets, 5 pages), and offline use of pages that were never opened before.
- A content update keeps all answers, reviews, lessons, mistakes, notes and mock results.
- Both live sites in one browser profile: use and reset of one site, both directions. The saved progress and the offline copy of the other did not change. Both open offline.
- 639 outside links: 638 answer without a redirect to another page. The other one is `https://calculator.aws/`, which this session may not open.
- Exam-day rules in Final 48 hours, read again on the AWS policy pages: correct.

## Fixed

| Problem | Fix |
|---|---|
| Settings accepted a backup of the AIF-C01 site, which has the same form. It would have replaced all progress here | A backup now names its exam. Another exam, or an objective outside domains 1 to 4, is refused. A file without the name gets a warning |
| In a mock report, the first guess "I confused two services" did not know abbreviations such as SQS, SNS, IAM and KMS | The names in brackets in the service list are used too |
| `tests/extras/browser.mjs` had two steps with numbers of the AIF-C01 site | They read the numbers from the data |
| `scripts/smoke.mjs` and `tests/site/flows.mjs` did not really wait for the offline copy | They wait for the service worker |
| No test replaced an offline version while a copy of the AIF-C01 site was there | Added |
| Code comments with a service of the other exam, "1 lessons" in Settings | Corrected |
| README: old counts, no link check step | Updated |

## Decisions

- The exam name is only in the backup file. The saved progress has the same form as before, so there is no new version and no migration.

## Open

- **Exam monitor:** it has not run on GitHub yet, so "ran in the last 7 days" is not confirmed. The first scheduled run is on Monday, 28 December 2026, 09:43 India time. Until then the Updates page shows a warning.
- **Not tested:** Safari, Firefox and a real phone. Only Chromium was available.
- **The AIF-C01 site** has the same import problem in the other direction: it would accept a backup of this site. This project may not change it.

## Requests

None.
