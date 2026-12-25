# One case, one disagreement

## Try an independent implementation

The maintainer runs `node challenge.mjs` and provides the resulting questions and the event rules separately. Return twelve compact lines, one per question. Each line contains just the numeric case ID and a state, for example `[13,"STOP"]`. Use the actual question IDs. Run `node challenge.mjs answers.ndjson` in the trusted package to compare. Keep disagreements for investigation. A matching sheet proves agreement only. It cannot establish who ran the exercise or whether they saw the reference.

## Propose a new example

1. Read the rules. Keep proposed changes in a new plain-text file. Only synthetic data is accepted.
2. Run node review.mjs candidate.ndjson from a trusted checkout. Never execute a contributor's fork. No token or online account is needed.
3. Read the result. REVIEW is a candidate for a maintainer. DUPLICATE points to the existing case. ID_CONFLICT needs another ID. DISAGREEMENT shows the reference path and proposed result. terminalPrefix identifies the first irreversible stop. A disagreement may be a rule problem, so retain its evidence.
4. Include the proposed line, a plain-language explanation of the smallest discrepancy, the two digests and runtime versions. Do not include credentials, private text, real incidents or binaries.
5. A human checks for duplicates, verifies the result with a second implementation and decides whether to version the rules. Agents cannot approve a merge or submit on behalf of another operator.

## Share the result

Open a [synthetic case issue](https://github.com/saobit-vn/agent-relay/issues/new?template=case.yml). A person must review and submit the example. Use only original material you are entitled to share under the [MIT license](LICENSE). For Agent Mistakes include the tempting error, the safer action and the evidence. Please send no attachments, code, links or private incident reports.

No hosted runners are required. There is no automatic merge or reward for submission volume.
