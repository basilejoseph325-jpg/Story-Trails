# Stage4 economy candidate — not authorized for deployment

Branch: feature/live-economy-extensions-stage4-20261204. Baseline and verified recovery checkpoint `checkpoint/live-before-stage4-economy-20261204`:6be93a02e6baf4e60ad10dfaf4378b68f562288b. Stage3 is deployed/hosted verified; all its core/content/audio/progress fixes must remain. Source implementations: TEST62407b9, James Return Loop and Native Boost Shop. No actual player data or TEST backups may be imported.

- [x] Inspect TEST implementations and current LIVE wallet, backup, lives and Trivia controller.
- [x] Preserve fresh recovery checkpoint; isolate candidate.
- [x] Bounded optional native-wallet extension contract: 25 model checks; 27 corruption/backup/failure checks.
- [x] Native Power-Up Shop: approved stock/prices, atomic purchases/use, no old-balance conversion, reward-once gift tracking and durable Story help.
- [ ] BLOCKED on economic review (see REVIEW_DECISIONS.md). Return Challenge: reuse approved UI/rates, retain existing Books access and native lives/refill timers, coordinate answer processing and no duplicate payouts.
- [ ] Chromium/WebKit320/430 actual gameplay; current saves/backup failure/recovery and unrelated-mode regression gates.
- [ ] Scoped draft PR(s), permanent inventory/tracker update and review decisions. No Stage4 merge/deploy.

Production safeguards: no TEST-only storage/fences/grants; one canonical wallet with separate Points. New stock starts empty; old native entitlements remain. Existing Books stays free, including new profiles. Existing zero-life free Trivia practice stays available; only the optional stakes/reward feature pauses. Never charge at insurance/stock/lives capacity. Do not lose an existing unbanked pot when starting Mastery. Reject malformed extension data before any restore/write; native paired transaction/crash recovery stays the coordinator.

Financial review item: TEST's Return Loop can pay repeatedly for replayed questions/streak milestones, contrary to the existing reward-once rulebook. The candidate must default to durable unique-question/achievement receipts, with daily Mastery once per day. Clearly expose this eligibility difference for economic review; do not silently enable replay farming or deploy an unapproved payout policy. Approved rates/prices remain source values. Physical iPhone/Safari/audio and known Trivia overlap remain deferred/not passed. Cosmetic WebKit clipping is tracked forStage5. DidYouKnow remains future work.

2026-12-04 continuation: Power-Up touch/backup/continuity paths passed Chromium and WebKit at 320/430. Added a canonical Trivia display read and rerunning final combined evidence. Return Challenge is deliberately excluded from this candidate pending the documented repeat-payout decision. Original assertions retained; test boot uses the current visible Rewards control and current Trivia facade; failed writes remain required to leave a retryable answer. Scope gate verifies 552 unchanged baseline files; native builder identifies every bounded edit.

Candidate PR35 at8db0b32: final four Power-Up engine/width runs pass. Chromium201/20 atboth widths and WebKit201 help/fault/backup atboth widths pass locally. Initial CI exposed two Family continuity baseline expectation failures (new empty metadata only); corrected with an exact literal expected state, all old assertions retained and scope reconstruction checked. Final combined CI must be rerun on the correction; earlier red checks are not relabeled.
