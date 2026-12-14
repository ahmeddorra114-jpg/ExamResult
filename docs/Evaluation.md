# Build It and Prove It
The app uses Node.js HTTP and SQLite. The test uses 600,000 sample student records and 200 concurrent requests. Before mode drops the seat index; after mode creates it. Both modes enforce identity matching.

| Recorded metric | Original before | Original after | Later before | Later after |
|---|---:|---:|---:|---:|
| Average (ms) | 2290 | 145 | 3041 | 268 |
| P95 (ms) | 4249 | 169 | 5744 | 299 |
| Failed requests | 0 | 0 | 0 | 0 |

Original logs: [before](before.json), [after](after.json), [security](security.txt). Later supplied logs: [before](evidence/run-2/before.json), [after](evidence/run-2/after.json), [security](evidence/run-2/security.txt). P95 improvement: 96.0% and 94.8%, respectively. Both security logs report valid lookup, 1,000 mismatches, zero exposures and rejection of injection-like input. The table uses the saved test logs. No new test was run for this version. These tests do not prove that the app is fully secure or compare security before and after. Repeat on the same laptop, capture screenshots and record environment details. S3–S5 remain unverified.
