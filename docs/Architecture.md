# Exam Results Management System — Architecture Document
AASTMT | Software Architecture | Term 7

See [final report](ExamResults_Final_Reliability.docx) for names, source excerpts and screenshots.

## Client and scope
Client 4: Exam Results. We chose it because of publication-day traffic, privacy, spreadsheet import failures and limited budget. A local Node.js/SQLite system demonstrates measurable tactics on synthetic data. The benchmark uses 600,000 rows and 200 requests, not 600,000 concurrent users.

## Quality attributes and proposed priorities
| Attribute | Priority | Scenario | Evidence |
|---|---|---|---|
| Performance | Very High | P95 below 300 ms for 200 concurrent lookups | 175 ms, pass |
| Reliability | High | Preserve original rows and leave no partial new rows when an import write fails | 2/2 retained; 0 partial, pass |
| Security | High | No disclosure in 1,000 mismatches | 0 exposures, pass |
| Availability | High | Recovery within 60 seconds | Proposed, untested |
| Modifiability | Medium | Adapt import format within 2 hours | Proposed, untested |
| Cost | Medium | Minimize infrastructure | No cost benchmark |

[Utility tree](utility-tree.svg): selected drivers are Performance (H,H) and Reliability (H,M). Security (H,M) and Availability (H,M) are supporting attributes; Modifiability (M,L). Ratings denote importance and architectural difficulty. Data integrity is a supporting outcome of reliable import. Targets are not confirmed interview answers.

## Design decisions and tactics
- Performance: unique SQLite seat index in `src/results.mjs`; before drops index, after creates it. Same prepared query in both. Mean 4008 to 170 ms; P95 7743 to 175 ms. Index maintenance and storage are potential costs.
- Reliability: `src/import.mjs` wraps replacement in a transaction with rollback. `scripts/test-reliability.mjs` compares autocommit and transaction in isolated databases with a simulated second-insert failure. HTTP import always defaults to the safe transaction. Before loses both original rows and leaves one partial incoming row; after preserves both and leaves none. Both valid imports pass. Potential write contention/transaction overhead; no direct authentication improvement.
- Security remains enabled: input validation, parameterized dual-ID lookup, minimal result, generic error, no-store, admin-token protection. Not a separate before/after comparison. No production TLS, rate limiting or encrypted storage is claimed.

## Evidence and views
See [Evaluation](Evaluation.md), [final Word report](ExamResults_Final_Reliability.docx), [screenshots](evidence/final/screenshots), [modules](modules.svg), [runtime](runtime.svg), [deployment](deployment.svg) and [sequence](sequence.svg). One local process remains a single point of failure. No availability recovery or full-scale fault injection was tested.

## Handle a change
See [Change-Request](Change-Request.md). The recording is interpreted as explaining changes from baseline to selected tactics; a separate official feature change and actual peer review are not claimed.

## Technical debt
`src/server.mjs` combines routing, parsing, authorization and error handling. Extracting separate handlers is a candidate refactor. No verified Git churn ranking is claimed. After genuine commits, inspect history with `git log --name-only --format=""`. See [Defense](Defense.md).
