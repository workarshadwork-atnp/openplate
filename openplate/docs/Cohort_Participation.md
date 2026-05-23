36A. Cohort Participation Cap and Live Entry Counter

This section defines the Season 1 participation cap model for OpenPlate.

36A.1 Core rule

Season 1 is a capped cohort season.

Only 100,000 competitor slots are available globally for Season 1 participation.

Users may still create accounts, browse the platform, sign in, view submissions, and participate in community scoring after the cap is reached.

However, once the 100,000 competitor limit is reached:

new competitor registrations for Season 1 must close automatically
the UI must clearly communicate that the cohort is full
users should be invited to join the next season or waitlist, depending on later product direction
36A.2 Product behavior

There are two distinct user roles in Season 1:

Competitor — occupies one of the 100,000 Season 1 participation slots
Viewer / voter — can sign up, browse, and vote without using a competitor slot

The cap applies only to competitors, not to general users.

36A.3 Core UX requirement

The platform should display a live cohort counter in high-visibility areas, especially the header / hero area.

Recommended display examples:

73,412 / 100,000 competitor spots claimed
Season 1 cohort filling live
Cohort full — see you next season

This should feel premium and live, not gimmicky.

36A.4 Header / hero integration

The header and/or hero area should include a compact but prominent cohort-cap block showing:

total competitor cap
current claimed competitor count
remaining spots or fill status
closure message once full

This block should integrate naturally with the premium dashboard/editorial design language.

36A.5 Registration logic

When a signed-out or signed-in user attempts to join as a competitor:

if competitor count is below 100,000, allow competitor onboarding
if competitor count has reached 100,000, block competitor onboarding for the season
still allow non-competitor account creation for viewing/voting if supported

Recommended closed-state messaging:

Season 1 cohort full
Competitor entry is closed for this season
You can still join to explore, follow, and vote
We’ll be back next season
36A.6 Data model requirement

The system must track at least:

season competitor cap
current competitor count
whether competitor registration is open or closed
whether a user is a competitor or viewer-only account

Recommended fields or equivalents:

season-level
competitor_cap
competitor_count
competitor_registration_open
profile/user-level
role_type or equivalent (competitor, viewer)
season_participation_status
36A.7 Counter behavior

The counter should be sourced from real backend data once available.

Before launch or before real registrations exist, mock/demo values may be used temporarily — but the UI must be built to accept a real count cleanly.

36A.8 Launch and fallback rules

For Season 1 launch:

the public site should show the live cohort count as soon as the site is live
the join flow should communicate the cap clearly
the closed state should be fully designed before launch even if the cap is not yet reached
36A.9 Design principle

This cap should increase urgency and prestige. It should not feel like a cheap scarcity tactic. It should feel like a real cohort-based global competition system.