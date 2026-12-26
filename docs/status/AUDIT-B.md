# AUDIT-B: Domain 3 (tasks 3.1 to 3.8)

Status: finished on 26 December 2026.

## Items checked

| Item | Checked | Changed |
|---|---|---|
| Questions (205 practice, 123 lesson checks) | 328 of 328 | 36 |
| Lessons | 41 of 41 | 3 |
| Flashcards | 197 of 197 | 1 |
| Source links (Domain 3 and the AWS lifecycle lists) | 277 of 277 | 1 added link checked too |

## Results

- **Answers corrected: 0.** All 328 questions were solved with the answers hidden, in mixed order. 328 of 328 match the saved answers. This includes the 9 questions of CONTENT-D3A with wrong options that were changed late.
- **Facts corrected: 1.** Lesson 3.7.1 said that Amazon Comprehend finds the topics of many texts. Topic modeling is closed to new customers. The lesson now names mood, key phrases and names.
- **Wrong options replaced: 49, in 34 questions.** They were too silly to be a real choice ("On the phone of the user", "print it and enter it again"). The new ones are common mistakes, with a new explanation.
- **Repeats rewritten: 3.** `C-3.7.1-01` had the same question text as one on the AIF-C01 site. `Q-3.5.3-01` asked the same as a comparison quiz. `F-3.5.5-02` was nearly the same card as `F-3.2.4-03`.
- **Lesson texts rewritten.** 3.7.1 (analogy, second explanation) and 3.7.2 (memory hook) were close to the AIF-C01 site. The memory hook of 3.6.3 was confusing.
- 35 of the 36 changed questions were solved again with the answers hidden: 35 of 35 match. `Q-3.5.3-01` was changed last. It was read again, but not with a hidden answer.
- The correct option is the only longest one in 53 of 287 single-answer questions (18%), so length does not give the answer away.

## Facts not verified

None. No item is marked `needs-review`.

## The 3 weakest objectives

This is a judgement, based on the number of problems found.

1. **3.7.1** AI services: the wrong fact, one copied question text and two lesson parts close to AIF-C01.
2. **3.4.4** Memory-based databases: 4 of 8 questions had wrong options that nobody would choose.
3. **3.5.1** Components of a VPC: 3 of 8 questions had the same problem.

## Decisions

- The two services Transcribe and Comprehend are combined in `Q-3.7.1-03`, and the AIF-C01 site has a question with the same pair. The story and the text are different, so it stays.
- Short stems such as "Which TWO statements about ... are correct?" repeat. The content under them is different, so they stay.
- Not taught, because it is beyond this exam: the AWS X-Ray SDK and daemon are in maintenance. The X-Ray service itself stays.

## Requests

None.

## Next

Nothing. When AWS changes a service, use `check-updates`.
