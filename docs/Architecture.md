# Exam Results Management System — Architecture Document
**AASTMT | Software Architecture | Term 7**

AHMED TAREK ELSAYED — 231001534  
Mohamed Amer — 231003600

## 1. Client and scope
Client 4: Exam Results. The client expects 600,000 students to access results starting at 9 AM on publication day. We focused on four problems: the three-hour outage last year, result privacy, spreadsheet import errors and the small budget. We use test data and one local server. Our test uses 600,000 records, not 600,000 users at the same time.

## 2. Interview and quality attributes
Our target numbers are listed in [Interview.md](Interview.md). We still need to confirm them with the TA.

|ID|Source|Stimulus|Artifact|Environment|Response|Measure|
|---|---|---|---|---|---|---|
|S1|Students|200 simultaneous valid requests|Lookup API|600,000 rows; peak|Return correct results|P95 <300 ms|
|S2|Unauthorized callers|1,000 requests with mismatched ID|Lookup API|Published data|Deny results|0 exposures (100% blocked in defined test)|
|S3|Students|Service interruption|Server|Publication day|Restore service|Within 60 seconds (proposed, untested)|
|S4|Administrator|Invalid spreadsheet rows|Importer|Before publication|Reject invalid batch and retain existing data|100% of defined invalid rows rejected (not formally tested)|
|S5|Developer|New spreadsheet format|Import module|Maintenance|Adapt importer|Within 2 hours (proposed, untested)|

[Utility tree diagram](utility-tree.svg): importance and architectural difficulty. S1 (H,H), S2 (H,H), S3 (H,M), S4 (H,M), S5 (M,L). S1 and S2 are the implementation drivers. These are our initial ratings.

## 3. ADD
Round 1 — Performance (S1). Goal: P95 below 300 ms for 200 concurrent requests. We chose one modular application with SQLite and a unique seat index. We did not choose a full table scan because it is slow. We also avoided microservices to keep the setup simple. Indexing adds storage and write overhead.

Round 2 — Security (S2). Goal: zero exposures in 1,000 mismatched-ID attempts. We chose server-side matching of both identifiers in a parameterized query, minimal result fields, generic 404, input validation and no-store responses. We rejected seat-only lookup because seat numbers can be guessed. We also avoided caching results in the browser for privacy. Both benchmark modes retain identity verification. No TLS, throttling or encrypted storage is provided.

## 4. Evidence
See [Evaluation.md](Evaluation.md) for both separate sets of supplied measurement logs. S1 and S2 meet their targets in the recorded runs; S3–S5 are not verified. Zero failed requests does not prove recovery after an outage.

## 5. Change request and peer review
See [Change Request](Change-Request.md) and [Peer Review](Peer-Review.md). These are examples for practice. We still need the actual TA change request and a review of another group.

## 6. Views
See four SVG diagrams in this folder: modules, runtime, deployment, sequence.

## 7. Architectural decisions
ADR-01: Index seat number. Context S1; alternatives full scan or in-memory caching. Decision: unique SQLite index. Evidence P95 169 ms in test. Cost: additional disk and write work.

ADR-02: Match both identifiers in one prepared statement. Context S2; alternative separate queries or returning a full record then hiding fields in UI. Decision: enforce both predicates server-side and project minimal fields. Cost: no account recovery or stronger identity proof. Production needs further privacy and security controls.

## 8. Technical debt
From reading the code, we think server.mjs is a good candidate because it handles routes, request parsing, authorization and errors. Refactor into route handlers and middleware; add import tests, streaming validation, rate limits and secure administration. We found this by reading the code, not by checking Git history. After genuine commits, use PowerShell:

```powershell
git log --name-only --format="" | Where-Object { $_ } | Group-Object | Sort-Object Count -Descending | Select-Object -First 3 Count,Name
```
Record actual highest-change file, explain why and estimate fix. Git evidence pending.

## 9. Defense practice
Ahmed: why index, how P95 computed, why single process, what baseline changes. Mohamed: how prepared query protects privacy, why atomic import, how invalid inputs are rejected, how UI uses API. Both: explain limitations, run tests and discuss TA change. Source: Architecture Project – Requirements (pp. 1–2).
