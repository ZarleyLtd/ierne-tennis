-- Accounts up to the shared pattern (docs/plans/shared-patterns-2026-12-23.md, item 2).
-- 1. A registration invite names the player it registers; Register no longer has a player picker.
-- 2. Non-player accounts: a register invite with no player makes an account with no player, with the
--    invite's grant_role (approver, admin or none). Checked 23 Dec 2026: no unused register invite exists,
--    so no old invite is caught by this.

alter table ierne_tennis.invites
  add column if not exists player_id text null;

alter table ierne_tennis.invites
  drop constraint if exists invites_player_fk;

alter table ierne_tennis.invites
  add constraint invites_player_fk
  foreign key (player_id)
  references ierne_tennis.players (player_id)
  on update cascade on delete cascade;

create index if not exists idx_invites_player_pending
  on ierne_tennis.invites (player_id)
  where used_at is null and purpose = 'register';

comment on column ierne_tennis.invites.player_id is
  'For purpose = register: the player this invite registers, or null for a non-player account. Null on reset codes.';

alter table ierne_tennis.accounts alter column player_id drop not null;
-- accounts_player_unique stays: a unique constraint allows many nulls.

alter table ierne_tennis.invites add column if not exists grant_role text;
alter table ierne_tennis.invites drop constraint if exists invites_grant_role_check;
alter table ierne_tennis.invites add constraint invites_grant_role_check
  check (grant_role is null or grant_role in ('approver', 'admin'));

comment on column ierne_tennis.invites.grant_role is
  'For a non-player register invite: the role the new account gets (approver or admin), or null for none.';
