# REVIEW-COVERAGE: exam coverage and AWS references

Review date: 2026-12-27. Exam guide: version 1.3.

## Done

- Read all 97 lessons and compared them with the live exam guide (19 tasks, 135 points, 111 in-scope services). Every point has a lesson. Every in-scope service is on the Services page.
- Opened all 633 reference addresses of the site. All answered, and none redirected.
- Added 833 links to 432 AWS pages inside the lessons: in the steps, the services and the cost tradeoffs. Each one has a readable name.
- Closed small gaps: "customer service and communities" (named in the guide for 4.3.3) in the lesson, the glossary and a flashcard; flashcards for AWS RAM and AWS Config.
- Replaced or completed general references for Storage Gateway, tiered pricing, AWS Partner Central and partner discounts.
- Lesson 4.2.2 now says that only the public Pricing Calculator is fully free. Bill estimates in the console cost USD 2 each after five per month.
- The mocks had no question for 4.3.1 and 4.3.7. The question review added both (PR 21).
- Added `tests/content/references.test.mjs`.

## Decisions

- The links use the text format that the schema already allows. No change to the data format.
- `oneSentence`, `analogy`, `memoryHook` and `rememberThis` have no links, because the site copies them into prompts and notes.
- A step has no link when no single AWS page stands behind it, for example "Repeat".
- `lastVerified` of the lessons did not change. The links were checked, but not every fact again.

## How the links were checked

Each page was downloaded. A script compared the words and numbers of the statement with the page text, and weak matches were reviewed by hand. This shows that a page covers the topic. It does not prove every single word of a statement.

## Open

- The study plan does not schedule labs, comparisons or mixed quizzes.
- Readiness needs 3 mocks in a row at 90% or more, and there are only 4 mocks. A fifth and sixth mock would give more room.

## Not verified

- calculator.aws and skillbuilder.aws: the review environment cannot open them.
