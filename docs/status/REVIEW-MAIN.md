# REVIEW-MAIN: check of the changes of 28 and 29 December 2026

Asked by Ramanand on 29 December 2026. It covers commits `9472589` and `d07aed4`, and the site as a whole.

## Found and fixed

| Area | Problem | Fix |
|---|---|---|
| Exam monitor | When AWS changed the order of the points in a task, or replaced one, the old map on `main` won. The next change could then be reported for the wrong objective | The saved map counts. A `null` that was repaired on `main` stays repaired |
| Exam monitor | The short names matched normal words: a change of AWS Support also marked 1.3.3 ("resources to support"), and Amazon Connect marked 3.5.4 ("Direct Connect") | A short name must be written as a name, and "Direct Connect" does not count |
| Compare | A table without active questions showed the word "false". No table is in this state today | The empty button is left out |
| Mock exam | "All questions" could stop with an error in the half second after the attempt was removed in another tab | It checks the attempt first |
| C-4.2.5-01, Q-3.6.6-02 | Without the word "only", some wrong options became true for a part of the group | The question asks for exactly which customers or objects |
| Q-3.8.6-02, Q-4.3.2-01 | The correct option repeated or explained the words of the question | New wording, about as long as before |

All 10 changed questions were solved again with the key hidden: no wrong key. The new names on the cheat sheets were checked on the AWS pages.

## Tested

- `npm test`, `npm run validate`, `npm run status`, `npm run smoke`, and all browser tests in Chromium.
- All 34 comparison tables at 380, 768, 834, 960 and 1280 pixels: nothing scrolls sideways.
- A copy with Windows line endings on Linux: all tests pass. Not tested on Windows itself.
- The live site had the same files as `main`, except the build number and the newer monitor status.

## Not tested

A real phone, and a real alert issue of the monitor.
