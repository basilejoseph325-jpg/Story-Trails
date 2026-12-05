# Return Challenge — separate preparation candidate, not activated

Baseline: released Power-Up merge `d7dd8b51e79c2b04dc1884b821ac0d84e417f00b`. Verified recovery ref `checkpoint/live-before-return-preparation-20261204` points there. This branch adds a pure, unreferenced eligibility/transaction-plan module and independent model tests. It changes **no existing production file**, performs no storage writes and adds no game menu or active economy. It is not a playable or release-ready Return Challenge.

The owner resolved the question-replay rule: unlimited education/practice remains available, but previously rewarded questions must not earn duplicate question rewards. Existing native question receipts (`trivia-answer-v383-<canonical hash>`) and the new Return question ledger both disqualify monetary question rewards. No TEST balances or ownership are imported. Points remain entirely native and separate.

Source economics/presentation for later selective integration: Visual Lab62407b9, `james-return-loop-test-v1.js/.css`. Native LIVE lives and75-token refill already exist. Do not copy its old trial balance, second life counter, Books180 paywall, repeated milestone payments or history truncation.

## Eligibility matrix

| Area | Prepared rule | Status |
|---|---|---|
| Question reward | Only a first-attempt correct, never-rewarded canonical question with native lives available. Base at-risk amount `10 + min(30, chain*4)`. Previous native or Return reward makes all later appearances practice. A failed native Point write cannot duplicate an already recorded Return reward. | Pure plan/model implemented; native integration pending. |
| Practice/replay | Always accessible. No Return pot reward, surprise progress or new streak increment from already rewarded questions, retries or zero-life practice. Practice leaves the Return pot/streak/insurance untouched; native learning, Points rules and life UI continue through their existing engine. | Pure plan/model implemented; UI must label practice clearly. |
| Streaks | Only new eligible correct questions increment the reward streak. Bonuses25/50/110 at3/5/10 are recorded once for the lifetime ledger. Banking/resetting/restarting never pays a milestone again. A bonus added to an at-risk pot is already granted even if the pot is later lost; it cannot be reclaimed by replay. | Pure plan/model implemented. |
| Pot | Only one-time new-question amounts and new streak bonuses enter it. It is nonspendable until banked. A wrong eligible first attempt loses pot/streak unless insured; its question has not been rewarded and may qualify on a later new attempt if native Trivia has not meanwhile rewarded it. | Pure plan/model implemented. |
| Banking | Atomically move the existing pot to canonical tokens, reset pot/streak and record a durable request receipt bound to the captured pot generation. Repeated or stale bank commands, including unseen delayed commands for a numerically equal earlier pot, cannot pay again or bank a later pot unexpectedly. | Pure plan/model implemented; paired native commit required before UI. |
| Insurance |60 tokens, cap20, no charge at cap/low funds. Consume once only when protecting an actual pot/streak on an eligible wrong answer. Does not replace a native life; no consumption for an empty stake or practice. | Pure plan/model implemented; one native-life loss must join the same commit. |
| Surprise achievements |69/89/125 at7/17/35 unique Return-rewarded questions, once each. Replay and already paid native questions cannot advance them. Existing native gift bookkeeping sees only its original native receipts, so this separate metadata cannot mint another Power-Up gift for the same question. | Pure plan/model implemented. |
| Collectibles/profiles |Ruth90, Daniel130, Esther150, Timothy160; Scholar100, Royal210. One charge per owned product; equipping an owned profile is free. Preserve existing native entitlements. | Pure plans/models implemented, no UI loaded. |
| Mastery |Source access240 and daily prize120 remain a proposal; **no purchase, progression or payout is implemented**. Insurance must not silently protect Mastery if source rules end it on a wrong answer. Starting it must explicitly bank an existing pot, never discard one. | Economic decision below. |

Wrong-answer plans deliberately return a native `lifeCost` instruction without inventing or changing a lives record. Only a future adapter inside the existing lives transaction can apply it, with Return metadata/payout in that same coordinated commit. Power-Up Shield interception must remain earlier and prevent both losses. Correct Return receipt first, followed by existing native Point awarding, permits safe retry if the Point write fails. No adapter is installed in this candidate.

## Remaining economic decision — before implementing Mastery

Should the once-per-day120-token **Mastery activity prize** allow five distinct previously answered practice questions, while still paying zero question/pot rewards for them? Or should Mastery require five never-rewarded questions?

The source daily activity prize suggests the first interpretation, but it is a recurring incentive on replay. The second is more conservative but makes a240-token unlock progressively unusable as the finite question bank is completed. This distinction is not resolved merely by forbidding duplicate *question* rewards. No choice, charge or payout is silently implemented. The owner can approve one policy before the Mastery/UI/save adapter is built. Either policy must use durable daily receipts, five distinct canonical questions, no replayed completion claim, and unlimited nonrewarded practice. Local-clock/day limitations must be documented; no server/account identity is invented.

## Remaining implementation and release gates

- Decide Mastery eligibility, then integrate approved presentation selectively with existing native quiz/lives controls; no new setup/main card or Books gate.
- Register strict Return validation and matching primary/recovery copies with the native backup coordinator, including complete Power-Up/Return/reading combinations. Reject old/incomplete restores that compromise ownership/history without any writes; never merge old coins with current items.
- Coordinate all native life loss, pot/insurance updates, payouts, purchases and receipts through the current canonical wallet; fail before native answer completion if its financial plan cannot save. Preserve all existing entitlements and settings.
- Native browser tests in Chromium/WebKit320/430: actual touch, first/wrong/second answers, practice, Shield, hint interactions, bank/repeat, insurance, mastery, restart/reload, old/current/damaged backups and interrupted paired writes.
- Independent technical review and fresh full cumulative CI; separate explicit LIVE deployment authorization. This preparation candidate must not be merged as a functional game.

No actual player data is used. Physical iPhone/Safari, physical audio and known Trivia overlap remain deferred/not passed; cosmetic WebKit wheel clipping belongs to Stage5. Stage5 and Did You Know? are not implemented.

Independent preparation review found an unseen stale bank-command gap at8faf523. The correction binds each bank request to its captured durable potVersion and rejects stale generations without writes. Validation also requires all earned milestone receipts implied by best/total, preventing a missing receipt from enabling a second achievement payout.42 pure models cover these negative cases. This is still unactivated preparation, not production restore/UI certification.
