# Selective Family Worship production candidate — December 2, 2026

Candidate only. No merge or deployment authorization. Production main remains `6f65d62b03293581b3ce9169ac8c48c047fe92ee`.

## Source, acceptance and recovery

Approved TEST source: Visual Lab `62407b9be1be2fdd501e0a6f0aa80d080472ae96` (merged PRs #69, #70, #71 and #72). Renewed owner-reported Samsung acceptance is recorded in Visual Lab tracker #3, comment 7338594651; it is overall acceptance, not an independent exhaustive checklist or iPhone acceptance.

Fresh production recovery: `checkpoint/live-before-family-worship-20261202` at `6f65d62b03293581b3ce9169ac8c48c047fe92ee`. Independent review must precede main merge/Pages deployment. The source/hash manifest is `LIVE_FAMILY_SOURCE_MANIFEST.json`.

## Exact runtime integration

- Four additive approved files: native Relay registry/renderer and stylesheet; 300-prompt social library (including 145 archived saved-turn definitions) and social renderer. Exact TEST bytes retained.
- Approved gathering presentation prefix and CSS; gallery label alias and Noah decoration repair. Existing dedicated LIVE Relay host/branding/back/audio code retained byte-for-byte, with exactly one card after Word Builder.
- Six ordered Family stylesheet/script entries added to the existing production index. Existing question/rules assets reused. Only Family cache URLs and the outer loader cache changed.
- Interactive is the default for new sessions; Guided remains available. Compact Continue/Discard shows saved details. Native single-slot save and confirmation remain; browsing never replaces the game.
- No packed core, wallet, rewards, backup/restore, shared bootstrap, Story/Word Trails engine/content, artwork, audio, settings or other-mode runtime files changed. All 47 directly referenced Family assets already exist unchanged in production.

## Verification and compatibility

Run `node scripts/qa_live_family_scope.cjs`: strict changed-path allowlist, byte-for-byte protection of all unrelated production files, approved content hashes, native Relay host preservation, index/loader normalization and asset integrity. Historical scope entry points delegate to this cumulative production checkpoint; prior assertions remain verbatim. This does not relax gameplay tests.

Run the scoped production-candidate workflow for Chromium/WebKit at 320/430: setup/legacy saved experience/cancel-confirm/discard; Relay with 2/6 players and all durations; all social activities/turns/rotation/private handoffs; mixed native completion/replay rewards; genuine pre-release Guided save continuity and full production v2 backup restore. Tests use production APIs and disposable synthetic profiles, not TEST storage fences or imported owner backups.

Production restore intentionally freezes the old document and reloads. Tests invoking the existing `reload:false` option assert stale-document write blocking and then reload explicitly; the production guard is unchanged. Archived-prompt verification pins the approved archive checksum instead of requiring a commit that exists only in the TEST repository.

Existing shared-wallet browser/model, save failure/crash recovery, Word Trails 55 touchscreen/gameplay, Genesis 12–14/full Story and original-mode regressions remain applicable. CI links/results and any corrected test assumptions are recorded on the draft PR, not represented here as completed in advance. Physical iPhone/Safari acceptance is still outstanding; headless WebKit is not a physical iPhone.

## Outstanding promotion inventory — do not lose or combine these

| Batch | Status / boundary |
| --- | --- |
| Native Relay, six social activities, Interactive/Guided setup, single-slot Continue/Discard, gallery repair | Included in this candidate; production review pending. |
| Shared wallet, Word Trails 51–55, Genesis 13–14 | Already LIVE. Retained exactly; do not copy them again from TEST. |
| Books previews/readers; Daily treasure/engagement variants | Separate source/content/readiness review, excluded. |
| Return Challenge/engagement loop and Power-Up Shop TEST differences | Separate production eligibility and wallet/save/reward review, excluded. |
| Trivia / Word Builder / audio / visual differences | Separate final-playthrough/polish work, excluded. Existing Trivia long-answer overlap remains deferred. |
| TEST-only developer grant, previews, storage fences, migration rehearsals, sound lab and experimental launch pages | Excluded from production unless separately authorized. |
| QA/install workflows, unused TEST artwork, entire TEST index/loader/core tree | Not a player-feature promotion. No wholesale transplant. |

Preserve the Visual Lab audit and tracker #3. Its 743-path snapshot compares TEST `62407b9` against production `6f65d62`; this candidate carries only the Family batch above. Five historical TEST CI failures remain documented: four published v32–v35 checks expect obsolete banner bootstrap tags, and the Story scroll check expects a superseded gallery cache tag. They are not claimed as passes and are not copied into production. Production-specific checks retain real gameplay assertions; only affected Family cache expectations and the approved All Bible alias count are updated.

## Review / eventual release gates

Confirm final commit/check results and recovery ref, review the exact diff and preserved production files, then authorize deployment separately. Final production-candidate/device checks must cover saved sessions, private choices, replacement cancellation, confirmations, wallet/progress/rewards, settings/audio and navigation. Physical iPhone/Safari remains explicitly unverified. No candidate work reads or restores actual tester backups.
