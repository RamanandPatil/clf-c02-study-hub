# AUDIT-A

Independent check of Domains 1 and 2: tasks 1.1 to 1.4 and 2.1 to 2.4. The auditor did not write this content.

## Done

| Check | Result |
|---|---|
| Questions solved with the answers hidden and the options mixed | 296 of 296 match (185 practice, 111 lesson checks) |
| Lessons read in full | 37 |
| Flashcards read | 165 |
| Source links opened | All answer. 4 addresses had moved and were updated |
| Answers corrected | 0 |
| Facts corrected | 1 (log destinations, see below) |
| Questions rewritten or improved | 25, all solved again after the change: 25 of 25 match |
| Flashcards rewritten | 1 |
| Items with `needs-review` | 0 before, 0 after |

The writers reported 0 mismatches. This check found the same.

## What changed

- **Fact:** objective 2.2.6 named only Amazon S3 and CloudWatch Logs for VPC Flow Logs, and only an S3 bucket for access logs. AWS now also supports Amazon Data Firehose for flow logs, and CloudWatch Logs for S3 and Application Load Balancer access logs. The lesson says so now.
- **Answers that were too easy:** 19 questions had wrong options that nobody would choose, for example "AWS promises that the site will earn money". They have realistic wrong options now.
- **Repeated questions:** C-2.1.4-03, C-2.3.4-02, C-1.4.4-02, C-2.2.6-03 and Q-2.4.4-04 were close to other questions on this site. They have new scenarios.
- **AIF-C01 site:** C-2.4.4-01 and the front of card F-2.3.1-05 were the same as text there. Both are rewritten. Short facts, such as "Macie finds sensitive data in Amazon S3", are still similar, because both sites describe the same service.

## How the checks were done

- Every service was compared with the AWS maintenance, sunset and full shutdown lists of 26 December 2026, and with the in-scope list of exam guide 1.3.
- Closed services in these domains are labelled as closed, for example Application Discovery Service, Migration Hub, Audit Manager, CloudTrail Lake and the Snow Family.
- The main names, limits, prices and dates were looked up in the text of the source pages. Not every sentence was compared word by word. General explanations and analogies were judged by reading.
- Similar text was found with a word comparison of all text on both sites, followed by reading the closest matches.
- The correct option is the longest one in about 25% of the single-answer questions, so length is not a clue.

## Decisions

- AWS Pricing Calculator stays `in-scope`. It is not on the service list, but the exam guide names it. CONTENT-D4 decided the same.
- Shield Advanced and Secrets Manager prices come from the examples on the AWS pricing pages.

## Weakest objectives

1. **1.4.6** Economies of scale: one idea, so its questions are close to each other.
2. **1.4.5** Automation: general advice with few facts to test.
3. **2.4.2** AWS Marketplace for security products: a narrow topic, and its questions are easy.

## Facts not verified

No item is open. The limits of this check are under "How the checks were done".

## Requests

None.

## Next

Nothing. Objectives 1.4.5, 1.4.6 and 2.4.2 are the first places to add harder questions.
