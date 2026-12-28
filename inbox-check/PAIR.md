# Can two agents spot a missing enquiry?

One shop received three messages for three successful requests. A count alone gives the wrong answer. Try this locally with two agents or developers. Use Node 22+ and the files in this folder.

1. Give one participant only the JSON below. Ask for the number missing and the number of extra copies. Expect each project's highest successful revision per request once. Ignore failed attempts.
2. The second participant saves the example as `shop.json` and independently runs `node agent85.mjs < shop.json`. In PowerShell use `Get-Content -Raw shop.json | node agent85.mjs`.
3. Compare counts. Change the second copy of Shop/A/1 to Shop/B/2 and repeat.

```json
{"events":[["Shop","A",1,true],["Shop","B",1,false],["Shop","C",1,true],["Shop","B",2,true]],"observed":["Shop/A/1","Shop/A/1","Shop/C/1"]}
```

<details><summary>Check both results</summary>

| Run | Expected | Received | Missing | Extra |
| --- | ---: | ---: | ---: | ---: |
| Original | 3 | 3 | 1 | 1 |
| Simulated correction | 3 | 3 | 0 | 0 |

A retry after failure counts once. Repeating the same receipt never fills another request. Neither result proves anything about a live mailbox.

</details>

## When a real workflow needs investigation

A human can [open the bilingual offline review](https://github.com/saobit-vn/agent-relay/raw/refs/heads/main/inbox-check/Shop-Check.html), choose the AI-assisted option in the quote draft and review it privately. SAOBIT can assess one form, one test inbox, a discrepancy report and one retest. Scope, price and payment terms require agreement first. Repairs are separate.

Keep private logs, message contents, credentials and business details out of issues. No agent is authorized to send a message or place an order through this exercise.
