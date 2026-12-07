# 0357. Merge an account back from develop with a three-way comparison

- Status: accepted
- Date: 2026-12-07

## Context and problem statement

Production was down from 2026-12-03 around noon to 2026-12-07 ([ATL-882](https://linear.app/kamil-nawrot/issue/ATL-882/saving-exhibitions-can-flood-the-api-and-take-production-down)). On the first afternoon the owner restored the weekly production backup of Sunday 2026-11-29 into the develop project, and one learner kept learning there. When production came back it held the learner's work of Sunday to Thursday, and develop held the work since Thursday, both grown from the same Sunday state. How is the learner's work of both projects brought together in their production account?

## Decision drivers

- Nothing the learner did on either side is lost; the owner decides wherever both sides changed the same thing.
- Production is written once, in one transaction, by the owner, after the change was rehearsed on a copy of production.
- No credentials on the local machine beyond what the owner types for the final run.
- The other accounts on production stay untouched.

## Considered options

- Re-enter the develop records by hand in the app
- Copy from develop every row created or updated after Thursday noon
- Make develop the source and replace the production account with it
- Compare base, production and develop row by row (three-way merge)

## Decision outcome

Chosen by the owner: the three-way merge, because it is the only option that tells a change on one side from a conflict and catches deletions; the timestamps miss tables without `updated_at` and every deletion, and replacing the account needs the same comparison with more risk.

- **Snapshots.** All three come from the backup workflow in the same `supabase db dump` format ([backups](../architecture/backups.md)): the weekly backup of Sunday (base), a manual backup of production, and a manual backup of develop, which the workflow can take since this change.
- **Rows.** Every row of the account (`owner_id`, and the account's folder in `storage.objects`) is matched by its primary key. Tables with an identity id (`review_log`, `point_events`, `note_links`, `extra_review_log`) are matched by their content without the id, because the restore into develop gave their rows new ids; new rows are inserted without an id.
- **Rules.** A row changed on one side only takes that side; changes to different columns of a row are merged; columns that only one snapshot has (the unreleased 0.27 album columns on develop, unused by the account) are ignored.
- **Review cards.** All conflicts (109 `review_cards`, 20 `extra_cards`) were cards reviewed on production and again on develop, which restarted from Sunday; the card takes its state from develop, its later review. Both review logs are kept.
- **Streak.** The streak is computed from `review_log` ([ADR-0161](0161-keep-the-streak-on-a-day-with-nothing-to-review.md)) and comes back by itself, but the four `plan_day` point events of develop stored the broken streak (1 to 4); they get the streak the merged log gives (50 to 53).
- **One-time events.** A `settled` point event earned on production and again on develop keeps the production one, since the points are earned once.
- **Run.** The script runs with `session_replication_role = replica`, so triggers do not award points again for rows already in the data. It was rehearsed on a second local stack with the production backup: every table of the account matched the expected rows, every foreign key held, the other accounts were unchanged and the streak was 53. The new images went up with `copy-bucket.mjs` before the script.

### Consequences

- Good: 504 rows of develop came into production next to 436 rows of production's own changes, with one decision from the owner.
- Good: the tool and the rehearsal can be used again after another outage.
- Bad: the rules for review cards, the streak and one-time events fit this outage, where develop is always the later side; another case needs them checked again.
- Bad: a review card's state on develop was computed without the review on production, so its interval is a little shorter than the merged history would give.

## More information

- [ATL-883](https://linear.app/kamil-nawrot/issue/ATL-883/merge-the-learners-data-from-the-develop-project-back-into-production); the tool is `tools/account-merge/`, the steps are in [backups](../architecture/backups.md#merging-an-account-back-from-develop).
