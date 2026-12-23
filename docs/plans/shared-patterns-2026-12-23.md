# Shared patterns: review and plan

Status: **built** on branch `shared-patterns`, 23 Dec 2026; not merged. Still to do: the phone tests (item 1 step 11, the account tests below) and `node scripts/smoke-test.mjs`, which needs `IERNE_TENNIS_ADMIN_SECRET`.

**As built:**

- Migrations `20261223192816_ierne_tennis_feedback_reports` and `20261223193431_ierne_tennis_invites_player_and_non_player_accounts` are applied with MCP `apply_migration` and recorded. `ierne-tennis-api` is deployed with both.
- Until this branch is merged, the live Accounts page can't make invites, because the server now wants a player or Non-player. Register on `main` still works: the server ignores its `playerId`.
- `cursor-sites-shared` branch `ierne-tennis-feedback-target` adds `ierne-tennis` to `$feedbackTargets`. The three client files were copied for this app alone, the way `Copy-Utf8File` does, so the other apps' working trees were not touched.
- Accounts were ported from CrossGunsSnooker (plans A and D) without its Delete account and Link to player, which are not in this plan. Tennis refuses `wo:`, `lo:` and `bye` as invite players. The menu keeps its Sign out item; the nickname chip opens the account menu.
- The code dialog's code box and link field had white backgrounds in dark mode (the same in CrossGuns); `admin-panel.css` fixes them here.
- `dialog:modal { margin: auto; }` (in `tennis.css`, from CrossGuns) now centres every modal dialog. The theme's reset had taken that margin away.
- Tested:
  - The deployed function: `listFeedback`, `previewInvite`, `changePassword`, `connect` and `issueInvite` give the expected refusals without a session or admin.
  - Headless Edge against the live API: the invite and reset links open the right form filled in, and the invite preview answers.
  - Headless Edge with the API stubbed: the Accounts page (player picker without placeholders or claimed players, the non-player fields, the invite code dialog), the account menu, Change password, and the Reports page with its delete confirmation over the report.
  - Not yet tested: a real report, a real invite, registration, a reset or a password change against the live database.

This plan checks ierne-tennis against every `jp-*` shared pattern in `cursor-sites-shared`, using the specs in `ui/`, `installable-app/`, `account/`, `supabase/`, `jp-logo/` and `feedback/`. The synced UI patterns are all in place. The two gaps are feedback reports, which this app never got, and the newer parts of the account pattern.

Both have a ready recipe:

- **Feedback reports:** port from ierne-snooker, the app this was forked from. It has the same account shape and the same Edge Function layout.
- **Accounts:** follow CrossGunsSnooker's built plan `../CrossGunsSnooker/docs/plans/accounts-invites-and-feedback.md`, part A. ierne-snooker's own plan (`../ierne-snooker/docs/plans/shared-patterns-2026-12-23.md`, item 3) does the same work, so build the two together or copy whichever is done first.

Keep every storage key, event and cache name prefixed `ierneTennis` / `ierne-tennis-` (same-origin isolation, `CLAUDE.md`).

## Where the app stands

| Pattern | State | Notes |
|---|---|---|
| Brief message | Done | Synced; on every page |
| Confirm dialog | Done, one leftover | Synced; no `window.confirm`. `FixturesPage.confirmClearingResult` still closes the result dialog first, a workaround the shared dialog no longer needs (item 4) |
| Working indicator | Done | Synced; on every page |
| Contextual help | Done | **?** on every page; no feedback keys yet (part of item 1) |
| Installable app | Done, one gap | No `assets/icons/icon.svg`; pages use `favicon-32.png` as the tab icon (item 5) |
| User account | **Partly** | Connect, Register, Reset, sign out, admin and approver roles work. Missing: invite tied to a player (Register still has a "You are" picker), invite preview, code dialog and message, `?invite=` / `?reset=` links, Change password, non-player accounts. The help catalog says "handle" (item 2) |
| Shared Supabase | Done, one nuance | `CLAUDE.md` says never `db push`. Its fallback, `supabase db query --linked -f`, runs the SQL without recording it in the migration history (item 6) |
| JP logo | Done | |
| Feedback reports | **Missing** | No table, server actions, client files, config, Reports page or `CLAUDE.md` section (item 1) |

## Decisions for you

Decided 2026-12-23:

1. **Who may send reports?** Admin accounts only (signed in with a nickname), not the Admin Mode secret, the same as ierne-snooker and CrossGuns.
2. **Invites tied to a player?** Yes, as in CrossGuns: the admin picks the player and Register loses its picker.
3. **Non-player accounts?** Yes: an invite with no player makes an Approver or Admin account for committee members who don't play.

## Plan

### 1. Feedback reports (large)

Follow the `jp-feedback-report` skill, porting from ierne-snooker:

1. **Table and bucket:** copy `cursor-sites-shared/feedback/server/feedback-reports.sql` and fill in schema `ierne_tennis`, app `ierne-tennis`, bucket `ierne-tennis-feedback`, no tenant, and `account_id` → `ierne_tennis.accounts`. Create it with `supabase migration new ierne_tennis_feedback_reports`, apply it with MCP `apply_migration` on `yzyipxvlsoxfphwobfkb`, and rename the local file to the recorded version. Never `db push`.
2. **Server:** copy `ierne-snooker/supabase/functions/ierne-api/feedback.ts` (newer than the canonical `cursor-sites-shared/feedback/server/feedback.ts` and the same account shape; it exposes one `dispatchFeedback`) to `supabase/functions/ierne-tennis-api/feedback.ts`, retargeted to the schema, the bucket and this function's storage client (the result-slip code already has one). `mayReport()` is `actor.isAdmin` (decision 1). Route `submitFeedback`, `listFeedback`, `getFeedback`, `setFeedbackStatus`, `editFeedback` and `deleteFeedback` to `dispatchFeedback` in `index.ts`, document them in `docs/SUPABASE_SETUP.md`, deploy with `supabase functions deploy ierne-tennis-api --no-verify-jwt --use-api`, and test with a real report.
3. **Client files:** add `ierne-tennis` to `$feedbackTargets` in `cursor-sites-shared/scripts/sync-ui.ps1`, run it and commit in `cursor-sites-shared`.
4. **Config:** copy ierne-snooker's `assets/js/config/feedback-config.js`, retargeted: `cachePrefix: 'ierne-tennis-shell-'`, this app's session event and storage keys, and `ui` mapped onto this app's dialog classes.
5. **Every page:** the two stylesheets in the head; `feedback-config.js` after `app-config.js`; `feedback-report.js` with the components. Edit `components/scripts.html` first, then paste into every page.
6. **Theme:** copy ierne-snooker's `assets/css/feedback.css` with this app's colours.
7. **Reports page:** `feedback.html` plus `assets/js/pages/feedback.js`, ported from ierne-snooker (status filter and counts, Review section, edit, two pens, Attach a picture, delete while *new*). Use the shared `ConfirmDialog` for delete. Add **Reports** to the menu for admin accounts, and a route in `main.js`.
8. **Help:** add the spec's keys (`chrome.feedback`, `feedback.kind`, `feedback.description`, `feedback.screenshot`, `feedback.attach`, `feedback.includeText`, `feedback.includeFields`, `feedback.details`, `feedback.send`, `feedback.yourReports`, `feedback.mark`, `feedback.edit`, `feedback.markSent`) and a `feedback` page entry.
9. **Cache:** add the new files (including `assets/js/vendor/modern-screenshot.js`) and `feedback.html` to `SHELL` in `sw.js` and bump `CACHE` (currently `ierne-tennis-shell-v9`).
10. **Docs:** add a **Feedback reports** section to `CLAUDE.md` (copy ierne-snooker's, retargeted), update `PROJECT_MAP.md` with *Page to files*, and add `.feedback/` to `.gitignore`.
11. **Test** on a phone: the button shows only for admin accounts; the screenshot matches the screen, including a sideways-scrolled bracket and the sticky header; a report sends, appears on Reports, and its pictures open.

### 2. Accounts up to the spec (large)

Same steps as ierne-snooker's item 3 (CrossGuns plan A), retargeted to `ierne_tennis`, `ierne-tennis-api` and the `ierneTennis` keys:

- **Server:** `issueInvite` names the player (decision 2); add `previewInvite` (no sign-in, rate-limited) and `changePassword` (needs a session, rate-limited, revokes the other sessions). A reset gives one error for a wrong nickname or code, and ends the other sessions. Deploy.
- **Admin:** make an invite for a player on `admin-accounts.html`. A new `components/code-dialog.js`, copied from CrossGuns and retargeted to "Ierne Tennis", replaces the inline Copy and code-only Share in `admin-accounts.js`.
- **Links:** `?invite=<code>` and `?reset=<code>&handle=<nickname>` on `index.html` open the forms filled in.
- **Account dialog:** Change password, Switch account, Sign out.
- **Wording:** "nickname", never "handle", in every user-facing label, message and help entry (`grep -i handle`): `help-catalog.js` (including the `sheet.handle` entry), `player-session.js`'s Connect and Register forms, `admin-accounts.html` and `admin-accounts.js`. Rewrite `sheet.registerLink` and drop `sheet.playerPick`, which describe the picker.
- **Non-player accounts:** (decision 3) an invite may have no player and a role (Approver or Admin); Register then makes an account with no player.
- Update `docs/SUPABASE_SETUP.md`, `CLAUDE.md`, `PROJECT_MAP.md` and the `sw.js` cache.

### 3. Order

Do item 1 before item 2: it is self-contained, and its review cycle is useful while item 2 is built.

### 4. Drop the confirm workaround (small)

The shared confirm dialog now mounts inside the topmost open modal `<dialog>` (`CONFIRM_DIALOG.md`, "Behaviour" step 2).

- In `assets/js/pages/fixtures.js`, `confirmClearingResult` (around lines 1001 to 1022) can ask from inside the result dialog. Remove the close, the reopen, the comment above the function and `_slipSuppressDiscardOnClose` (set only there, read only in the dialog's close handler at line 642). Test: clear a result, cancel, and check the dialog and any pending slip photo are still there.
- Remove the sentence "The confirm overlay cannot sit above a modal `<dialog>`…" from `CLAUDE.md`'s **Shared UI** paragraph.
- Bump the `sw.js` cache.

### 5. SVG tab icon (small)

The installable spec gives each app `assets/icons/icon.svg` with a full-bleed background, used as the tab icon. Make one from the app's mark (the same art as `icon-192.png`), add `<link rel="icon" href="assets/icons/icon.svg" type="image/svg+xml" />` to every page next to the PNG, and add it to the shell.

### 6. Migration fallback (small)

`CLAUDE.md:14` and `docs/SUPABASE_SETUP.md:36` offer `supabase db query --linked -f <file>` when MCP is unavailable. Replace that with the `jp-shared-supabase` rule: ask the user to run the identical SQL in the Supabase SQL editor.

### 7. Housekeeping (small)

- `git status` shows `assets/icons/jpLogo-animated.svg` and `assets/js/utils/working-indicator.js` as modified. Only their line endings differ from the shared copies. Commit them with the next sync, or restore them.
- Add `docs/UI_BRIEF_MESSAGE.md`, a few lines linking to the canonical spec, as `CONVENTIONS.md` asks. (`docs/UI_CONTEXTUAL_HELP.md` already exists.)

## Checked and fine

- No `window.confirm`; `WorkingIndicator` is used for slow writes.
- `sw.js` precaches all the shared files.
