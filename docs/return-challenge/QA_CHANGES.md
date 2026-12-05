# Stage 4B verification changes and discovered failures

No native gameplay assertion is removed. The old preparation-only preservation gate delegates to a new integration gate pinned to deployed d7dd8b51, with exact bounded patch manifest. Existing Stage4 recipes/scope and shared-wallet assertions are retained byte-for-byte after removing their narrow dispatcher/injectable-contract additions. All5 packed Story parts and unrelated production files remain immutable. The one old preparation price assertion changes only because the owner explicitly approved240 Mastery and its daily practice policy;42 question/bank/insurance checks remain, with separate Mastery/restore/native suites added.

The shared-wallet VM boot accepts an optional Return contract; old assertions are unchanged. Legacy fixtures with no Return or paid-question history do not require the optional contract. Positive Return fixtures validate the real coordinator with both financial contracts. New workflow adds native Chromium/WebKit320/430 and retains the existing cumulative workflows triggered by native integration.

Failures found during implementation, not relabeled as passes:

- Native launch/Shield testing caught a compatibility click after the Start button changed the screen. The existing shared guard was later in document capture than native lives; it blocked the normal answer handler but not Return financial progress. Lives now consumes that shared guard before any side effect, and the earlier window-level Shield interceptor also ignores it. New assertion requires zero progress immediately after launch, before any answer. No shared touch/wheel mechanics are replaced.
- A transient failed wallet write left the pre-existing save-health banner over navigation after a verified retry. Warning provenance now distinguishes wallet errors from unrelated native save errors; only verified matching wallet copies with no pending transaction clear a wallet-only warning. Unrelated errors dominate subsequent wallet failures and remain visible. Actual browser tests require both recovery and non-hiding behavior.
- The coordinated backup models caught a malformed file containing completed Mastery claims with its purchased access removed. Validation now requires ownership for any Mastery progress/claim, rather than accepting that damaged file.

The native suite uses genuine exported files, actual file import, trusted touch controls and disposable profiles. The financial UTC tests offset Date.now in those isolated profiles, without changing the host/device clock or the existing native daily-reward calendar. This is automated financial-time verification, not physical phone acceptance.

Independent integrated review rejected64731a0: after a wrong Mastery answer, normal correction/advancement worked, but later questions in that same ended quiz were misclassified as a detached stale session and blocked. The correction distinguishes attachment from activity: the current ended quiz may continue ordinary practice/new-question handling without any Mastery payout; a replaced run/session stays financially stale. Added pure negative/positive cases and a real native wrong→correct→next→finish transition in both engines/widths. The earlier passing suites did not cover that transition; their green results are not independent approval.

### Historical chapter compatibility fixture
The first integrated CI exposed a genuine fixture failure: its modern candidate
index was served with the pre-shared-wallet 67a9020 asset tree. Return history
validation correctly refused to operate without its required contract. For the
integrated release, the disposable fixture now archives the actual candidate
(including released chapters and its matching contracts), while retaining the
historical baseline and every existing gameplay/audio/save assertion. The old
unreleased-chapter fixture remains available for branches without Return. No
runtime restore guard or assertion was relaxed. The separate Word Trails WebKit
missed-letter failure is still under investigation; it is not marked passed.

### Story roundtrip / native gift reconciliation timing
Final56b76a CI failed the original full-wallet roundtrip equality in WebKit:
Power-Up stars0→2 and receipt cursor4→7, with identical coins/Points/earned,
inventory and Story checkpoint. Running the existing production contract's
`gifts(expectedWallet)` on the actual CI snapshots reproduces the entire actual
wallet exactly. Its existing1400ms timer processed3 new Story receipts,2 eligible,
between independently scheduled snapshot/restore operations. No Return runtime
code is involved. The test now waits for the durable canonical Power-Up cursor
to equal earned.length, captures backup and expected wallet/checkpoint together,
and additionally requires exact backup-wallet bytes before the existing complete
raw roundtrip equality. No field excluded, no reward suppressed, no equality or
fault assertion relaxed. Both201-discovery primary browser runs already passed;
the corrected fault/roundtrip checks and complete cumulative CI must rerun.
