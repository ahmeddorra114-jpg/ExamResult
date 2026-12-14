# Requirements Elicitation — Practice Interview
Project: Exam Results System

We prepared these questions and sample answers for a 10-minute practice discussion with a classmate acting as the client. This is not a record of a completed interview.

| Question | Proposed answer |
|---|---|
| How fast should lookup be? | 200 concurrent requests; P95 below 300 ms. |
| How should results be protected? | Match seat and national ID; block all 1,000 mismatched-ID attempts in the defined test. |
| How quickly should service recover? | Within 60 seconds on publication day. |
| What about invalid spreadsheet rows? | Reject 100% of rows violating defined validation rules; retain existing data. |
| How quickly should import adapt? | Within two hours. |

We put performance and security first because students need fast and private access to their results. We still need to confirm the numbers with the TA.
