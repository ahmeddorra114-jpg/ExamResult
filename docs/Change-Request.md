# Task 5 — Handle a change
Under the recorded explanation, this section documents baseline-to-tactic changes.

| Change | Files | Observed result |
|---|---|---|
| CH-01: reduce lookup latency | src/results.mjs | Index off/on; mean 4008 to 170 ms; P95 7743 to 175 ms |
| CH-02: recover from a failed replacement | src/import.mjs, scripts/test-reliability.mjs | Transaction off/on; original rows preserved 0/2 to 2/2; partial new rows 1 to 0 |

Identity checks remain enabled. No separate feature change is claimed. If the written brief requires an official TA change or peer review, these are pending. A previous scheduled-publication proposal was not implemented.
