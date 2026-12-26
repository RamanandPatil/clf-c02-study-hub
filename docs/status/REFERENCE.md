# REFERENCE

Status: finished on 26 December 2026. All six files have `"complete": true`.

## Done

| File | Content |
|---|---|
| `comparisons.json` | 34 sets, one for every line in "Commonly confused sets", each with a deciding clue and 3 questions (102) |
| `glossary.json` | 540 terms |
| `cheatsheets.json` | 5 sheets: one per domain and one for the whole exam. Each prints on one A4 page |
| `mnemonics.json` | 52 memory aids and 157 clue words (D1 28, D2 38, D3 62, D4 29) |
| `labs.json` | 10 labs with a cost warning and clean-up steps. Lab 1 protects the root user and sets a budget alert |
| `beyond.json` | 15 topics, all with the label [BEYOND EXAM] |

Comparison questions: 86 multiple choice and 16 multiple response. Scenario 58, recall 24, comparison 20. Easy 34, medium 60, hard 8. The correct option is the longest one in 17% of the single-answer questions.

## Checks

- All 102 questions were solved again from a shuffled list without the answers: 0 mismatches. The writer did this, so it is not an independent check. The audit packages do that one.
- Stems were compared with all other questions, including the four mocks. No stem repeats another one.
- 439 links in the six files: 438 answered with status 200. `https://calculator.aws/` could not be opened from the build environment. The AWS guide for the Pricing Calculator gives this address.
- Pages checked in a browser at 380 px and 1280 px, light and dark: no console errors and no sideways scrolling.

## Decisions

- Labs prefer pages that you only read. Labs 4, 5 and 6 can cost money. The others start with "Free" in the cost warning.
- Prices in the labs are for US East (N. Virginia), from the AWS price list and pricing pages on 26 December 2026.
- The site does not say when Free Tier credits expire, because the AWS pages do not agree.
- AWS Lambda: the longest run time of a standard function is now 30 minutes. Older study material says 15 minutes.
- Names that AWS changed appear with the guide name and the current name.

## Facts not verified

No item has the status `needs-review`. Two things to know:

- The labs were written from AWS documentation. Nobody ran them in a real AWS account. The Labs page says this too. A menu name can differ.
- The Lab 5 warning gives no price for the instance and the disk, because these were not checked. It tells you to look for "Free Tier eligible".

## Next

Nothing in this package. The audits solve the questions again and check the facts.

## Requests

All done by AUDIT-SITE on 26 December 2026.

For AUDIT-SITE (files that REFERENCE does not own):

1. `tests/extras/browser.mjs`, line 207: the test for printing all cheat sheets expects 6 pages. There are 5 sheets on 5 pages, so 5 is correct.
2. `tests/extras/browser.mjs`, the test "services: search and category": it chooses a category that does not exist in `services.json`.

For the owner of `docs/status/FOUNDATION.md`: add the new Lambda limit (30 minutes) to the list of AWS changes.
