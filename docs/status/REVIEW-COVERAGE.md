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

# Final production review, 2026-12-30

Exam guide: still version 1.3, read again on the AWS site on this day.

## Checked

- Every domain, task and point of the guide, and all 111 in-scope services, against lessons, flashcards, questions and mocks. Every objective has a lesson with 3 checks, at least 4 flashcards, 5 practice questions and 1 mock question. Every in-scope service has a service page.
- All 97 lessons were read. The prices, limits, support plans, Free Tier rules and closed or renamed services in all content files were compared with AWS pages.
- All 700 AWS addresses in the content were opened. All answered without a redirect, except `calculator.aws`, which this environment cannot open.
- The three AWS lifecycle lists (maintenance, sunset, full shutdown) against every service that the site names.
- The study plan was simulated for 4, 10 and 25 hours a week, with and without the AWS subscription. All lessons, comparisons, labs, domain tests, mocks 1 to 4, the official tests or the free ones, and the final review are in it. A learner who passes every check reaches "Ready to book".

## Fixed

- Lesson 4.1.1 did not teach the difference between Compute Savings Plans and EC2 Instance Savings Plans, although questions test it. It now does, and it also has the three payment options and the 7-day return rule.
- 5 flashcards: F-3.3.1-06, F-3.3.1-07, F-4.1.1-07, F-4.1.1-08, F-4.1.4-06.
- 2 glossary terms, and one line on the cheat sheet of Domain 4.
- The AWS link of the glossary term AWS STS opened an almost empty page. It now opens the page about temporary credentials.

## Requests

- Question thread: points and services that no question or mock tests as the right answer. The list was sent on 2026-12-30.
- Site code: without the AWS subscription, the plan has no step for the outside practice exam that "Ready to book" needs.
- README: flashcards 453, glossary terms 543.

## Not verified

- `calculator.aws`.
- A few prices sit in tables that AWS loads with a script. They were compared with the pricing examples on the same page.
