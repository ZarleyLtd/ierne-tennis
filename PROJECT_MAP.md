# Ierne Tennis project map

## Goal

A light, static site for the tennis section of the club: leagues, knockouts, double-eliminators and ladders, in singles, doubles and mixed doubles. Players enter their own scores from their phones; approvers and admins check them.

## Folders

- `/` — the pages: `index`, `standings`, `ladder`, `fixtures`, `results`, `rules`, `feedback` (Reports), `404` and the `admin-*` pages.
- `/components/` — header, footer and scripts, copied into every page.
- `/assets/css/` — `style.css` (theme), `tennis.css` (tennis UI), `fixture-features.css` (result dialog), `admin-panel.css`, `feedback.css` (the report button and Reports page), plus the synced shared UI and feedback styles.
- `/assets/js/` — config → utils → components → pages → `main.js`. See `assets/js/README.md`.
- `/assets/images/` — the Ierne crest and the original court artwork.
- `/assets/icons/` — app icons (crest on court green).
- `/supabase/` — the schema migration and the `ierne-tennis-api` Edge Function.
- `/scripts/` — `smoke-test.mjs`, an end-to-end check of the live API.
- `/docs/` — `SPEC.md` (product spec), `SUPABASE_SETUP.md` (backend runbook and API), `UI_CONTEXTUAL_HELP.md`, `UI_BRIEF_MESSAGE.md`, `plans/`.

## Pages

| Page | Shows |
|---|---|
| Home | A carousel of the current competitions: league leaders, knockout draws, ladder top five. |
| Standings | League tables (shown when a league is on show). |
| Ladder | Ladder positions, records and challenges (shown when a ladder is on show). |
| Fixtures | Matches to play; the V button opens the set-by-set score form. |
| Results | Scores as set lines; editable while the rules allow. |
| Rules | Club rules plus each current competition's format and points. |
| Manage Comps | Type, singles or doubles, match format, points, ladder rules, groups, pairs and entrants. |
| Manage Players | Players, gender for mixed doubles, active flag, pairs and comps. |
| Manage Fixtures | Generate or edit fixtures; list and cancel ladder challenges. |
| Accounts | Invites (for a player or a non-player account) and reset codes, sent as links; admin / approver rights. |
| Reports | Bugs and ideas sent with the report button, their status and replies. Admin accounts only. |

## Page to files (for reviewing feedback reports)

A report's `page` is the page's `body[data-page]`. Each page is `<data-page>.html` (`home` is `index.html`, `error` is `404.html`, `admin-comps` is `admin-competitions.html`) with its module in `assets/js/pages/` (`index.js`, `standings.js`, `ladder.js`, `fixtures.js`, `results.js`, `admin-*.js`, `feedback.js`; Rules is `RulesPage` in `ladder.js`), routed by `assets/js/main.js`. Shared pieces: menu and footer in `components/`, sign-in and registration in `utils/player-session.js`, Admin Mode in `utils/admin-mode.js`, result entry in `pages/fixtures.js`, `components/result-slip-upload.js` and `utils/tennis-score.js`, brackets in `utils/knockout-bracket.js` and `utils/knockout-rounds.js`, standings in `components/league-standings.js`, the now-showing competition in `utils/current-competition.js` and `utils/nav-competition.js`. Server: `supabase/functions/ierne-tennis-api/index.ts` (reports in `feedback.ts`, accounts in `accounts.ts`, scoring in `scoring.ts`, brackets in `brackets.ts`, the ladder in `ladder.ts`).

## Changing the backend

Edit only `assets/js/config/app-config.js`. For schema or API changes, see `docs/SUPABASE_SETUP.md`.

## Out of bounds

- No JS frameworks and no build step.
- No absolute paths, `localhost` URLs or drive letters in shipped files.
- No duplicated JS: shared logic goes in `utils/` or `components/`.
