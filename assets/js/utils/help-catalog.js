/**
 * Contextual-help copy for ierne-tennis.
 * Pages are keyed by body[data-page]. Topics are keyed by data-help.
 * Copy describes the feature, never a particular player, match, or score.
 */
window.IerneHelpCatalog = {
  pages: {
    home: {
      title: 'Home',
      body: 'The competitions running now. Arrows move between them. A league card shows who leads each group, a knockout card shows the draw, and a ladder card shows the top five.'
    },
    standings: {
      title: 'Standings',
      body: 'League tables for the league on show. Ranking is by points, then set difference, then game difference, then head-to-head between the tied entrants.'
    },
    ladder: {
      title: 'Ladder',
      body: 'Everyone on the ladder in order. Challenge someone a few places above you; win and you take their place. Open challenges show who is playing whom and the date to play by.'
    },
    fixtures: {
      title: 'Fixtures',
      body: 'Matches still to play, or still waiting for approval, in the competition named under the title. A V button opens the score form when you are allowed to enter that match.'
    },
    results: {
      title: 'Results',
      body: 'Scores already entered, set by set, for the competition on show. A score you can still change is a button.'
    },
    rules: {
      title: 'Rules',
      body: 'Club rules, plus the match format and points for each competition running now.'
    },
    error: {
      title: 'Page not found',
      body: 'This address does not match a page. Go home, or open another page from the menu.'
    },
    'admin-comps': {
      title: 'Manage comps',
      body: 'Create leagues, knockouts, double-eliminators and ladders. Set singles or doubles, the match format, league points, groups and entrants. Unlock Admin Mode from the menu first.'
    },
    'admin-players': {
      title: 'Manage players',
      body: 'Add a player, or open one to edit their name, gender and active flag. Unlock Admin Mode from the menu first.'
    },
    'admin-player': {
      title: 'Edit player',
      body: 'Change this player’s details and see the doubles pairs and comps they are in. Unlock Admin Mode from the menu first.'
    },
    'admin-fixtures': {
      title: 'Manage fixtures',
      body: 'Pick a comp, then generate its fixtures, add a match, or tap V to edit one. Ladder comps list their challenges here. Unlock Admin Mode from the menu first.'
    },
    'admin-accounts': {
      title: 'Accounts',
      body: 'Make an invite for a player, or for an account that is not a player, send it as a link, revoke unused invites and reset codes, and manage who is an admin or an approver. Unlock Admin Mode from the menu first.'
    },
    feedback: {
      title: 'Reports',
      body: 'Bugs and ideas sent with the report button. You see your own and what has happened to them. An admin account sees every report, reads what was captured with it, and sets its status. Connect from the menu first.'
    }
  },

  topics: {
    // ---------- Header, menu and footer ----------
    'chrome.logo': { title: 'Home', body: 'The club crest. Goes to the home page.' },
    'chrome.menu': { title: 'Menu', body: 'Opens the list of pages. On a wide screen the same links stay in the header.' },
    'chrome.navHome': { title: 'Home', body: 'Opens the home page and its competition cards.' },
    'chrome.navStandings': { title: 'Standings', body: 'Opens the league tables. Shown while a league is the competition on show.' },
    'chrome.navLadder': { title: 'Ladder', body: 'Opens the ladder. Shown while a ladder is the competition on show.' },
    'chrome.navFixtures': { title: 'Fixtures', body: 'Opens the matches still to play in the competition on show.' },
    'chrome.navResults': { title: 'Results', body: 'Opens the scores already entered in the competition on show.' },
    'chrome.navRules': { title: 'Rules', body: 'Opens the club rules and each competition’s format.' },
    'chrome.navManageComps': { title: 'Manage comps', body: 'Opens the admin screen for competitions, groups and entrants. Shown only while Admin Mode is unlocked.' },
    'chrome.navManagePlayers': { title: 'Manage players', body: 'Opens the admin list of players. Shown only while Admin Mode is unlocked.' },
    'chrome.navManageFixtures': { title: 'Manage fixtures', body: 'Opens the admin list of matches. Shown only while Admin Mode is unlocked.' },
    'chrome.navAccounts': { title: 'Accounts', body: 'Opens invites, reset codes and accounts. Shown only while Admin Mode is unlocked.' },
    'chrome.connect': { title: 'Connect', body: 'Opens sign-in. Use the nickname and password you chose when you registered. From there you can register with an invite, or reset a password with a code from an admin.' },
    'chrome.account': { title: 'Your account', body: 'The nickname you are connected as. Tap it to change your password, switch account or sign out. Signing in lets a player enter their own scores and make ladder challenges, and shows admin tools when the account is an admin.' },
    'chrome.signOut': { title: 'Sign out', body: 'Signs this device out. You can still read everything without signing in.' },
    'chrome.adminToggle': { title: 'Admin Mode', body: 'Unlocks or locks the manage pages with the club admin secret. Admin accounts do not need the secret while signed in.' },
    'chrome.close': { title: 'Close', body: 'Closes this panel without saving.' },
    'chrome.compName': { title: 'Competition', body: 'The competition on show. Change it with the arrows on the home page.' },
    'chrome.groupFilter': { title: 'Group filter', body: 'Shows one group only. Tap the selected group again to show every group.' },
    'chrome.backToTop': { title: 'Back to top', body: 'Scrolls to the top of the page.' },
    'chrome.credit': { title: 'Created by JP', body: 'Who made this site. Tap the JP logo to watch it come apart into a J and a P and fold back together.' },
    'error.home': { title: 'Go home', body: 'Leaves this missing page and opens the home page.' },

    // ---------- Home ----------
    'home.prev': { title: 'Previous competition', body: 'Moves to the previous competition running now. The title and the card both change.' },
    'home.next': { title: 'Next competition', body: 'Moves to the next competition running now. The title and the card both change.' },
    'home.title': { title: 'Competition name', body: 'The competition in view. Fixtures, results, standings and the ladder follow this choice.' },
    'home.carousel': { title: 'Competition card', body: 'League leaders, a knockout draw, or the top of a ladder, depending on the competition. Use the arrows to change competition.' },
    'home.card': { title: 'Competition card', body: 'Leaders for a league, the draw for a knockout or double-eliminator, or the top five of a ladder.' },

    // ---------- Brackets ----------
    'bracket.prev': { title: 'Earlier round', body: 'Shows the previous round of this draw.' },
    'bracket.next': { title: 'Later round', body: 'Shows the next round of this draw.' },
    'bracket.stage': { title: 'Round', body: 'The round currently drawn. The arrows move to the rounds before and after it.' },
    'bracket.match': { title: 'Match', body: 'One match in this round. Each line shows a player or pair and the games they won in each set.' },

    // ---------- Standings ----------
    'leagues.group': { title: 'Group table', body: 'Standings for one group: played, won, lost, set difference, game difference and points.' },
    'leagues.row': { title: 'Table row', body: 'One player or pair. A row marked with an asterisk includes a score still waiting for approval; it already counts.' },
    'leagues.pending': { title: 'Pending results', body: 'At least one score in this table has been entered by a player and not approved yet. It still counts.' },
    'leagues.points': { title: 'Points', body: 'How this league awards points. Each competition can use its own scheme.' },

    // ---------- Ladder ----------
    'ladder.list': { title: 'Ladder', body: 'Everyone on the ladder, top first, with their wins and losses in ladder matches.' },
    'ladder.row': { title: 'Ladder place', body: 'A position, the player or pair in it, and any open challenge they are part of.' },
    'ladder.rules': { title: 'Ladder rules', body: 'How far up you may challenge and how long a challenge stays open. These are set for each ladder.' },
    'ladder.challenge': { title: 'Challenge', body: 'Challenges this player or pair. The match appears on the Fixtures page; win it and you take their place.' },
    'ladder.open': { title: 'Open challenge', body: 'A challenge waiting to be played, with the date to play by. Each entrant can be in one open challenge at a time.' },
    'ladder.challenges': { title: 'Open challenges', body: 'Ladder matches waiting to be played. Either side can enter the score after playing.' },
    'ladder.playBy': { title: 'Play by', body: 'The last day to play this challenge.' },
    'ladder.cancel': { title: 'Cancel challenge', body: 'Removes a challenge that has not been played. Nobody moves on the ladder.' },
    'ladder.adminRecord': { title: 'Record a challenge', body: 'Admins can record a challenge for any two entrants, for example one agreed in person.' },

    // ---------- Fixtures and results ----------
    'fixtures.week': { title: 'Round', body: 'Matches grouped by league week or by knockout round.' },
    'fixtures.match': { title: 'Match', body: 'The two players or pairs due to play. A V button means you can enter the score.' },
    'fixtures.enter': { title: 'Enter score', body: 'Opens the score form for this match. Players in the match, approvers and admins can use it.' },
    'fixtures.closed': { title: 'Match', body: 'You cannot enter this score: sign in as a player in the match, or wait until both sides of a knockout match are known.' },
    'results.score': { title: 'Score', body: 'The set scores, from the left-hand side’s view. Tap to edit while you still can.' },
    'results.scoreStatic': { title: 'Score', body: 'The set scores, from the left-hand side’s view. A number in brackets after 7-6 is the loser’s tiebreak points; [10-8] is a match tiebreak.' },

    // ---------- Result form ----------
    'result.dialog': { title: 'Score form', body: 'Enter the games in each set until one side wins the match, then Save.' },
    'result.date': { title: 'Match date', body: 'The day the match was played. Type it, or use the calendar button.' },
    'result.datePicker': { title: 'Calendar', body: 'Picks the match date from a calendar.' },
    'result.format': { title: 'Match format', body: 'How many sets this match is played over and how the deciding set is played.' },
    'result.sets': { title: 'Set scores', body: 'Tap the ball to add a game and the minus to remove one. The next set appears when a set is finished. A match tiebreak is scored in points to 10.' },
    'result.tiebreak': { title: 'Tiebreak points', body: 'Optional. The points in the tiebreak that decided a 7-6 set.' },
    'result.clear': { title: 'Clear result', body: 'Removes this score so the match shows as unplayed. You are asked to confirm first. In a knockout, a result stays once a player has played a later round (the score can still be corrected if the winner stays the same): clear that later result first.' },
    'result.save': { title: 'Save', body: 'Saves the score. A player’s score waits for approval; an approver’s or admin’s is approved at once.' },
    'result.cancel': { title: 'Cancel', body: 'Closes the form without saving.' },
    'result.approve': { title: 'Approve', body: 'Approves a score that a player entered. Only approvers and admins see this.' },
    'result.slip': { title: 'Score card photo', body: 'Adds an optional photo of the score card. Only people who can edit this result can see it.' },
    'result.slipTake': { title: 'Take photo', body: 'Opens the camera to photograph the score card.' },
    'result.slipGallery': { title: 'Choose photo', body: 'Picks an existing photo of the score card.' },
    'result.slipPhoto': { title: 'Photo', body: 'The score card photo for this match.' },
    'result.slipReplace': { title: 'Replace photo', body: 'Swaps the score card photo for a new one.' },
    'result.slipRemove': { title: 'Remove photo', body: 'Deletes the score card photo.' },
    'result.slipCancel': { title: 'Cancel', body: 'Closes the photo options.' },

    // ---------- Rules ----------
    'rules.body': { title: 'Rules', body: 'The club’s tennis rules and how results are entered.' },
    'rules.comp': { title: 'Competition format', body: 'The type, singles or doubles, match format and points for a competition running now.' },

    // ---------- Sign-in sheet ----------
    'sheet.connect': { title: 'Connect', body: 'Signs in with your nickname and password. A signed-in player can enter their own scores and make ladder challenges. An admin account also unlocks the manage pages.' },
    'sheet.registerLink': { title: 'Register with an invite code', body: 'Opens Register. You need a one-time invite from an admin; it already says which player you are.' },
    'sheet.handle': { title: 'Nickname', body: 'The name you sign in with, which others can see. It is 3 to 20 letters or digits, and it is not the same thing as the player name on the tables.' },
    'sheet.password': { title: 'Password', body: 'The password for this nickname. It must be at least 8 characters.' },
    'sheet.connectSubmit': { title: 'Connect', body: 'Signs in. A wrong nickname or password stays on this panel with the reason.' },
    'sheet.forgot': { title: 'Forgot password?', body: 'Opens Reset password. Ask an admin for a one-time reset code first; they can send you a link that fills it in.' },
    'sheet.register': { title: 'Register', body: 'Creates your account from a one-time invite, a nickname and a password. The invite names the player the account is for (or makes an account that is not a player, such as an approver), works once and lasts 30 days.' },
    'sheet.regCode': { title: 'Invite code', body: 'The one-time code from your invite. The link in the invite fills it in for you. It works once and lasts 30 days.' },
    'sheet.registerSubmit': { title: 'Register', body: 'Creates the account and connects you when the invite, nickname and password are all accepted.' },
    'sheet.reset': { title: 'Reset password', body: 'Sets a new password for a nickname, using a one-time code an admin made. The code lasts 24 hours and works once. Afterwards you are connected, and any other device is signed out.' },
    'sheet.resetCode': { title: 'Reset code', body: 'The one-time code an admin made for you. The link they send fills it in. It lasts 24 hours and cannot be used twice.' },
    'sheet.resetSubmit': { title: 'Reset', body: 'Saves the new password and connects you with it.' },
    'sheet.secret': { title: 'Admin secret', body: 'The club admin secret. It unlocks the manage pages on this device for 24 hours.' },
    'sheet.unlock': { title: 'Unlock Admin Mode', body: 'Turns on the manage pages for this browser tab.' },
    'sheet.unlockSubmit': { title: 'Unlock', body: 'Checks the secret and unlocks Admin Mode.' },
    'sheet.cancel': { title: 'Cancel', body: 'Closes this panel.' },
    'sheet.confirm': { title: 'Confirm', body: 'Choose whether to go ahead.' },

    // ---------- Manage comps ----------
    'adminComps.add': { title: 'Add comp', body: 'Starts a new competition.' },
    'adminComps.list': { title: 'Comps', body: 'Every competition, newest first. Current ones are highlighted. Tap one to edit it.' },
    'adminComps.row': { title: 'Comp', body: 'Opens this competition’s settings, groups and entrants.' },
    'adminComps.dialog': { title: 'Comp settings', body: 'Name, type, singles or doubles, match format and points. Save first, then add groups and entrants.' },
    'adminComps.name': { title: 'Name', body: 'The name shown on every page, for example “Summer League 2026”.' },
    'adminComps.type': { title: 'Type', body: 'League (groups and tables), knockout, double-eliminator, or ladder. Locked once entrants are added.' },
    'adminComps.format': { title: 'Format', body: 'Singles are entered by players. Doubles and mixed doubles are entered by pairs. Locked once entrants are added.' },
    'adminComps.current': { title: 'Current', body: 'Current competitions appear on the home page and drive the public pages. Several can be current at once.' },
    'adminComps.matchFormat': { title: 'Match format', body: 'The default for every match in this comp: number of sets, games per set, and whether the deciding set is a match tiebreak. Single fixtures can be changed on Manage Fixtures.' },
    'adminComps.points': { title: 'League points', body: 'Points for a win and a loss, a bonus for losing but winning a set, and points per set won. Pick a preset or set your own.' },
    'adminComps.ladder': { title: 'Ladder rules', body: 'How many places above themselves a player may challenge, and how many days a challenge stays open.' },
    'adminComps.ladderOrder': { title: 'Starting order', body: 'The ladder before any matches. Results are replayed from this order, so changing it changes current positions.' },
    'adminComps.pairs': { title: 'Make a pair', body: 'Doubles entrants are pairs. Make a pair once, then tick it in any doubles comp.' },
    'adminComps.players': { title: 'Entrants', body: 'Tick the players or pairs in this comp. Saved with Save Comp.' },
    'adminComps.addGroup': { title: 'Add group', body: 'Adds a group to this league. Each group plays its own round robin.' },
    'adminComps.group': { title: 'Group', body: 'Opens the group to rename it or change who is in it.' },
    'adminComps.groupId': { title: 'Group id', body: 'A short id such as 1 or a. Lower-case letters, numbers and hyphens.' },
    'adminComps.groupName': { title: 'Display name', body: 'The heading shown on the standings, for example “Group A”.' },
    'adminComps.groupOrder': { title: 'Order', body: 'Groups are listed from the lowest number up.' },
    'adminComps.groupPlayers': { title: 'Group entrants', body: 'Tick who plays in this group. Anyone already in another group is not listed.' },
    'adminComps.removeGroup': { title: 'Remove group', body: 'Deletes an empty group. Untick its entrants first.' },
    'adminComps.saveGroup': { title: 'Save group', body: 'Saves the group name and its entrants.' },
    'adminComps.knockoutStage': { title: 'Knockout stage', body: 'A knockout that follows this league. It appears on the league’s home card once it has matches.' },
    'adminComps.addKnockout': { title: 'Add knockout stage', body: 'Creates a knockout linked to this league, with the same format.' },
    'adminComps.delete': { title: 'Delete comp', body: 'Deletes the competition, its groups and fixtures. Refused while it has results.' },
    'adminComps.cancel': { title: 'Cancel', body: 'Closes without saving.' },
    'adminComps.save': { title: 'Save comp', body: 'Saves the settings and, for knockouts and ladders, the ticked entrants.' },

    // ---------- Manage fixtures ----------
    'adminFx.comp': { title: 'Comp', body: 'The competition whose fixtures are listed.' },
    'adminFx.add': { title: 'Add fixture', body: 'Adds one match by hand.' },
    'adminFx.generate': { title: 'Generate fixtures', body: 'Creates every match from the roster: a round robin for each league group, or a random draw for a knockout.' },
    'adminFx.regenerate': { title: 'Re-generate fixtures', body: 'Deletes all fixtures and makes a new set. Only offered while no match has been played.' },
    'adminFx.edit': { title: 'Edit fixture', body: 'Opens this match to change its round, sides or match length.' },
    'adminFx.dialog': { title: 'Fixture', body: 'The stage, round and the two sides of one match.' },
    'adminFx.stage': { title: 'Stage', body: 'Group matches count in the league table. Knockout matches do not.' },
    'adminFx.group': { title: 'Group', body: 'The league group this match belongs to.' },
    'adminFx.week': { title: 'Week', body: 'The league week. Fixtures are listed week by week.' },
    'adminFx.matchLength': { title: 'Match length', body: 'One set, best of three or best of five for this match. The rest of the format comes from the comp.' },
    'adminFx.round': { title: 'Round', body: 'The knockout round this match belongs to.' },
    'adminFx.customRound': { title: 'Round name', body: 'A name for a custom play-off round.' },
    'adminFx.player': { title: 'Side', body: 'A player or pair in the comp, or the winner or loser of an earlier knockout match.' },
    'adminFx.save': { title: 'Save fixture', body: 'Saves the match.' },
    'adminFx.delete': { title: 'Delete fixture', body: 'Deletes the match and any result. You are asked to confirm first.' },
    'adminFx.cancel': { title: 'Cancel', body: 'Closes without saving.' },

    // ---------- Players ----------
    'adminPlayers.add': { title: 'Add player', body: 'Opens a new player form.' },
    'adminPlayers.list': { title: 'Players', body: 'Everyone in the club’s tennis section. Tap a row to edit that player.' },
    'adminPlayers.row': { title: 'Player', body: 'Opens that player’s details, pairs and comps.' },
    'adminPlayer.back': { title: 'Players', body: 'Returns to the player list.' },
    'adminPlayer.name': { title: 'Name', body: 'The name shown on fixtures and tables. Each player’s name must be different.' },
    'adminPlayer.gender': { title: 'Gender', body: 'Optional. Used only to warn when a mixed doubles pair has two players of the same gender.' },
    'adminPlayer.active': { title: 'Active', body: 'Inactive players stay in old results but are left out of the pair builder.' },
    'adminPlayer.pairs': { title: 'Doubles pairs', body: 'The pairs this player is in. A pair that has never been entered in a comp can be deleted.' },
    'adminPlayer.deletePair': { title: 'Delete pair', body: 'Removes a pair that is in no comp and has no matches.' },
    'adminPlayer.comps': { title: 'Comps', body: 'The competitions this player is entered in, alone or as part of a pair. Tap one to open it.' },
    'adminPlayer.delete': { title: 'Delete player', body: 'Deletes the player. Refused while they are in a comp or have fixtures.' },
    'adminPlayer.cancel': { title: 'Cancel', body: 'Returns to the player list without saving.' },
    'adminPlayer.save': { title: 'Save player', body: 'Saves the name, gender and active flag.' },

    // ---------- Accounts ----------
    'accounts.note': { title: 'Note', body: 'For a non-player invite: who it is for, e.g. Finbar. It shows on the unused invite, and on the account once they register, so you can tell later whose account it is. Only admins see it.' },
    'accounts.issue': { title: 'Make invite', body: 'Makes a one-time invite for the chosen player, or for an account that is not a player, and shows it with a message to send. It works once and lasts 30 days. A new invite for the same player replaces the old one.' },
    'accounts.code': { title: 'Code', body: 'The code itself, in case you want to read it out. The link already contains it.' },
    'accounts.copy': { title: 'Copy code', body: 'Copies just the code.' },
    'accounts.share': { title: 'Share', body: 'Sends the whole message (what to do, the link and the code) through the share sheet, for example by WhatsApp or text. Where there is no share sheet it says Copy message and copies the message instead.' },
    'accounts.invites': { title: 'Unused invites and reset codes', body: 'Invites and reset codes that have not been used yet. Revoke throws one away before anyone uses it.' },
    'accounts.revoke': { title: 'Revoke', body: 'Cancels this unused invite or reset code. Its link stops working.' },
    'accounts.list': { title: 'Accounts', body: 'Everyone who has registered, by nickname, with their player or Not a player. Tap one to change admin or approver rights, make a reset code, or disable the account.' },
    'accounts.account': { title: 'Account', body: 'Opens that account. You can make them an admin or an approver, make a reset code, or disable the account.' },
    'accounts.dialog': { title: 'Account', body: 'Rights for this account. An admin can use the manage pages while signed in. An approver can enter and approve any score, and those scores are approved immediately. An approver cannot use the other admin tools.' },
    'accounts.admin': { title: 'Admin', body: 'Gives or removes admin rights. An admin who is signed in sees the manage pages without the secret.' },
    'accounts.approver': { title: 'Approver', body: 'Gives or removes approver rights. An approver can enter, edit, and approve any match. Those scores are approved as soon as they are saved.' },
    'accounts.reset': { title: 'Make reset code', body: 'For a player who has forgotten their password. Makes a one-time reset code and shows it with a link to send. The link opens Reset password with their nickname and the code filled in. It lasts 24 hours.' },
    'accounts.disable': { title: 'Disable account', body: 'Stops this account from connecting and signs it out on every device.' },
    'sheet.password2': { title: 'Type the password again', body: 'Type the same password again, so a typing slip does not lock you out. Nothing is saved if the two do not match.' },
    'sheet.invitePreview': { title: 'Who the invite is for', body: 'Shows which player this invite registers (or that it makes an account that is not a player, and with which role), as soon as the code is filled in. If the invite is used up or has expired, it says so: ask the admin for a new one.' },
    'sheet.connectLink': { title: 'Connect', body: 'Goes back to Connect, for someone who already has an account.' },
    'sheet.accountMenu': { title: 'Your account', body: 'What you can do while connected: change your password, switch to another account, or sign out of this device.' },
    'sheet.changePassword': { title: 'Change password', body: 'Sets a new password while you are signed in. You need your current password. Your other devices are signed out; this one stays connected.' },
    'sheet.currentPassword': { title: 'Current password', body: 'The password you use now. If you have forgotten it, sign out and use Forgot password? instead.' },
    'sheet.changeSubmit': { title: 'Change', body: 'Saves the new password. A wrong current password stays on this panel with the reason.' },
    'sheet.switchAccount': { title: 'Switch account', body: 'Signs out of this device and opens Connect, so someone else can sign in.' },
    'sheet.signOut': { title: 'Sign out', body: 'Ends your session on this device. Your account and scores stay as they are.' },
    'sheet.close': { title: 'Close', body: 'Closes this panel.' },
    'accounts.player': { title: 'Player', body: 'The player the invite registers. Only players without an account are listed. Choose Non-player for someone who is not a player in the club, such as a committee member who approves scores.' },
    'accounts.role': { title: 'Role', body: 'For an account that is not a player: Approver can enter, edit and approve the score of any match; Admin can use the manage pages. None gives no extra rights. You can change it later on the account.' },
    'accounts.codeDialog': { title: 'New code', body: 'Shown only now: send it before you close this. If it is lost, make a new one.' },
    'accounts.shareMessage': { title: 'Share', body: 'Sends the whole message (what to do, the link and the code) through the share sheet, for example by WhatsApp or text. Where there is no share sheet it says Copy message and copies the message instead.' },
    'accounts.copyLink': { title: 'Copy link', body: 'Copies the link. Opening it fills in the code (and, for a reset, the nickname) on the right form.' },
    'accounts.done': { title: 'Done', body: 'Closes this. The code cannot be shown again.' },
    'chrome.feedback': { title: 'Report a bug or idea', body: 'Tells the site\'s maker about a problem or an idea. It notes the page you are on, takes a picture of the screen, and opens a short form for you to describe it. Shown only to admin accounts for now.' },
    'chrome.navReports': { title: 'Reports', body: 'Bugs and ideas sent with the report button, and their status. Shown only to admin accounts.' },
    'feedback.kind': { title: 'Bug or idea', body: 'Bug: something doesn\'t work as it should. Idea: something new or better you would like.' },
    'feedback.description': { title: 'Description', body: 'In your own words. For a bug, what you did, what happened, and what you expected. For an idea, what you would like and why.' },
    'feedback.screenshot': { title: 'Screenshot', body: 'A picture of the screen as it was when you tapped the report button. Tap it to see it larger. Untick to leave it out.' },
    'feedback.attach': { title: 'Attach a picture', body: 'Adds your own pictures, such as a screenshot taken with your phone. Up to three pictures in all. Each is shrunk to about 100 KB.' },
    'feedback.includeText': { title: 'Text on the page', body: 'Sends the text that was on the page and in any open dialog, so the report shows exactly what you saw.' },
    'feedback.includeFields': { title: 'What\'s filled in', body: 'Sends what was typed or chosen in the open dialog and the page\'s boxes and lists. Passwords are never sent.' },
    'feedback.details': { title: 'Details sent with it', body: 'What else goes with every report: the page, its address (with any codes removed), the open dialog, the site version, and the device.' },
    'feedback.send': { title: 'Send report', body: 'Sends the report. It is kept with the site, and you hear back through its status on the Reports page.' },
    'feedback.yourReports': { title: 'Your reports', body: 'Opens the Reports page: what you have sent and what has happened to each report.' },
    'feedback.statusFilter': { title: 'Status', body: 'Shows reports with one status, or all of them. The number is how many have that status.' },
    'feedback.list': { title: 'Reports', body: 'Newest first: the first line of the description, Bug or Idea, where it was sent from, any reply, and its status. Tap one to open it.' },
    'feedback.more': { title: 'Show older reports', body: 'Loads the next, older reports.' },
    'feedback.open': { title: 'Report', body: 'Opens the whole report: the description, the pictures, the page it was sent from, and what was captured with it.' },
    'feedback.dialog': { title: 'Report', body: 'One report in full. An admin account can set its status and reply here.' },
    'feedback.images': { title: 'Pictures', body: 'The screenshot and any attached pictures. Tap one to open it full size.' },
    'feedback.openPage': { title: 'Open this page', body: 'Goes to the page the report was sent from, with the same address.' },
    'feedback.captured': { title: 'What was captured', body: 'Everything sent with the report: the device and screen, open dialogs, what was filled in, and the text on the page.' },
    'feedback.review': { title: 'Review', body: 'For admin accounts: set where the report stands and leave a reply the reporter can read.' },
    'feedback.status': { title: 'Status', body: 'New: not looked at yet. Planned: in a work plan. Done: fixed or built. Declined: not going to be done. Duplicate: the same as another report.' },
    'feedback.reviewNote': { title: 'Reply to the reporter', body: 'A short reply the reporter sees on their Reports page, such as what will change or why it won\'t be done. The review usually writes it. Change it if you want different wording.' },
    'feedback.planRef': { title: 'Plan item or fix', body: 'Where the work for this report is: the plan file and item while it is planned, then the commit that fixed it. The review fills it in, so there is nothing to type here.' },
    'feedback.duplicateOf': { title: 'Duplicate of', body: 'The ID of the report this one repeats. Needed when the status is Duplicate.' },
    'feedback.save': { title: 'Save', body: 'Saves your changes to the report (kind, description, pictures) and, for an admin, the status and the reply. The reporter sees them on their Reports page.' },
    'feedback.edit': { title: 'Bug or Idea, and the description', body: 'Correct the description or switch the report between Bug and Idea, then tap Save. You can change your own report while it is still New; an admin can change any report.' },
    'feedback.markSent': { title: 'Yellow and red pens', body: 'Tap a pen to draw on this picture in that colour and show what the report is about. The marks go into the stored picture when you tap Save; Cancel leaves it as it was.' },
    'feedback.mark': { title: 'Draw on the picture', body: 'Tap a picture to draw on it: circle or underline what you mean, so it is clear which part of the screen the report is about. Undo takes back the last line, Clear all of them, Done keeps them.' },
    'feedback.delete': { title: 'Delete this report', body: 'Deletes the report and its pictures. An admin account can delete any report. A reporter can delete their own while it is still New.' }
  }
};
