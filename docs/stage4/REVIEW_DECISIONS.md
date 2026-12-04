# Stage 4 review boundaries and decisions

Stage 3 is deployed as 6be93a02e6baf4e60ad10dfaf4378b68f562288b. This candidate is **Power-Up Shop only**, using the approved TEST presentation/prices with native production wallet transactions and complete backup support. It does not deploy itself. Return Challenge remains separately blocked on an economic decision; Stage 5 and Did You Know? are excluded.

## Return Challenge: economic decision required

Source: Visual Lab 62407b9, `james-return-loop-test-v1.js`. It can award a new pot and streak/surprise payments when the same questions are replayed. The Headquarters addendum requires reward-once behavior. Porting that logic literally would expand the production economy beyond the documented rule.

Recommended separate candidate policy, requiring explicit economic review: persistent canonical question receipts exclude questions already rewarded by native Trivia, unique milestone receipts prevent repeated streak/surprise credits, and Mastery has one daily receipt. Preserve source prices/rates, native lives/refill timers, zero-life free practice and free Bible Books access. Starting Mastery must explicitly bank any existing pot rather than silently erase it. Do not ship a duplicate life counter or TEST-only seeded balances. This policy is not implemented here and must not be inferred approved from passing Power-Up tests.

## Backup compatibility policy proposed by this candidate

New complete backups pair canonical coins with owned consumables, durable Lens receipts and gift/use history. Invalid or mismatched copies fail before writes; native coordinated restore/crash recovery remains authoritative. A genuine older backup still works on a profile with no new ownership/history. Once the current wallet owns or has used Power-Ups, an old backup lacking that metadata is rejected with an explanatory error. Keeping old coins plus current stock could create free items; silently discarding stock would lose entitlements. No automatic merge or conversion is attempted. Review this fail-closed policy before production approval.

## Accepted QA deferrals

Physical iPhone/Safari acceptance, physical audio review and known Trivia answer overlap remain deferred, not passed. Stage 3's independently confirmed pre-existing cosmetic WebKit wheel clipping belongs to Stage 5. No new artwork, Scripture editorial changes or actual player data operations are included.
