# Content schema

The exact format of every file in `site/data/`. `npm run validate` checks it.
If you change this page, change `scripts/lib/validate.mjs` too, and ask first (see `CLAUDE.md`).

The examples below show the **format**. A test checks that each one is valid. Do not copy their
text into real content: services, comparisons, labs and exam questions must be written and
checked by the package that owns them. For the **quality** to match, read objective 1.1.1.

## Contents

1. [Rules for every file](#rules-for-every-file)
2. [ID patterns](#id-patterns)
3. [Fields on every item](#fields-on-every-item)
4. [Lessons](#lessons), [Flashcards](#flashcards), [Questions](#questions)
5. [Mocks](#mocks), [Free tests](#free-tests), [Domain tests](#domain-tests), [Diagnostic](#diagnostic)
6. [Services](#services), [Comparisons](#comparisons), [Glossary](#glossary), [Cheat sheets](#cheat-sheets), [Mnemonics](#mnemonics), [Labs](#labs), [Beyond](#beyond)
7. [Changelog](#changelog), [Review flags](#review-flags), [Monitor status](#monitor-status)
8. [Syllabus](#syllabus)

## Rules for every file

- `schemaVersion` is always `1`.
- `items` holds the content. Order in the file is the order on screen.
- `complete` is `false` while you work. Set it to `true` only when the minimum is met. The
  validator then enforces the minimum. For a task, set it in all three files: lessons,
  flashcards and questions.
- Text may use `**bold**`, `` `code` `` and `[link text](https://...)`. Nothing else, no HTML.
  A blank line (`\n\n`) starts a new paragraph in long texts.

## ID patterns

An ID is permanent, because saved progress uses it. Never rename one, and never use it for different content.

| Content | Pattern | Example |
|---|---|---|
| Lesson | `L-<objective>` | `L-1.1.1` |
| Lesson check | `C-<objective>-NN` | `C-1.1.1-01` |
| Flashcard | `F-<objective>-NN` | `F-1.1.1-01` |
| Practice question | `Q-<objective>-NN` | `Q-1.1.1-01` |
| Diagnostic | `DG-NN` | `DG-01` |
| Mock question | `M<mock>-QNN` | `M1-Q01` |
| Free test question | `P<test>-QNN` | `P1-Q01` |
| Service | `S-<name>`, from `syllabus.json` | `S-bedrock` |
| Comparison | `CMP-<name>`, from `syllabus.json` | `CMP-inference-types` |
| Comparison question | `CQ-<comparison name>-NN` | `CQ-inference-types-01` |
| Glossary term | `G-<name>` | `G-overfitting` |
| Cheat sheet | `CS-D1` to `CS-D4`, `CS-ALL` | `CS-D1` |
| Mnemonic | `MN-<name>` | `MN-overfit-underfit` |
| Clue word | `CW-<name>` | `CW-poor-on-both` |
| Lab | `LAB-NN` | `LAB-01` |
| Beyond topic | `BX-<name>` | `BX-bias-variance-tradeoff` |
| Change | `CHG-YYYY-MM-DD-NN` | `CHG-2026-12-26-01` |

`<name>` uses small letters, digits and single hyphens.

## Fields on every item

| Field | Meaning |
|---|---|
| `id` | See the patterns above |
| `objectiveIds` | One or more objectives. The **first** is the main one: it decides the domain and the counts, and must match the ID. Beyond topics may use `[]` |
| `status` | `verified`: you checked every fact against the sources. `needs-review`: you could not. The site then shows a "Verify" badge |
| `sourceUrls` | `https` links, AWS pages first. A verified item needs at least one |
| `lastVerified` | The date you last checked, `YYYY-MM-DD` |
| `guideVersion` | The exam guide version you followed, `"1.3"` |
| `retired` | Optional. `true` hides the item and removes it from the counts. Use it instead of deleting, so old progress keeps its meaning |

## Lessons

File: `lessons/<task>.json`. One lesson for each objective.

| Field | Meaning |
|---|---|
| `title`, `minutes` | Title, and reading time in whole minutes |
| `oneSentence` | "In one sentence" |
| `whyItMatters` | The problem it solves. Paragraphs allowed |
| `howItWorks.steps` | List of `{ title, text }`, in order |
| `howItWorks.diagram` | Optional. `lines` of plain text, 38 characters or fewer each, so it fits on a phone. `alt` says the same in words |
| `terms` | List of `{ term, meaning }`. Every term of the objective in `syllabus.json` must be taught here or in the text. May be `[]` |
| `analogy` | Text, or `null` when no analogy really helps |
| `onAws` | List of `{ service, listStatus, what, chooseWhen }`. `listStatus`: `in-scope` or `legacy-or-unlisted`. May be `[]` |
| `tradeoffs` | List of `{ aspect, text }`. `aspect`: `cost`, `speed`, `accuracy` or `risk` |
| `examLens` | `clues`: list of `{ clue, pointsTo }`. `traps`: list of `{ trap, truth }` |
| `memoryHook` | One mnemonic, image or short story |
| `rememberThis` | 1 to 5 bullets. The Notes page also shows them |
| `altExplanation` | A different explanation, shown when the learner misses a check question |
| `check` | Exactly 3 [questions](#questions) with `C-` IDs. They do not count as practice questions |

<!-- example: lessons/1.1.json -->
```json
{
  "schemaVersion": 1,
  "taskId": "1.1",
  "complete": false,
  "items": [
    {
      "id": "L-1.1.1",
      "objectiveIds": [
        "1.1.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://aws.amazon.com/what-is-cloud-computing/",
        "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/what-is-cloud-computing.html",
        "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html",
        "https://aws.amazon.com/pricing/",
        "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
        "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html",
        "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "title": "Value of the AWS Cloud",
      "minutes": 12,
      "oneSentence": "Cloud computing means you get IT resources **on demand over the internet and pay only for what you use**, instead of buying and running your own data center.",
      "whyItMatters": "With your own data center, you must buy servers before you know how much traffic you will have. Buy too many, and expensive machines sit idle. Buy too few, and your site is slow or down. New servers can also take weeks to arrive.\n\nThe cloud removes that guess. The exam describes a business problem and asks which **advantage** of the cloud solves it, so you need to know the six advantages well enough to tell them apart.",
      "howItWorks": {
        "steps": [
          {
            "title": "AWS owns the hardware",
            "text": "AWS buys, powers and maintains the servers and the network in its data centers."
          },
          {
            "title": "You ask for a resource",
            "text": "You use a web console, a command or code. Example: \"one server and 100 GB of storage\"."
          },
          {
            "title": "It is ready in minutes",
            "text": "There is no purchase order and no delivery. AWS calls this **provisioning**."
          },
          {
            "title": "You change the amount",
            "text": "Traffic grows, so you add capacity. Traffic drops, so you remove it."
          },
          {
            "title": "You pay for what you used",
            "text": "This is **pay-as-you-go**. When you stop using a service, you stop paying for it."
          },
          {
            "title": "You work on your product",
            "text": "Your team spends its time on customers, not on racks, cables and power."
          }
        ],
        "diagram": {
          "alt": "With your own data center you guess, buy and wait before you can build. With AWS you ask, build and then pay for what you used.",
          "lines": [
            "OWN DATA CENTER",
            "guess -> buy -> wait weeks -> build",
            "          pay first",
            "--------------------------------",
            "AWS CLOUD",
            "ask -> build in minutes -> adjust",
            "          pay for what you used"
          ]
        }
      },
      "terms": [
        {
          "term": "Cloud computing",
          "meaning": "IT resources, such as servers, storage and databases, delivered on demand over the internet with pay-as-you-go pricing."
        },
        {
          "term": "Pay-as-you-go",
          "meaning": "You pay only for the services you use, for as long as you use them. Most AWS services need no long-term contract."
        },
        {
          "term": "Value proposition",
          "meaning": "The reason a customer should choose something. For AWS: lower and more flexible cost, speed, global reach, and less hardware work."
        },
        {
          "term": "Advantages of cloud computing",
          "meaning": "The six reasons that AWS gives for moving to the cloud. The next six terms are that list."
        },
        {
          "term": "Trade fixed expense for variable expense",
          "meaning": "Do not invest in data centers first. Pay when you use resources, and only for the amount you use."
        },
        {
          "term": "Benefit from massive economies of scale",
          "meaning": "AWS adds up the usage of hundreds of thousands of customers, so its prices can be lower than your own cost."
        },
        {
          "term": "Stop guessing capacity",
          "meaning": "Use as much or as little as you need, and scale with a few minutes of notice."
        },
        {
          "term": "Increase speed and agility",
          "meaning": "New resources take minutes instead of weeks, so teams can try ideas at low cost."
        },
        {
          "term": "Stop spending money running and maintaining data centers",
          "meaning": "Leave the racks, the servers and the power to AWS, and work on what makes your business different."
        },
        {
          "term": "Go global in minutes",
          "meaning": "Deploy in several Regions around the world with a few clicks, close to your users."
        }
      ],
      "analogy": "Think of electricity. You do not build a power station to turn on a lamp. You plug in, use what you need, and pay for what the meter shows. The power company runs the station, and it is cheaper because it serves many homes. The analogy stops in one place: electricity is one product, while in the cloud you still choose, configure and secure what you use.",
      "onAws": [
        {
          "service": "Amazon EC2",
          "listStatus": "in-scope",
          "what": "Virtual servers that you can start, resize and stop when you need to.",
          "chooseWhen": "You want a server without buying one."
        },
        {
          "service": "Amazon S3",
          "listStatus": "in-scope",
          "what": "Object storage for any amount of data.",
          "chooseWhen": "You want to store files without planning disk space."
        },
        {
          "service": "AWS Lambda",
          "listStatus": "in-scope",
          "what": "Runs your code. AWS manages the servers, the scaling and the patches.",
          "chooseWhen": "You want no server work at all."
        },
        {
          "service": "AWS Pricing Calculator",
          "listStatus": "in-scope",
          "what": "A free web tool that estimates the cost of AWS services.",
          "chooseWhen": "You want to know the likely cost before you build."
        }
      ],
      "tradeoffs": [
        {
          "aspect": "cost",
          "text": "There is no large first payment, but the bill now changes with usage. A resource that you forget to stop keeps costing money."
        },
        {
          "aspect": "speed",
          "text": "Resources are ready in minutes. The slow part is now your own approvals and skills, not the delivery of hardware."
        },
        {
          "aspect": "risk",
          "text": "You no longer risk buying the wrong amount of hardware. You still have to watch your costs and secure what you build."
        }
      ],
      "examLens": {
        "clues": [
          {
            "clue": "\"no upfront investment\" or \"pay only for what is used\"",
            "pointsTo": "Trade fixed expense for variable expense"
          },
          {
            "clue": "\"many customers together\" or \"AWS buys in large volume\"",
            "pointsTo": "Benefit from massive economies of scale"
          },
          {
            "clue": "\"cannot predict demand\" or \"idle servers\"",
            "pointsTo": "Stop guessing capacity"
          },
          {
            "clue": "\"weeks to minutes\" or \"experiment quickly\"",
            "pointsTo": "Increase speed and agility"
          },
          {
            "clue": "\"focus on customers, not on hardware\"",
            "pointsTo": "Stop spending money running and maintaining data centers"
          },
          {
            "clue": "\"users in other countries\"",
            "pointsTo": "Go global in minutes"
          }
        ],
        "traps": [
          {
            "trap": "Mixing up variable expense and economies of scale.",
            "truth": "Variable expense is about **when and how** you pay. Economies of scale are about **why the price is low**."
          },
          {
            "trap": "Reading \"agility\" as \"the application runs faster\".",
            "truth": "Agility is about how fast your **team** gets resources and tries ideas, not about the response time of the application."
          },
          {
            "trap": "Thinking that the cloud is always cheaper.",
            "truth": "You pay for what you leave running, also when nobody uses it. The saving comes from using only what you need."
          },
          {
            "trap": "Thinking that AWS now does all the work.",
            "truth": "AWS runs the data centers. You still choose, configure and secure what you build on them."
          }
        ]
      },
      "memoryHook": "Remember **\"Very Smart Cats Always Dodge Garbage\"**: **V**ariable expense, economies of **S**cale, stop guessing **C**apacity, **A**gility, no **D**ata centers, go **G**lobal.",
      "rememberThis": [
        "Cloud computing = IT resources on demand, over the internet, with pay-as-you-go pricing.",
        "Variable expense is how you pay. Economies of scale are why the price is low.",
        "Cannot predict demand? Stop guessing capacity.",
        "Agility = your team gets resources in minutes, not weeks.",
        "AWS runs the data centers, so you can work on your customers."
      ],
      "altExplanation": "Think of a small food business. It could **build its own restaurant kitchen**: a large payment, months of work, and an empty kitchen on quiet days. Or it could **rent space in a shared kitchen by the hour**.\n\nRenting by the hour is **variable expense**. The shared kitchen buys ovens for a hundred cooks, so each hour is cheap: **economies of scale**. On a busy day the business books three stoves, and on a quiet day one: it **stops guessing capacity**. It can test a new menu tomorrow: **agility**. Somebody else repairs the ovens, so it does **not run the kitchen**. And if the company has kitchens in many cities, the business can open in a new one quickly: it **goes global**.",
      "check": [
        {
          "id": "C-1.1.1-01",
          "objectiveIds": [
            "1.1.1"
          ],
          "status": "verified",
          "sourceUrls": [
            "https://aws.amazon.com/what-is-cloud-computing/",
            "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/what-is-cloud-computing.html"
          ],
          "lastVerified": "2026-12-26",
          "guideVersion": "1.3",
          "type": "multiple-choice",
          "style": "recall",
          "difficulty": "easy",
          "stem": "Which description matches cloud computing?",
          "options": [
            {
              "id": "a",
              "text": "IT resources on demand over the internet, with pay-as-you-go pricing",
              "explanation": "These are the three parts of the AWS definition: on demand, over the internet, and pay for what you use."
            },
            {
              "id": "b",
              "text": "Servers that a company buys once and keeps in its own building for years",
              "explanation": "This is a traditional data center. The company pays first and maintains the hardware itself."
            },
            {
              "id": "c",
              "text": "A yearly software contract with one fixed price for every customer",
              "explanation": "A fixed contract is the opposite of paying for the amount you use."
            },
            {
              "id": "d",
              "text": "A private network cable between two offices of the same company",
              "explanation": "A cable connects places. It does not deliver servers, storage or databases on demand."
            }
          ],
          "correct": [
            "a"
          ],
          "clue": "Look for all three parts: on demand, over the internet, and pay for what you use."
        },
        {
          "id": "C-1.1.1-02",
          "objectiveIds": [
            "1.1.1"
          ],
          "status": "verified",
          "sourceUrls": [
            "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
          ],
          "lastVerified": "2026-12-26",
          "guideVersion": "1.3",
          "type": "multiple-choice",
          "style": "scenario",
          "difficulty": "medium",
          "stem": "A ticket shop bought 40 servers for one big concert sale. For the rest of the year, most of them do nothing. Which advantage of cloud computing solves this problem?",
          "options": [
            {
              "id": "a",
              "text": "Stop guessing capacity",
              "explanation": "The shop guessed its peak and paid for idle servers. In the cloud, it adds capacity for the sale and removes it afterwards."
            },
            {
              "id": "b",
              "text": "Go global in minutes",
              "explanation": "This helps a business that wants to be close to users in other places. The problem here is unused servers."
            },
            {
              "id": "c",
              "text": "Increase speed and agility",
              "explanation": "This is about getting resources quickly to try ideas. The shop has its servers, but far too many of them."
            },
            {
              "id": "d",
              "text": "Benefit from massive economies of scale",
              "explanation": "This explains why the AWS price per unit is low. It does not remove servers that nobody uses."
            }
          ],
          "correct": [
            "a"
          ],
          "clue": "\"Most of them do nothing\" shows that the capacity was guessed before the real demand was known."
        },
        {
          "id": "C-1.1.1-03",
          "objectiveIds": [
            "1.1.1"
          ],
          "status": "verified",
          "sourceUrls": [
            "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html",
            "https://aws.amazon.com/what-is-cloud-computing/"
          ],
          "lastVerified": "2026-12-26",
          "guideVersion": "1.3",
          "type": "multiple-choice",
          "style": "comparison",
          "difficulty": "medium",
          "stem": "A manager asks why AWS can offer lower prices than the company pays for its own servers. Which answer is correct?",
          "options": [
            {
              "id": "a",
              "text": "AWS adds up the usage of many customers and has economies of scale.",
              "explanation": "A very large total volume lowers the cost of each unit, and AWS passes this on as lower prices."
            },
            {
              "id": "b",
              "text": "AWS lets the company pay each month instead of paying at the start.",
              "explanation": "This is variable expense. It changes when the company pays, but does not explain why the price is low."
            },
            {
              "id": "c",
              "text": "AWS lets the company deploy in several Regions with a few clicks.",
              "explanation": "This is the advantage \"go global in minutes\". It is about location, not price."
            },
            {
              "id": "d",
              "text": "AWS gives developers new resources in minutes instead of weeks.",
              "explanation": "This is speed and agility. It saves time, but it is not the reason for a low unit price."
            }
          ],
          "correct": [
            "a"
          ],
          "clue": "\"Why\" the price is lower asks for the cause, not for the way of paying."
        }
      ]
    }
  ]
}
```

## Flashcards

File: `flashcards/<task>.json`. At least 4 for each objective. One fact per card.

| Field | Meaning |
|---|---|
| `kind` | `definition`, `which-service`, `difference` or `scenario`. Mix them |
| `front` | A question or a scenario. Must be unique on the whole site |
| `back` | 25 words or fewer |

<!-- example: flashcards/1.1.json -->
```json
{
  "schemaVersion": 1,
  "taskId": "1.1",
  "complete": false,
  "items": [
    {
      "id": "F-1.1.1-01",
      "objectiveIds": [
        "1.1.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://aws.amazon.com/what-is-cloud-computing/",
        "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/what-is-cloud-computing.html"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "kind": "definition",
      "front": "What is cloud computing?",
      "back": "IT resources delivered on demand over the internet, with pay-as-you-go pricing."
    }
  ]
}
```

## Questions

File: `questions/<task>.json`. At least 5 for each objective. Lesson checks, the diagnostic, mocks and comparisons use the same question format.

| Field | Meaning |
|---|---|
| `type` | `multiple-choice`: 4 options, 1 correct. `multiple-response`: 5 or more options, 2 or more correct, and the stem ends with `(Choose TWO.)` or `(Choose THREE.)` |
| `style` | `recall` (30%), `scenario` (50%) or `comparison` (20%, tricky) |
| `difficulty` | `easy`, `medium` or `hard` |
| `stem` | The question. Unique on the whole site |
| `options` | List of `{ id, text, explanation }`. The explanation says why this option is right or wrong. The site shuffles options, so never name one by its letter |
| `correct` | List of option IDs |
| `clue` | The words in the question that decide the answer |

<!-- example: questions/1.1.json -->
```json
{
  "schemaVersion": 1,
  "taskId": "1.1",
  "complete": false,
  "items": [
    {
      "id": "Q-1.1.1-01",
      "objectiveIds": [
        "1.1.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "type": "multiple-choice",
      "style": "recall",
      "difficulty": "easy",
      "stem": "What does \"trade fixed expense for variable expense\" mean?",
      "options": [
        {
          "id": "a",
          "text": "Pay for computing resources only when you use them, and only for the amount used",
          "explanation": "This is the idea of the advantage: no large investment before you know what you need."
        },
        {
          "id": "b",
          "text": "Pay one price at the start of the year, and use as many resources as you want",
          "explanation": "A single payment at the start is a fixed expense, which is what the cloud replaces."
        },
        {
          "id": "c",
          "text": "Buy your own servers, and sell them again when the project ends",
          "explanation": "You would still need the full investment first, and you would still own the hardware."
        },
        {
          "id": "d",
          "text": "Move the same servers to a cheaper building, and keep the same contract",
          "explanation": "The cost stays fixed. Only the address of the hardware changes."
        }
      ],
      "correct": [
        "a"
      ],
      "clue": "\"Variable\" means that the cost moves with the usage."
    },
    {
      "id": "Q-1.1.1-04",
      "objectiveIds": [
        "1.1.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html",
        "https://aws.amazon.com/pricing/"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "type": "multiple-response",
      "style": "scenario",
      "difficulty": "easy",
      "stem": "A student starts a photo website and has no money for servers. She does not know if anyone will visit it. Which TWO advantages of cloud computing help her MOST at the start? (Choose TWO.)",
      "options": [
        {
          "id": "a",
          "text": "She pays only for the resources that the site uses.",
          "explanation": "This is variable expense. She needs no large payment before the first visitor arrives."
        },
        {
          "id": "b",
          "text": "She can start small and add capacity when visitors come.",
          "explanation": "She does not have to guess the demand. Capacity can follow the real number of visitors."
        },
        {
          "id": "c",
          "text": "AWS promises that the site will earn money in the first year.",
          "explanation": "No cloud provider promises business results. AWS provides the resources, not the customers."
        },
        {
          "id": "d",
          "text": "She receives her own physical servers to keep at home.",
          "explanation": "AWS owns and maintains the hardware. She uses it over the internet."
        },
        {
          "id": "e",
          "text": "AWS writes and tests the code of the website for her.",
          "explanation": "The cloud provides the infrastructure and the services. The website is still her work."
        }
      ],
      "correct": [
        "a",
        "b"
      ],
      "clue": "\"No money for servers\" and \"does not know if anyone will visit\" are two separate problems."
    }
  ]
}
```

## Mocks

File: `mocks/mock-<n>.json`. 65 questions split 16 / 19 / 22 / 8 by domain, in mixed order. Never reuse a question from anywhere else. The validator also rejects a question that is almost the same.

<!-- example: mocks/mock-1.json -->
```json
{
  "schemaVersion": 1,
  "id": "mock-1",
  "title": "Mock exam 1",
  "minutes": 90,
  "complete": false,
  "items": [
    {
      "id": "M1-Q01",
      "objectiveIds": [
        "1.1.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "type": "multiple-choice",
      "style": "scenario",
      "difficulty": "medium",
      "stem": "A bakery chain wants a new ordering system, but the bank refuses a loan for hardware. Which benefit of AWS solves the money problem?",
      "options": [
        {
          "id": "a",
          "text": "Trade fixed expense for variable expense",
          "explanation": "No loan is needed, because the chain pays for resources while it uses them."
        },
        {
          "id": "b",
          "text": "Go global in minutes",
          "explanation": "The chain names no other country. Its problem is the first payment."
        },
        {
          "id": "c",
          "text": "Increase speed and agility",
          "explanation": "Fast delivery of servers does not remove the need for a loan."
        },
        {
          "id": "d",
          "text": "Stop guessing capacity",
          "explanation": "The chain does not say that its demand is unknown."
        }
      ],
      "correct": [
        "a"
      ],
      "clue": "The bank refuses a loan, so a large first payment is not possible."
    }
  ]
}
```

## Free tests

Files: `pretests/pretest-1.json` (our free version of the official AWS pretest) and `pretest-2.json` (of the official practice exam). Same format and same rules as a mock. The questions are our own and used nowhere else. The site always shows a disclaimer with them.

<!-- example: pretests/pretest-1.json -->
```json
{
  "schemaVersion": 1,
  "id": "pretest-1",
  "title": "Free pretest",
  "minutes": 90,
  "complete": false,
  "items": [
    {
      "id": "P1-Q01",
      "objectiveIds": [
        "3.6.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
        "https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html"
      ],
      "lastVerified": "2026-12-30",
      "guideVersion": "1.3",
      "type": "multiple-choice",
      "style": "scenario",
      "difficulty": "easy",
      "stem": "A drone company for farms collects millions of photos. It wants to store them as objects, read them over the internet from any place and never plan disk space. Which AWS service fits BEST?",
      "options": [
        {
          "id": "a",
          "text": "Amazon EBS",
          "explanation": "It is block storage. A volume has a chosen size and is attached to EC2 instances."
        },
        {
          "id": "b",
          "text": "Amazon S3",
          "explanation": "It is object storage with almost unlimited space, and it is reached over the internet with web requests."
        },
        {
          "id": "c",
          "text": "Amazon EFS",
          "explanation": "It is a shared file system that servers mount. It does not store data as objects."
        },
        {
          "id": "d",
          "text": "Amazon EC2 instance store",
          "explanation": "It is temporary block storage on the host of an instance."
        }
      ],
      "correct": [
        "b"
      ],
      "clue": "\"As objects\" and \"never plan disk space\"."
    }
  ]
}
```

## Domain tests

Files: `domain-tests/domain-1.json` to `domain-4.json`. 20 questions each, used nowhere else. The ID starts with the domain: `T1-Q01`. The main objective must belong to that domain. The first try is the score, so replace a wrong question with a new ID and set `"retired": true` on the old one.

<!-- example: domain-tests/domain-1.json -->
```json
{
  "schemaVersion": 1,
  "id": "domain-1",
  "complete": false,
  "items": [
    {
      "id": "T1-Q01",
      "objectiveIds": [
        "1.1.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
      ],
      "lastVerified": "2026-12-30",
      "guideVersion": "1.3",
      "type": "multiple-choice",
      "style": "scenario",
      "difficulty": "easy",
      "stem": "A small film club closes its server room and rents nothing in its place, because all systems now run on AWS. Which work does the club lose?",
      "options": [
        {
          "id": "a",
          "text": "Replacing broken hardware",
          "explanation": "AWS runs the data centers, so this work is gone."
        },
        {
          "id": "b",
          "text": "Deciding who may see its data",
          "explanation": "Access to the data stays with the customer."
        },
        {
          "id": "c",
          "text": "Choosing which applications it needs",
          "explanation": "This is a decision about its own goals, not about hardware."
        },
        {
          "id": "d",
          "text": "Paying for the resources that it uses",
          "explanation": "The club still pays, but only for what it uses."
        }
      ],
      "correct": [
        "a"
      ],
      "clue": "The server room is gone, so ask what happened only there."
    }
  ]
}
```

## Diagnostic

20 questions split 5 / 6 / 7 / 2 by domain.

<!-- example: diagnostic.json -->
```json
{
  "schemaVersion": 1,
  "complete": false,
  "items": [
    {
      "id": "DG-01",
      "objectiveIds": [
        "1.1.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://aws.amazon.com/pricing/"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "type": "multiple-choice",
      "style": "recall",
      "difficulty": "easy",
      "stem": "What happens to the cost of a pay-as-you-go service after you stop using it?",
      "options": [
        {
          "id": "a",
          "text": "You stop paying for it.",
          "explanation": "You pay only while you use the service, and there is no termination fee."
        },
        {
          "id": "b",
          "text": "You pay a termination fee.",
          "explanation": "AWS does not charge a termination fee for pay-as-you-go services."
        },
        {
          "id": "c",
          "text": "You pay until the end of the year.",
          "explanation": "That would be a commitment. Pay-as-you-go has no fixed period."
        },
        {
          "id": "d",
          "text": "You receive all earlier payments back.",
          "explanation": "You used the service before you stopped, so that usage stays on the bill."
        }
      ],
      "correct": [
        "a"
      ],
      "clue": "\"Pay-as-you-go\" connects the payment to the usage."
    }
  ]
}
```

## Services

One entry for every service in `inScopeServices` in `syllabus.json`, with the same ID. Other services are allowed with `"listStatus": "legacy-or-unlisted"`. `similar` is a list of service IDs.

<!-- example: services.json -->
```json
{
  "schemaVersion": 1,
  "complete": false,
  "items": [
    {
      "id": "S-ec2",
      "objectiveIds": [
        "3.3.1",
        "3.3.6"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "name": "Amazon Elastic Compute Cloud (Amazon EC2)",
      "category": "Compute",
      "listStatus": "in-scope",
      "purpose": "Virtual servers in the AWS Cloud, with a choice of size and operating system.",
      "whenToUse": [
        "You need full control of the server and its operating system."
      ],
      "whenNotToUse": [
        "You only want to run code and manage no servers. Use AWS Lambda."
      ],
      "similar": [
        "S-lambda"
      ],
      "clues": [
        "\"virtual server\"",
        "\"control the operating system\""
      ]
    }
  ]
}
```

## Comparisons

One entry for every set in `confusedSets` in `syllabus.json`, with the same ID. Each row has one value for each column. Exactly 3 questions.

<!-- example: comparisons.json -->
```json
{
  "schemaVersion": 1,
  "complete": false,
  "items": [
    {
      "id": "CMP-cloudtrail-cloudwatch-config",
      "objectiveIds": [
        "2.2.5"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
        "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
        "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html",
        "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "title": "CloudTrail, CloudWatch, Config",
      "columns": [
        "AWS CloudTrail",
        "Amazon CloudWatch",
        "AWS Config"
      ],
      "rows": [
        {
          "aspect": "Question it answers",
          "values": [
            "Who did it?",
            "How is it running?",
            "How is it set up, and what changed?"
          ]
        },
        {
          "aspect": "What you look at",
          "values": [
            "Events",
            "Metrics, logs and alarms",
            "Configuration history"
          ]
        }
      ],
      "decidingClue": "A person or a role points to CloudTrail, a measured value to CloudWatch, and a setting to Config.",
      "questions": [
        {
          "id": "CQ-cloudtrail-cloudwatch-config-01",
          "objectiveIds": [
            "2.2.5"
          ],
          "status": "verified",
          "sourceUrls": [
            "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
            "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
            "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html",
            "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html"
          ],
          "lastVerified": "2026-12-26",
          "guideVersion": "1.3",
          "type": "multiple-choice",
          "style": "comparison",
          "difficulty": "medium",
          "stem": "Someone stopped a payroll server at night, and the manager wants a name. Which service shows it?",
          "options": [
            {
              "id": "a",
              "text": "AWS CloudTrail",
              "explanation": "It records actions in the account as events, with the user, role or service that did them."
            },
            {
              "id": "b",
              "text": "Amazon CloudWatch",
              "explanation": "It monitors resources and applications with metrics, logs and alarms."
            },
            {
              "id": "c",
              "text": "AWS Config",
              "explanation": "It shows how resources are configured, and how that changed over time."
            },
            {
              "id": "d",
              "text": "AWS Artifact",
              "explanation": "It offers AWS compliance documents for download. It does not watch your account."
            }
          ],
          "correct": [
            "a"
          ],
          "clue": "\"Wants a name\" asks who did the action."
        },
        {
          "id": "CQ-cloudtrail-cloudwatch-config-02",
          "objectiveIds": [
            "2.2.5"
          ],
          "status": "verified",
          "sourceUrls": [
            "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
            "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
            "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html",
            "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html"
          ],
          "lastVerified": "2026-12-26",
          "guideVersion": "1.3",
          "type": "multiple-choice",
          "style": "comparison",
          "difficulty": "medium",
          "stem": "A web shop wants a message when the processor load of its servers stays above 80%. Which service fits BEST?",
          "options": [
            {
              "id": "a",
              "text": "Amazon CloudWatch",
              "explanation": "It monitors resources and applications with metrics, logs and alarms."
            },
            {
              "id": "b",
              "text": "AWS CloudTrail",
              "explanation": "It records actions in the account as events, with the user, role or service that did them."
            },
            {
              "id": "c",
              "text": "AWS Config",
              "explanation": "It shows how resources are configured, and how that changed over time."
            },
            {
              "id": "d",
              "text": "AWS Artifact",
              "explanation": "It offers AWS compliance documents for download. It does not watch your account."
            }
          ],
          "correct": [
            "a"
          ],
          "clue": "The load is a measured value, and the shop wants an alarm on it."
        },
        {
          "id": "CQ-cloudtrail-cloudwatch-config-03",
          "objectiveIds": [
            "2.2.5"
          ],
          "status": "verified",
          "sourceUrls": [
            "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
            "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
            "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html",
            "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html"
          ],
          "lastVerified": "2026-12-26",
          "guideVersion": "1.3",
          "type": "multiple-choice",
          "style": "comparison",
          "difficulty": "medium",
          "stem": "A reviewer wants to see how the rules of a security group looked three months ago. Which service fits BEST?",
          "options": [
            {
              "id": "a",
              "text": "AWS Config",
              "explanation": "It shows how resources are configured, and how that changed over time."
            },
            {
              "id": "b",
              "text": "AWS CloudTrail",
              "explanation": "It records actions in the account as events, with the user, role or service that did them."
            },
            {
              "id": "c",
              "text": "Amazon CloudWatch",
              "explanation": "It monitors resources and applications with metrics, logs and alarms."
            },
            {
              "id": "d",
              "text": "AWS Artifact",
              "explanation": "It offers AWS compliance documents for download. It does not watch your account."
            }
          ],
          "correct": [
            "a"
          ],
          "clue": "The question is about an earlier setting, not about the person who changed it."
        }
      ]
    }
  ]
}
```

## Glossary

<!-- example: glossary.json -->
```json
{
  "schemaVersion": 1,
  "complete": false,
  "items": [
    {
      "id": "G-pay-as-you-go",
      "objectiveIds": [
        "1.1.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://aws.amazon.com/pricing/"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "term": "Pay-as-you-go",
      "meaning": "You pay only for the services you use, for as long as you use them."
    }
  ]
}
```

## Cheat sheets

`CS-D1` to `CS-D4` and `CS-ALL`. Each fits one printed page.

<!-- example: cheatsheets.json -->
```json
{
  "schemaVersion": 1,
  "complete": false,
  "items": [
    {
      "id": "CS-D1",
      "objectiveIds": [
        "1.1.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "title": "Cloud Concepts",
      "sections": [
        {
          "heading": "Six advantages",
          "points": [
            "**Variable expense** is how you pay. **Economies of scale** are why the price is low.",
            "Unknown demand points to \"stop guessing capacity\"."
          ]
        }
      ]
    }
  ]
}
```

## Mnemonics

`items` are mnemonics. `clueWords` feed the "clue word to answer" trainer.

<!-- example: mnemonics.json -->
```json
{
  "schemaVersion": 1,
  "complete": false,
  "items": [
    {
      "id": "MN-six-advantages",
      "objectiveIds": [
        "1.1.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "title": "The six advantages",
      "hook": "**V**ery **S**mart **C**ats **A**lways **D**odge **G**arbage",
      "explains": "Variable expense, economies of Scale, Capacity, Agility, no Data centers, Global."
    }
  ],
  "clueWords": [
    {
      "id": "CW-idle-servers",
      "objectiveIds": [
        "1.1.1"
      ],
      "status": "verified",
      "sourceUrls": [
        "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "clue": "Servers sit idle after the busy season",
      "answer": "Stop guessing capacity",
      "why": "The capacity was chosen before the real demand was known."
    }
  ]
}
```

## Labs

<!-- example: labs.json -->
```json
{
  "schemaVersion": 1,
  "complete": false,
  "items": [
    {
      "id": "LAB-01",
      "objectiveIds": [
        "4.2.1"
      ],
      "status": "needs-review",
      "sourceUrls": [
        "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "title": "Set a monthly budget",
      "goal": "Get an email before your AWS bill becomes a surprise.",
      "minutes": 10,
      "services": [
        "AWS Budgets"
      ],
      "costWarning": "Check the current price of AWS Budgets before you start.",
      "steps": [
        "Open the Billing and Cost Management console.",
        "Open Budgets and create a monthly cost budget.",
        "Enter a small amount and your email address.",
        "Check that the budget is in the list."
      ],
      "cleanUp": [
        "Keep the budget if you want the emails. If not, delete it in the list of budgets."
      ]
    }
  ]
}
```

## Beyond

`label` is always `[BEYOND EXAM]`. These topics never count in mocks or readiness.

<!-- example: beyond.json -->
```json
{
  "schemaVersion": 1,
  "complete": false,
  "items": [
    {
      "id": "BX-private-cloud",
      "objectiveIds": [],
      "status": "verified",
      "sourceUrls": [
        "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html"
      ],
      "lastVerified": "2026-12-26",
      "guideVersion": "1.3",
      "label": "[BEYOND EXAM]",
      "title": "Private cloud",
      "summary": "Why some companies still run a \"cloud\" in their own building.",
      "body": "A **private cloud** uses virtualization and management tools on hardware in your own data center.\n\nIt can give you dedicated resources, but you still buy and maintain the hardware, so you miss many benefits of cloud computing."
    }
  ]
}
```

## Changelog

Newest first. `kind` is `exam` (AWS changed something) or `content` (this site changed). `level` is `high`, `medium` or `low`. `effectiveDate` is the likely date the change reaches the exam, or `null` when unknown. An unread `exam` change blocks "Ready to book".

<!-- example: changelog.json -->
```json
{
  "schemaVersion": 1,
  "entries": [
    {
      "id": "CHG-2026-12-26-01",
      "date": "2026-12-26",
      "kind": "exam",
      "level": "medium",
      "title": "Example: one service added to the in-scope list",
      "summary": "What changed, in plain words.",
      "objectiveIds": [
        "3.4.3"
      ],
      "sourceUrl": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html",
      "issueUrl": "https://github.com/RamanandPatil/clf-c02-study-hub/issues/1",
      "effectiveDate": "2027-01-26"
    }
  ]
}
```

## Review flags

One entry for each objective that an exam change touched. The site shows "Verify" on it until the entry is removed.

<!-- example: review-flags.json -->
```json
{
  "schemaVersion": 1,
  "flags": [
    {
      "objectiveId": "3.4.3",
      "reason": "one service was added to the in-scope list",
      "changeId": "CHG-2026-12-26-01",
      "flaggedAt": "2026-12-26"
    }
  ]
}
```

## Monitor status

Written by the exam monitor. `lastRun` and `lastSuccess` are `null` before the first run. `failedRuns` counts failures in a row. The MONITOR package may add fields.

<!-- example: monitor-status.json -->
```json
{
  "schemaVersion": 1,
  "guideVersion": "1.3",
  "guidePublished": "2026-10-29",
  "lastRun": "2026-12-26T03:43:10.000Z",
  "lastSuccess": "2026-12-26T03:43:10.000Z",
  "sources": [
    {
      "id": "revisions",
      "title": "Exam guide revisions",
      "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-revisions.md",
      "page": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-revisions.html",
      "main": true,
      "lastSuccess": "2026-12-26T03:43:10.000Z",
      "failedRuns": 0
    }
  ]
}
```

| Field | Meaning |
|---|---|
| `lastRun`, `lastSuccess` | Time of the last run, and of the last run that read every main page. `null` before the first one |
| `sources[].title`, `page` | Name on the Updates page, and the address for a reader. `url` is the address that the script reads |
| `sources[].main` | `true` for the exam guide pages. Only these decide if a check was successful |
| `sources[].failedRuns` | Failed runs in a row. `0` means that the last run read the page |

## Syllabus

`syllabus.json` is the list that everything else points to. Do not edit it in a content package. Read the real file for a full example. Its parts:

| Field | Meaning |
|---|---|
| `examCode`, `guideVersion`, `guidePublished`, `exam` | Exam facts |
| `domains[]` | `id` (`D1`), `title`, `weight`, `mockQuestions`, `diagnosticQuestions`, `tasks` |
| `domains[].tasks[]` | `id` (`1.1`), `title`, `package` (who writes it), `objectives` |
| `tasks[].objectives[]` | `id` (`1.1.1`), `title`, `terms` (each one must be taught) |
| `inScopeServices[]` | `id`, `name`, `category` |
| `confusedSets[]` | `id`, `title` |
