# Build It and Prove It — Final Windows evidence
The tests below use the final `ExamResults_Reliability_Updated` revision. See [screenshots](evidence/final/screenshots) and the [Word report](ExamResults_Final_Reliability.docx).

## Performance (600,000 synthetic rows)
| Metric | Before | After |
|---|---:|---:|
| Requests | 200 | 200 |
| Mean ms | 4008 | 170 |
| P95 ms | 7743 | 175 |
| Failed | 0 | 0 |
Mean reduction 95.76%; P95 reduction 97.74%. P95 target below 300 ms met in this run. Both modes keep security checks. No 600,000 simultaneous-user claim.

## Reliability (isolated two-row experiment)
| Metric | Before | After |
|---|---:|---:|
| Original rows preserved | 0/2 | 2/2 |
| Partial new rows | 1 | 0 |
| Valid import | PASS | PASS |
A test-only trigger fails the second insert. The after mode rolls back; the before mode leaves partial data. This does not measure all possible failures or production availability.

## Supporting security
PASS: valid lookup, 1000 mismatches, 0 exposures, injection input rejected. Not comprehensive security or a security before/after comparison.

## Historical logs
[Original before](before.json), [original after](after.json), [original security](security.txt), [later run](evidence/run-2/) are retained as historical measurements, not the final Windows run. Do not mix these numbers into the final comparison.
