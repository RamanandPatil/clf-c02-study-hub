# AUDIT-C: Domain 4, the 4 mocks, the diagnostic, SERVICES and REFERENCE

Status: finished on 26 December 2026.

## Items checked

| Item | Checked | Changed |
|---|---|---|
| Domain 4 questions (101 practice, 57 lesson checks) | 158 of 158 | 7 |
| Mock exam questions | 260 of 260 | 35 |
| Diagnostic questions | 20 of 20 | 2 |
| Comparison quiz questions | 102 of 102 | 36 |
| Domain 4 lessons / flashcards | 19 of 19 / 83 of 83 | 2 / 0 |
| Services | 120 of 120 | 8 |
| Comparisons, cheat sheets, labs, beyond-exam items | 34, 5, 10, 15 | links only |
| Glossary terms | 540 of 540 | 6, and links |
| Mnemonics / clue words | 52 / 157 | 1, and links |
| Source links | 553 | 6 replaced |

## Results

- **Answers corrected: 0.** All 540 questions were solved with the answers hidden and the options in mixed order. 540 of 540 match the saved answers.
- **Facts corrected: 2, both small.** AWS Managed Services (lesson 4.3.9 and the glossary) now says that its plan AMS Advanced ends on 30 June 2027. Lesson 4.2.4 now explains what "the past is not changed" means for cost allocation tags.
- **Repeats rewritten: 73 questions.** 35 mock, 2 diagnostic and 36 comparison quiz questions asked the same as another question on this site or on the AIF-C01 site. The ID, the type and the domain are the same as before. In 1 comparison quiz question the objective is now 4.1.1 only.
- **Wrong options replaced in 7 Domain 4 questions.** Nobody would choose the old ones.
- **Short definitions rewritten: 14** (8 services, 5 glossary terms, 1 clue word), because they were close to the AIF-C01 site.
- All 80 changed questions were solved again with the answers hidden: 80 of 80 match. The auditor also wrote them, so this check is weaker than the first one.

## Facts not verified

No item is marked `needs-review`. One link in `labs.json`, https://calculator.aws/, could not be opened, because the network of this session blocks it. The AWS documentation names the same address.

## The 3 weakest objectives

This is a judgement for Domain 4, based on the number of problems found.

1. **4.3.4** AWS Health and Trusted Advisor: silly wrong options, and questions that repeated each other.
2. **4.3.7** Benefits of AWS Partners: easy to guess, and no mock question covers it.
3. **4.3.8** AWS Marketplace: wrong options that nobody would choose.

## Decisions

- When a mock question and a practice question asked the same, the mock question was rewritten, so that the mock tests something new.
- A few pairs share a topic but ask from another side, so they stay: `DG-20` and `M3-Q26`, `DG-11` and `M3-Q27`, `DG-10` and `M2-Q43`. The same is true for lesson checks and practice questions of the same objective.
- Generic definitions, such as the purpose of Amazon S3 Glacier, cannot differ much between the two study sites.

## Requests

None.

## Next

Nothing. When AWS changes a service, use `check-updates`.
