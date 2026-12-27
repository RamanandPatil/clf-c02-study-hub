# REVIEW-SITE: security, architecture and production readiness

Asked by Ramanand on 27 December 2026. This part covers the site code, saved progress, the exam monitor, the workflows, speed, offline use and accessibility. The content is in `REVIEW-COVERAGE.md` and `REVIEW-QUESTIONS.md`.

## Result

No way was found for a stranger to run code on the site or to change it. The site has no login, no server and no third-party code. The points below were found and fixed.

| Area | Problem | Fix |
|---|---|---|
| Security | A stranger could comment on a public monitor issue and make the monitor believe that a change was already reported | Only comments by the bot and by the owner's team count |
| Security | The page policy allowed inline styles | Removed. A test refuses `innerHTML`, inline styles and inline scripts |
| Security | Two workflows kept the GitHub token on disk while they ran tests | `persist-credentials: false` in Deploy and Validate |
| Security | `npm run serve` was open to the whole local network | It listens on this computer only. `HOST=0.0.0.0` opens it |
| Progress | A browser may delete the data of a site when the device is full | The site asks Chrome and Safari to keep it. Settings shows the answer, and has a button |
| Progress | A damaged unfinished quiz could break pages | Only that set is dropped. The other progress stays |
| Progress | The copy of unreadable progress could not be reached | Settings has a button to download it |
| Updates | An open tab kept old code and the plan of an old day | Today is drawn again on a new day. A message offers a reload when a new version is ready |
| Start | When the code could not start, the page stayed empty | A message appears after 5 seconds |
| Start | After a failed page download, "Try again" could fail for ever in Safari and Firefox | It reloads the page, and the message says what happened |
| Speed | Modules were found one after the other | They are preloaded. A lesson on a slow line: from 2.9 to 2.2 seconds (one measurement each) |
| Offline | The browser could stop the worker before a new file was saved | The worker waits for it |
| Accessibility | In Windows high contrast, a chosen answer looked like the others | Fixed for answers, bubbles, bars and gates |
| Accessibility | Two search forms had the same role and no name | Both have a name |
| Safari | On a Mac, select boxes were less than 44 pixels high | The site draws them itself |
| Readiness | With 4 mocks, one low score can make "3 in a row" impossible, and nothing said so | The gate says how many are needed and to type `new-mock` |

References: every lesson has "Read more on AWS" before the check. Flashcards, glossary, search results, memory aids, clue words and notes show their AWS sources too. Each source has a readable name with its address below. The names come from the address (`site/js/core/sources.js`), so new sources need no extra work.

## Tested

- The final check of 27 December 2026 found links to pricing pages that were 37 pixels high on a phone. They are 44 now.
- Unit tests, content validation, smoke test, and all browser tests in Chromium.
- 342 addresses, a quiz, a mock, a backup and offline use in Safari 27.2 on a Mac, in Firefox, and in WebKitGTK 2.52 on Linux. The Browsers workflow repeats Safari and Firefox for each pull request that changes the site.
- In Safari the test jumps through 342 addresses without a pause, and Safari ignored one of these jumps. The address opened at the second try. A person does not click that fast.
- axe-core, WCAG 2.2 A and AA, 27 pages in both themes: no finding.
- 8,000 saved answers (1 MB): saving takes about 20 ms.
- The monitor with changed AWS pages (new version, new objective, new weighting, new service): it opens a High issue, and the tests still pass afterwards, so Deploy is not blocked.

## Not tested

- A real iPhone, and Windows high contrast on Windows.
- A real alert issue on GitHub, and a run started by the schedule (the first is due on Monday, 28 December 2026, 09:43 India time).

## Decisions

- Actions stay on major versions (`actions/checkout@v7`). All of them are from GitHub itself. A fixed commit ID would need regular updates by hand.
- `frame-ancestors` does not work in a page, only in a server header, and GitHub Pages cannot send one. Another site can show this one in a frame. There is no login and nothing secret, so the risk is small.
- Firefox asks the user before it keeps data, so there only the button in Settings asks.
- WebKit says that a Home Screen app is exempt from the 7-day rule: https://bugs.webkit.org/show_bug.cgi?id=209563

## Ramanand decides (repository settings)

- The rule `protect-main` of 27 December 2026. It works with the bypass list, but it also asks for an approval, a deployment and no updates, which nobody can give a normal pull request. The README names better settings.
- Private vulnerability reporting: off today.
