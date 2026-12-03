# Separate reading-state backup candidate

Base/recovery: LIVE `86411fb`, `checkpoint/live-before-staged-reconciliation-20261202`. Independent of teaching/recovery candidates; do not replace LIVE's wallet/backup system with TEST.

Root cause: native backup key filter intentionally covers native-prefix game saves, not `buLiveGuideLast/Finished:*` or `bu-daily-insight-live-v1`. Extend its existing version 2 format with optional, versioned `readingState`. Nine exact current-LIVE keys: two per four released Books guides and one Daily collection. Validate section shape, size, bookmark limits, flags, ID syntax and real calendar dates before writes. The generic integrity checksum already covers the entire extension. No token/Points conversion or new reward.

Use the existing coordinated transaction, expected-value checks, rollback, startup recovery and post-restore freeze. New complete sections include explicit null slots so an empty saved collection restores accurately. Older v1/v2 files without this section preserve all current reading state. A damaged current reading value can be repaired by a valid backup; a damaged incoming value is rejected without writes. Production state remains in its existing keys.

An already-open Books page otherwise can write its old in-memory bookmark after restore. A small reading-page guard listens for the existing restore journal, blocks stale bookmark writes and offers Reload using existing refresh-to-Home behavior. This adds no menu/save slot and does not acquire a second wallet or change audio/navigation. Books guides beyond the current four must update/validate these bounds when separately released.

All existing wallet/game/restore tests remain required. Add extension model failure/crash tests and Chromium/WebKit 320/430 real export/import/reader-tab tests. All fixtures disposable; never import actual owner backups. No merge/deployment authorized. Physical iPhone, Trivia overlap and physical audio acceptance stay deferred.

## Local verification — December 2

PASS: 35 new model cases (round trip, v1/v2 absence preservation, explicit empty slots, 12 malformed sections, nine write rollback and nine crash-recovery points, damaged-current repair, TEST namespace canaries).
PASS: Chromium and WebKit at 320/430, real native Settings export/file restore/reload, exact wallet/collection restoration, old-v2 preservation and a second already-open Books tab blocked from overwriting restored progress.
PASS: existing 14-case shared-wallet model, 14-case 55-level compatibility model, 33-case restore safety model, 518-file production preservation. A model fixture initially omitted the existing default equipped-wheel field; the fixture now supplies canonical production state rather than weakening the wallet equality assertion. Hosted CI and independent review remain separate.

## Compatibility follow-up — December 3

The initial hosted chapter-compatibility check failed because it compared the intentionally upgraded backup API version (`2.2.0-live-reading`) with the baseline's `2.1.0-live`. Its mode/audio/settings assertions remain unchanged. The updated check requires the exact new version, format/version/nine-key reading contract and a valid reading-inclusive dry run before normalizing that single metadata field for the original equality comparison. The local full compatibility test now passes, including delayed registration, corrupted-primary recovery and G13/G14 reveal-checkpoint no-reward checks. Scope now protects 517 other existing files because this directly affected regression test is also modified. This is a current candidate fix, not a historical failure reclassified as passing.
