# Exam Results Management System
AASTMT · Software Architecture · Term 7

AHMED TAREK ELSAYED — 231001534  
Mohamed Amer — 231003600

## Windows setup
Install Node.js 22.13 or newer (22 LTS or newer). Open PowerShell in this folder. No npm dependencies are required. We use Node HTTP and SQLite so there are no extra packages to install.

```powershell
node --version
npm run seed
npm start
```
Open http://localhost:3000. Demo: seat `100001`, national ID `90000000000001` (synthetic), score 1. The database is generated locally, not included in the ZIP.

## Before/after evidence
Stop the server with Ctrl+C. Run `node src/server.mjs before` in one terminal and `npm run measure` in a second. Capture screenshot. Stop server; run `node src/server.mjs after` and repeat `npm run measure`. Run `npm test` with the after server still running. Keep the dataset, machine and request count unchanged. Repeat several times if timings vary. Historical JSON logs are retained separately. Final Windows laptop results and screenshots are in [Evaluation](docs/Evaluation.md) and [final report](docs/ExamResults_Final_Reliability.docx). The two selected drivers are Performance (Database Indexing) and Reliability (Transaction & Rollback). Security is a supporting regression check.

## Import API (optional)
Stop the server. In PowerShell set `$env:ADMIN_TOKEN = 'local-demo-secret'` and run `npm start`. The POST `/api/import` route takes a JSON array of rows; it replaces the entire dataset atomically and rejects invalid or duplicate seats. Use a backup or reseed after demo. Example with PowerShell:
```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/import -Headers @{Authorization='Bearer local-demo-secret'} -ContentType 'application/json' -InFile sample-results.json
```
Excel import is provided as a CSV-to-JSON conversion: save the spreadsheet as CSV UTF-8 with headers seat,national_id,name,score (identifiers as text), then `node scripts/csv-to-json.mjs sample-results.csv converted.json`. Substitute converted.json in the command. No native XLSX parsing or admin web UI is included. Use Postman or PowerShell for admin import.

## Git and coursework
Initialize Git locally, then each student commits their own verified contributions. Suggested split: Ahmed — lookup, database indexing, performance tests; Mohamed — import, security checks and web interface. Both review architecture. The recording is the primary scope reference. The interview, peer review and a separate official change request are not claimed as completed; confirm them if the written brief is also enforced. Record genuine contributions and upload to your own private GitHub repository.

## Project documents
Start with [Architecture](docs/Architecture.md), [practice interview](docs/Interview.md), [utility tree](docs/utility-tree.svg), [evaluation](docs/Evaluation.md), [practice change](docs/Change-Request.md), [practice peer review](docs/Peer-Review.md) and [submission checklist](docs/Submission-Checklist.md). The final reliability revision includes the controlled importer test. Targets are proposed; TA approval is not documented.

### Reliability before/after
Run `npm.cmd run test:reliability` (Windows) or `npm run test:reliability`.
The test invokes the actual importer with identical validated rows in two isolated in-memory SQLite databases. A test-only trigger simulates a failure on the second insert. Before uses autocommit; after uses a transaction and rollback. The HTTP server always uses the safe default after mode. No live student database is touched. Both modes also verify a successful import. This tests recovery from a database statement failure, not power loss or service availability.
