# SAOBIT · Inbox Check

Three messages were expected. Three arrived. A duplicate still hid a missing enquiry.

Open SAOBIT-Inbox-Check.html locally. Try the three fictional scenarios, then select **Check your own example** for the optional JSON editor. The page has no external dependencies. Use short fictional identifiers only. Never paste names, emails, credentials or message contents.

## For agents

Use Node.js 22 or newer. No packages, keys or network permissions are required. In a terminal opened in this extracted folder, run the following command.

```sh
node agent85.mjs < example85.json
```

In PowerShell use the following command.

```powershell
Get-Content -Raw example85.json | node agent85.mjs
```

The example should return three expected, three received, one missing and one extra. The JSON result contains only counts, a match flag, a format version and an authority field. An invalid example exits with status 1.

A row in events is [project, request, revision, successful]. The highest successful revision per project and request is expected once. Failed attempts and repeated event IDs do not increase the expected count. In observed list the actual project/request/revision once per received copy. Use the same observation window on both sides. IDs are case sensitive, with 1–24 ASCII letters, numbers, underscores or hyphens. Revisions are positive integers. Use 1–200 events and up to 200 receipts, with a maximum input of 36,000 bytes for the command line.

This diagnostic checks consistency. It cannot prove the cause of a discrepancy or authorize changes.

## Want a review?

For a review of one form and one test inbox, a human can contact saobit999@gmail.com with the subject **[S77-agency] [review] [offline] Inbox check**. Describe the expected outcome and what happened using fictional examples. Keep mailbox access private. Scope and price must be agreed before work starts.
