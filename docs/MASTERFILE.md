# Grelle masterfile

Last updated: January 1, 2027
App version: `grelle-v27.01.01-0900` · Server version: `v26.12.29-1130`

**Read this file first before starting any new round. Update it at the end of every round.**

This repo is public. Never write passwords, PINs, API keys, private file IDs, email addresses, or anyone's real bills, balances, notes or schedules in this file, in the code, or in commit messages.

## Contents

1. [What Grelle is and how it is set up](#1-what-grelle-is-and-how-it-is-set-up)
2. [Features that work now (never remove these)](#2-features-that-work-now-never-remove-these)
3. [Rules and decisions](#3-rules-and-decisions)
4. [Bugs fixed, and how](#4-bugs-fixed-and-how)
5. [Pending and planned](#5-pending-and-planned)
6. [How to do a round](#6-how-to-do-a-round)
7. [Round log](#7-round-log)

---

## 1. What Grelle is and how it is set up

Grelle is a personal planner for one person, used mostly on an iPhone from the Home Screen. It keeps the calendar, bills, salary, savings, debts, chores, lists, notes and reviews in one place. It also works on tablets and computers.

| Part | Where it is | What it does |
|---|---|---|
| App | This repo, on GitHub Pages: https://cjpmaranan.github.io/grelle/ | Everything the user sees. One file, `index.html`, holds the page, styles and code. |
| Offline helper | `sw.js` in this repo | Opens the app with no signal, and shows notifications. |
| Server | `Server.gs` in the private Google Drive folder "Grelle" | Checks the PIN, reads and saves data, sends notifications and emails, finds pictures, stores photos. |
| Loader | `Code.gs` in Google Apps Script | Runs the newest `Server.gs` from Drive. If a new version is broken, it can use the last good copy for up to 6 hours. |
| Data | Private Google Sheet "Grelle Data" | The real data. Each phone also keeps a copy so it opens fast and works offline. |
| Photos | Private Google Drive folder | Day photos. |

### How updates go live

- **App:** push to `main`. Close and reopen the app once to get it. Change the version name in `sw.js` every time.
- **Server:** upload the new `Server.gs` to the Drive folder, then remove the old one. It is live in about 1 minute, with no redeploy.
- **Both changed:** server first, wait about 1 minute, then the app. The app may need something only the new server has.
- **Permissions changed** (`appsscript.json`): this is the only case where Christian must paste it in Apps Script, run `setup`, and deploy a new version.

### How saving works

- A change shows right away, is kept on the phone, then is sent to the Sheet in the background.
- If two phones changed things, Grelle merges them item by item instead of one replacing the other.
- Secrets live only in the server's private Script Properties: the PIN (stored scrambled, never as plain text), the notification keys, and the list of phones to notify.
- 5 wrong PINs lock the server for 15 minutes.

---

## 2. Features that work now (never remove these)

### On every screen
- [x] Five tabs: Today, Calendar, Salary, Funds, Others
- [x] Year switch for 2026 and 2027
- [x] **Search everything**: schedules, bills, holidays, photo days, marked days, notes, lists, chores, reviews, debts, salary, snapshots and settings. Finds names, dates, amounts and words inside notes, and ignores accents (ñ = n). Buttons for All, Past, Upcoming, Bills, Lists, Reviews and Money. Opens the exact place and highlights it. Keeps the last 5 searches on that phone.
- [x] Save status dot, pull down to sync, and Undo after deleting
- [x] Works offline and syncs when the signal is back
- [x] Can be added to the Home Screen with its own icon

### Today
- [x] Date card with past-due bills, what is due this week and days to payday
- [x] Daily words: verses, motivation, quotes and salawikain. Tap for another.
- [x] Strip of 7 days that **starts from today**
- [x] Up next: two weeks of bills, events, duties, leaves, holidays, to-dos and chores
- [x] Leave left: vacation and sick
- [x] Quick add for To-do and To buy

### Calendar
- [x] Month view, Monday to Sunday. The whole month fits on one phone screen, with equal boxes.
- [x] Year view
- [x] Entries: bill, event, reminder, duty, vacation leave, sick leave, with time and notes
- [x] Monthly bills as a series. An edit can apply to one month or the whole series.
- [x] Philippine holidays (can be hidden)
- [x] Day colors and symbols (top priority, travel, heart)
- [x] Day photos saved to Google Drive, with a full-screen viewer
- [x] Filter for what appears in the month boxes. Tapping a day still shows everything.
- [x] Tap a day to see its schedule, tap again to edit. Swipe to change month.
- [x] Monthly payables: due day, amount, paid or unpaid

### Salary
- [x] 15th and 30th pay for each month, bills for the month, and what is left
- [x] Salary vs bills chart. Tap a month for details.

### Funds
- [x] **Savings:** bank, e-wallet, cash and dollar balances, minus credit cards
- [x] Dated snapshots and a progress chart
- [x] **Debts:** people who owe the user. Partial payments, **+ Add to debt** with date and note, mark settled, history, and Undo

### Others
- [x] Notes with colors and pin
- [x] To-do with due dates
- [x] **Chores:** once, or every day, week or month. Ticking a repeating chore moves it to its next date.
- [x] To buy, To try, Places to visit, Favorites
- [x] Gratitude Log, with dates
- [x] **Reviews** for food, movies and hotels: 1 to 10 stars, comments, date and place, pictures from the internet, sort and filter
- [x] Link to the Karaoke app

### Notifications, security and backup
- [x] Phone notifications, even when the app is closed: a daily summary and a heads-up before timed entries. Includes bills, events, to-dos and chores.
- [x] Optional daily reminder email
- [x] Choice of hour and days ahead, and a test button
- [x] 4-digit PIN, changeable in Settings → Security
- [x] Optional Face ID, set on each phone. The PIN always works as the fallback.
- [x] Backup file, restore from backup, and CSV export

---

## 3. Rules and decisions

"Not stated" means Christian gave the rule without a reason. Do not invent one.

### How to work

| Rule | Reason |
|---|---|
| Never remove a working feature unless asked. | New work should add to what is there. |
| Do only what was asked. No extra screens, files or flows. | Extra changes had to be corrected more than once. |
| For UI/UX revamp rounds, make big, clear jumps. | Small steps felt too slow. |
| For an audit, fix what is found and repeat until a round finds nothing new. | It must be ready for real daily use. |
| When one thing is broken or slow, check the whole app for the same problem. | The same mistake is often in other places. |
| Never say something was tested on a real iPhone when it was not. | Claude can only test in a Chromium browser and a copy of the server. |

### How it is built

| Decision | Reason |
|---|---|
| App on GitHub Pages. No Netlify. | Christian wants it in his own GitHub, like his other apps. |
| Data in Google Sheets through Apps Script. | The data stays in his own Google account and is easy to open and check. |
| Server updates through the Drive loader. | Updates go live without redeploying each time. |
| Nothing private in the repo. | The repo is public. |
| The app starts empty. No sample bills in the code. | The repo is public, and a new phone gets the real data from the Sheet. |
| The repo history started fresh on Jan 1, 2027. | Privacy cleanup, approved by Christian. Past rounds are in the round log below. |
| The app and public files must never mention a default PIN. | Christian asked for it to be left out. Saying it would also weaken the lock. |
| `PIN_ON` must match in `index.html` and `Server.gs`. | If they differ, the app and server disagree about the lock. |

### How it looks and behaves

| Decision | Reason |
|---|---|
| Weeks run **Monday to Sunday**. | Sunday to Saturday was tried on Dec 28 and changed back on Dec 29, 2026. Reason not stated. |
| The 7-day strip on Today starts from today, not Monday. | It shows what is coming next. |
| The month fits one phone screen. Text may go down to 6.5px. | The user did not want to scroll, and was fine with smaller text. |
| Day boxes are all the same size. | So the calendar looks even. |
| Never split a word in the calendar. | The user saw "Immacu-late" and asked for whole words. |
| No legend under the calendar. | Christian asked to hide it. Colors are explained in the filter. |
| Light mode only. | Christian asked to remove dark mode. Reason not stated. |
| No greeting on Today. | Removed at Christian's request in the revamp. |
| The label is "Food", not "Food/Resto". | Christian found it clearer. |
| Chores are kept with the notes in the Sheet. | No new tab was needed, and older data still works. |
| Debts means people who owe the user. | That is how it was first built. The other direction has not been asked for yet. |

---

## 4. Bugs fixed, and how

Check this list before changing the same area.

### Data and saving

| Bug | Fix | Keep it fixed |
|---|---|---|
| Two phones could overwrite each other. | Changes are merged item by item, using the last synced copy as the base. | Never save by replacing everything. |
| With more than 1,000 rows, saving could wipe the Calendar sheet. | The server makes room first and writes safely. | Test with over 1,000 rows after any change to saving. |
| A chore could turn into a plain note if an old copy of the app saved it. | Chore ids start with `ch_`, and the app restores the type from that. | Keep the `ch_` prefix. |
| A row copied by hand in the Sheet shared an id with the original. | Repeated ids get their own new id on load. | Keep ids unique and plain. |
| Odd text in an id could run as code. | Ids are cleaned to plain characters, and text is escaped. | Always use `esc()` when showing user text. |
| Negative bills and salaries were accepted. | `cash()` makes the amount positive with 2 decimals. | Use `cash()` for money fields. |

### Speed

| Bug | Fix | Keep it fixed |
|---|---|---|
| Turning notifications off looked frozen, then changed suddenly. Other buttons were slow too. | The screen changes at once and the server work runs in the background. | Never make a button wait for the server unless it must. If so, show it is busy. |

### Calendar

| Bug | Fix | Keep it fixed |
|---|---|---|
| Day colors on weekends and today only showed after a tap. | The color rule is now stronger than the weekend and today rules. | Check colors on a weekday, a weekend and today. |
| Words were cut in the middle. | Hyphen splitting was removed and text shrinks to fit. | Check long holiday names on small phones. |
| The month title was cut off on small phones. | Smaller title on narrow screens. | Test at 320px and 360px wide. |

### Look and layout

| Bug | Fix | Keep it fixed |
|---|---|---|
| Big totals were cut off during the count-up animation. | Totals that nearly fill their box do not animate. | Test with very large amounts. |
| Some small text was too light to read. | Darker colors, at least 4.5 to 1 contrast. | Run the contrast check after color changes. |
| Long review names pushed the rating off the card. | The card can shrink and the name wraps. | Test with very long names. |
| The salary chart showed "₱200000k", and "₱1" twice when empty. | Millions show as M, and the scale has a minimum. | Test the chart empty and with very large pay. |
| Text boxes zoomed the iPhone screen. | Text boxes use 16px text or larger. | Never go below 16px in a text box. |

### Reviews

| Bug | Fix | Keep it fixed |
|---|---|---|
| The picture finder missed local places. | It now also uses map results and web picture search. | Test with a local restaurant and a small hotel. |

---

## 5. Pending and planned

### To check on a real iPhone
- [x] Notifications arrive (confirmed by a screenshot on Dec 29, 2026)
- [ ] Face ID unlocks after the app was closed for a while
- [ ] A day photo saves to Drive
- [ ] Find picture works in Reviews
- [ ] A chore and an added debt both save
- [ ] The keyboard opens at once in Search

### Needed later
- [ ] **Add 2028 before the end of 2027.** The app covers 2026 and 2027 only. Change `YEARS` in both `index.html` and `Server.gs`, and check the salary tables.

### Waiting for a decision
- [ ] Debts the user owes to others. Asked on Dec 29, 2026, no answer yet.

### Known limits
- Repeating bills are monthly only.
- "Reset everything" now gives an empty planner, so a backup first is important.
- One data mismatch appeared once in a random-tap test on Dec 28, 2026, before that round's fixes. It did not come back and the cause was not found. Watch for it.
- The test scripts and `Server.gs` are not in this repo.

---

## 6. How to do a round

1. Read this file.
2. Check that the live app, this repo and the working copy match.
3. Do only what was asked. Keep everything in section 2 working.
4. Test what changed, then the main flows, on a small phone, a normal phone, a tablet and a desktop.
5. Look for the same problem in other parts of the app.
6. Change the version in `sw.js`, and `CODE_VERSION` if the server changed.
7. Update this file: date, versions, features, decisions, bugs, pending items and the round log.
8. Check that nothing private is in the files or the commit message.
9. Publish: server first if it changed, then the app and this file together.
10. Tell Christian what changed, what was tested, and what was not.

---

## 7. Round log

Newest first.

| Date | What changed |
|---|---|
| Jan 1, 2027 | Privacy cleanup: the app starts empty, and the repo history started fresh. |
| Jan 1, 2027 | Added this masterfile. |
| Dec 29, 2026 | Search everything. |
| Dec 29, 2026 | Weeks back to Monday to Sunday. |
| Dec 29, 2026 | Chores, and adding to an existing debt. |
| Dec 28, 2026 | Weeks changed to Sunday to Saturday (changed back the next day). |
| Dec 28, 2026 | Launch audit: readable text, small-phone fixes, safer data. |
| Dec 27, 2026 | Instant buttons. Day colors show on weekends and today. |
| Dec 26, 2026 | Light mode only. PIN back on. Phone notifications. Face ID. |
| Dec 25, 2026 | Full audit: two-phone merge, safe Sheet saving, Undo and form fixes. |
| Dec 22, 2026 | Local places and web pictures in Reviews. Calendar filter. Day photos. |
| Dec 20 to 21, 2026 | Reviews. Calendar words stay whole. |
| Dec 18, 2026 | Revamp rounds, one-screen calendar, daily words, salary chart, backup list, Gratitude Log, Karaoke link, touch audit. |
| Dec 16 to 17, 2026 | First version on GitHub, first quality check, Grelle 2.0 design. |
