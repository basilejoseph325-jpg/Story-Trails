# Stage 3 — Story Adventure reconciliation

Draft candidate: [Story-Trails PR34](https://github.com/basilejoseph325-jpg/Story-Trails/pull/34), branch `feature/live-story-stage3-reconciliation-20261204`. No merge or deployment authorized/performed. No actual player data accessed, exported, imported, reset or changed.

Production baseline: `cd8c83ded288afed121ef9d3e68dda745858bdf2`. Source TEST: `62407b9be1be2fdd501e0a6f0aa80d080472ae96`. Verified remote code recovery: `checkpoint/live-before-story-stage3-20261204` points to the production baseline. Code checkpoints are not copies of player data.

## Completed

- [x] Inspect actual LIVE/TEST, permanent inventory and applicable Headquarters/James/voice/Story rules.
- [x] Separate independent biblical/editorial review: all400 pending fields,161 full contexts,8 endings,9 maps/84 members;57 freshly retrieved official NWT/JW.org/Insight sources. Original packet required corrections, not rubber-stamp approval.
- [x] All34 root corrections independently re-reviewed. Final approved content artifact SHA256 `aa900933d3210a673d0cd6f1be4268114a754dc18c04c4ff30c0bccc6dfdf505`. Individual outcomes/source evidence are in `docs/stage3/editorial/`.
- [x] Selective content/native-engine integration.407 bounded decoded-core spans;524 other production files remain byte-identical under the strict gate. Production shared wallet, v2.2 reading backups, entitlements, Word Trails55/reset/Names, Genesis12–14, Family/Noah, settings, audio and approved assets remain protected. No TEST tree or wallet replacement.
- [x] Repeat independent actual-runtime content parity at37c3b8e:434/434 fields (400original+34corrections),161/161 full contexts and42/42 protected Rehoboth/G12–14 comparisons. Content approval/parity are separate from gameplay certification.
- [x] Full201-discovery traversal: Chromium and WebKit at320/430.117 modern +84 original discoveries and20 endings per profile; per-discovery45Points/10tokens and chapter250Points/60tokens checked in the expanded suite. Replay first discoveries in every chapter through native controls, with no additional reward. No clipped modern button controls or pending/missing scene art reported. This does not certify non-button wheel geometry; see the explicit baseline visual limitation below.
- [x] All201 discovery help controls: free hint/15-token purchase/reopening without another charge, both engines/widths. Further letter assistance and durable receipt recovery, failed wallet/checkpoint writes, reveal-once/Points, low balance, original-engine reward/completion retry, corrupted Genesis JSON recovery and version2.2 backup roundtrip use disposable fixtures.
- [x] Real browser touchscreen taps in both engines, wrong-answer/Clear/retry; Chromium CDP touch swipes then fresh Next taps at both widths. These are automated browser tests, not physical-device acceptance.
- [x] Current-baseline modes/audio/settings/save-preservation regression; delayed chapter registration, corrupt-primary fallback and revealed G13/14 answers cannot regain rewards.
- [x] Draft PR and permanent Tracker3/inventory checkpoint created. Final CI results are recorded on PR34; pending jobs are not passes.

## Corrections found during implementation/testing

1. The original `awardOnce` returns true even when the protected wallet rejects its write. Story callers now require the authoritative receipt before solving or completing; failed discovery and completion writes can be retried without lost or duplicate rewards. The shared reward/wallet implementation is unchanged.
2. WebKit could deliver the finishing touch's compatibility click to the newly rendered Next control, advancing without a fresh tap. Wheel completion now waits for release, consumes that finishing click, and accepts the next fresh pointer or keyboard action. The test explicitly checks the discovery index, reward and a fresh Next tap. No forced input or removed solve assertion.
3. Hint recovery initially added unused zero-valued entries to existing sparse saves. The runtime now preserves the sparse shape; the original strict save-equality assertion remains.
4. Regression fixtures now validate the exact released2.2 reading-backup contract on current baselines as well as the historical2.1 baseline. Only the explicitly verified version difference is normalized; schema, keys, safety, methods, binding, source, settings and mode comparisons remain.
5. Original finale-art assertions retain previous chapters and explicitly check approved existing Genesis10/11 opening-scene heroes and final-scene atmosphere; no replacement/generated illustrations.

6. A fresh Chromium touch after a swipe may have no compatibility click at all. Both native Story Next controls now use trusted same-control touch release (bounded movement/cancellation) as the action and consume any subsequent duplicate click. This is a real input fix, not a timeout-only test change.

## Evidence and outstanding gates

Models: wallet14, Word Trails55 model14, reading-backup35, reliable-restore33 PASS. Repeatable scripts: `build_story_stage3.cjs --check`, `qa_story_stage3_scope.cjs`, `qa_story_stage3_browser.cjs`, `qa_story_stage3_faults.cjs` and existing production regressions. New CI runs both browser engines against an actualcd8 baseline. Local evidence summaries are in `docs/stage3/verification/`; GitHub check records remain the authority for CI status, including failed/superseded runs.

The first runtime checkpoint17c22f5 had two real failed jobs: WebKit touch completion and strict sparse-save preservation. They were investigated and corrected; their failures are retained, not relabeled historical. Runtime correction37c3b8e resolved the first failures. Subsequent5b31c93 CI finished25PASS/1FAILED: a fresh Chromium Next tap after a real swipe sometimes delivered trusted pointerdown/up but no compatibility click, confirmed by repeated event traces and a1500ms wait. Story’s native Next controls now accept a valid trusted touch release and suppress duplicate compatibility clicks; mouse/keyboard keep their native click handlers. Tests require both an observed fresh touch release and the exact next discovery, without forced clicks or removed reward/solve assertions. This later runtime correction must pass the final CI run. Final independent review and separate deployment authorization remain required.

Independent editorial approval does not certify phone behavior or deployment. A remembered Genesis30:24 objection was rescinded after checking actual NWT2013; its accurate explanation is retained. Inactive Genesis7–9 interaction hint arrays are distinguished from their active word-wheel hints.

Physical iPhone/Safari, physical audio and the independently established existing Family Trivia overlap remain accepted final-QA deferrals, **not passes**. Earlier Samsung acceptance is historical and is not exhaustive acceptance of this candidate. An additional settled WebKit320 Genesis7 wheel crop was proven byte-identical to LIVEcd8 (PNG SHA2561ff8cb7fea5849203455a039f82c18a7877948bd7800fbcc5e578124065efec4). Paired screenshots/methodology are in the permanent VisualLab inventory, PR73. It requires separate final-QA/Stage5 triage, is not a new Stage3 regression or an automatically accepted deferral, and is not marked passed. Historical TEST marker failures stay historical. Stages4–5 and **Did You Know?** remain outside scope/future work; no implementation here.
