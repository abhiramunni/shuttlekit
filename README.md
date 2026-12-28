# ShuttleKit — Badminton, Scored & Strung Right

A single-file, no-signup badminton companion for club players: a proper rally scorer, string-tension and shuttle-speed guidance, a fair court-bill splitter, a kit-bag log, footwork drills, a match-day checklist and a rules quiz.

**Live:** https://abhiramunni.github.io/shuttlekit/

## What it does
- **Match scorer** — best of three to 21, win by 2, cap at 30, serve tracking, undo, editable names, saved results.
- **Racket lab** — tension by level and style (with a frame-maximum warning), racket weight class, balance, grip note, and a restring due date from your sessions per week.
- **Shuttle speed** — speed number from hall temperature and altitude, with city presets (Bengaluru, Kochi, Delhi winter, Ooty) and the underarm clear test explained.
- **Court split** — court hire plus shuttles used, rounded up per player, copy-ready message for the group chat.
- **Kit bag** — item log with prices and total; sample items removable.
- **Drills** — six footwork drills with a one-minute timer and saved rounds.
- **Match-day checklist, rules quiz (6 questions), plain-words guides.**

## Design
Warm editorial palette (ivory paper, espresso ink, bronze/amber/terracotta), Fraunces + Inter, cinematic shuttlecock-arc intro with tap-to-skip (quick on return), Ken Burns photography, sticky scoreboard rail layout, plain-language helpers throughout.

## Tech
One self-contained `index.html` (plus two photos). No backend, no signup, no tracking. Everything saves in `localStorage` (`shuttlekit_v1`) on your device only. Works offline after first load apart from fonts/photos.

## QA
Headless jsdom test suite (`qa-test.js`) covering tension maths, shuttle-speed bands, split rounding, scorer deuce/cap rules, kit totals, checklist, drills and quiz. `node --check` clean, zero uncaught JS errors, no pictographic emoji.

## Note
Tension and shuttle-speed advice is a starting point, not a substitute for your stringer or coach. Always respect the maximum tension printed on your frame.

MIT licensed.
