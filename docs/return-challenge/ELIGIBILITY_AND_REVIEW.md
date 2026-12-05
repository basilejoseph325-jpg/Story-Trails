# Stage 4B Return Challenge — integrated draft, no deployment authorization

Baseline LIVE: `d7dd8b51e79c2b04dc1884b821ac0d84e417f00b`. Recovery checkpoint `checkpoint/live-before-return-integration-20261205` is remotely verified at that commit. Continue existing PR36; do not merge or deploy. The earlier independent review of026b845 covered preparation only and does not approve this integration. A fresh independent integrated review is required after the combined tests pass.

## Approved policy and implementation

The owner approved practice questions for the daily Mastery activity. Mastery costs240 once and remains useful after the question bank is completed. Five distinct canonical questions must be correct on their first unprotected attempt. Shield protects a wrong tap before it reaches either lives or Mastery. A real wrong answer ends that Mastery attempt; Streak Insurance protects a question pot/streak, never Mastery or a native life.

All participating currencies remain the canonical native Insight Token wallet; Points remain separate. No TEST balances/ownership import, second life counter, Books paywall, developer grant or new main-menu card. Approved TEST presentation/art/products are reused selectively. All5 packed Story core files, Word Trails55, Family/Noah, reading/art/audio/settings and the original wallet authority remain unchanged; a bounded build manifest pins each native integration edit.

| Area | Eligibility and persistence |
|---|---|
| Question rewards | Only a first-attempt, never-rewarded canonical question with native lives available adds `10 + min(30, chain*4)` to the pot. A native `trivia-answer-v383-<hash>` or Return reward receipt permanently disqualifies another question payout. Retries/practice never create another pot contribution. |
| Practice | Always available, including0 lives. Previously rewarded questions do not advance new-question streaks or surprise milestones and cannot lose their unrelated pot/insurance. They may count toward the separate Mastery activity. A zero-life Mastery run remains practice with no daily prize. |
| Streaks | New eligible correct questions only;25/50/110 at3/5/10, each once ever. The receipt is granted when added to an at-risk pot, even if that pot is later lost. Banking/restart cannot reclaim it. |
| Pot/banking | Nonspendable until banked. Canonical wallet credit, pot clear, generation and durable bank receipt commit together. Captured pot generation rejects even an unseen delayed command for an equal-valued later stake. |
| Insurance |60 each, cap20, no charge at cap/low funds. Consume once only for a real eligible pot/streak loss. Existing native life still decreases once. |
| Surprises |69/89/125 once at7/17/35 unique Return-rewarded questions. No progress from old/repeated questions. No duplicate Power-Up gift: native earned receipts remain the sole existing gift input. |
| Collectibles/profiles |Ruth90, Daniel130, Esther150, Timothy160; Scholar100, Royal210. One charge per product; equip free. Existing native entitlements remain intact. |
| Mastery |240 access once.120 activity prize at most once per UTC calendar day. Five distinct first-try answers; old questions count without their question rewards. Native lives must be available for a prize-bearing run. Another attempt is always available as practice after claiming. |

Mastery progress persists in the wallet. Resume rebinds to a fresh native quiz session and excludes already-counted questions; detached/stale sessions cannot claim. Restart requires confirmation. Starting a new challenge with an existing pot explicitly banks it in the same transaction (the button states the amount), never silently discards it. An eligible overnight attempt claims only its completion UTC day; rollback or zero-life play locks that attempt to practice.

## Native transaction and restore protections

Return plans run inside the existing native lives transaction after Shield interception and before normal Trivia answer completion. The same paired wallet/journal save contains native life changes, pot/insurance, prize, ownership and receipts. The original native Point award follows; if that separate write fails, the question remains retryable and the already recorded Return payout cannot repeat. Normal educational play and native quiz feedback remain intact.

The current version2 coordinator validates Return metadata and matching primary/recovery copies. Preflight and locked restore both reject missing/downgraded/conflicting Return revisions, reward/ownership/claim histories, UTC high-water day, or removal of known paid native Trivia question receipts. No historical coins merge with current items. Story-only legacy imports that do not replace the wallet retain it unchanged. Genuine older files remain compatible when they compromise no known history; a valid complete file may repair malformed current Return metadata while preserving known paid native-question history. Failed restores leave player data unchanged.

No new save slot or independent balance exists. Metadata histories are bounded and never pruned to reopen payouts. Save-format capacity is a technical limit; no automatic deletion/reset or silent reward-history truncation is allowed.

## Daily identity, clock limitations and issuance

Period: `floor(Date.now()/86400000)`,00:00–24:00 UTC, independent of local time-zone selection. Claimed UTC days remain recorded; the saved high-water day never decreases. Clock rollback, including an unclaimed hole below that high-water day, permits practice but cannot open a prize. Restores cannot roll back that proof. No progress/currency reset is used to repair dates.

This static offline-capable game has no trusted server clock. Manual forward date changes can accelerate future periods; after returning to the correct date, daily prizes remain practice-only until the recorded UTC day catches up. This limitation is explicitly documented, not claimed solved by automation. Ordinary native daily rewards and life timers retain their original implementations.

Approved recurring issuance:120 per completed eligible UTC day;3,600 over30 days and43,800 over365 days with ordinary clock use, in addition to existing native rewards. The240 unlock pays back in two successful days before optional spending. This materially increases long-term purchasing power (e.g. four30-token Lenses per day) and may reduce the scarcity of permanent collectibles. These are intentional consequences for owner review; no approved price or reward is independently changed. First-time question/streak/surprise issuance remains finite rather than farmable.

## Verification status and release gates

-42 question/pot/bank/insurance models,20 Mastery models and33 coordinated Return backup/crash models pass locally, alongside existing wallet/reading/Word Trails/Power-Up/restore models.
- Native Chromium320/430 runs cover real touch unlock, Shield/50/50, resume and cancel/confirm restart, failed fifth-answer write/retry, daily repeat, future/rollback/refresh, complete and rejected older backups, paid native Point retry, Word Trails55, free Books66, and saved entitlements/reading/Story preservation. Final combined browser runs and cumulative CI must be tied to the final commit; do not infer final approval from intermediate evidence.
- WebKit320/430 and full cumulative Story201/20, Family, reading, recovery, wallet/audio/settings and original-mode gates must all complete; retain any failures transparently.
- Independent integrated technical review and re-review of corrections are mandatory. No merge/deploy without separate owner authorization.

Physical iPhone/Safari, physical audio and the known Trivia overlap remain accepted deferrals, not passed. Existing cosmetic WebKit wheel clipping stays Stage5. Stage5 and Did You Know? are outside implementation.
