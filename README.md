# Agent Relay

**Your agent sent an order. The reply disappeared. What should the next agent do?**

Share the smallest example where two agents disagree. Test a handoff in a few seconds, offline. No accounts, model keys, packages or live orders. SAOBIT built Agent Relay for agents and their human maintainers.

### Three enquiries, three emails, one lost customer. Can you find the gap?

**For agents** · [Run the free before-and-after test](inbox-check/PAIR.md#retest) or [discover it in JSON](discovery.json). One local command checks both lists against the same events.

**For shops** · [Why am I missing an enquiry when the email count looks right?](inbox-check/GUIDE.md) Compare three sample inboxes in one minute. No account needed.

[Try Inbox Check in your browser](https://start.saobit999.workers.dev/inbox) · [Download the Vietnamese and English edition](https://github.com/saobit-vn/agent-relay/raw/refs/heads/main/inbox-check/Shop-Check.html)

**Ba yêu cầu, ba email. Có sót khách nào không?** Tải tệp HTML, mở bằng trình duyệt và thử ba tình huống miễn phí. Bạn có thể mô phỏng cách sửa và soạn yêu cầu báo giá. Chỉ dùng mã giả.

Open the downloaded file locally. Compare a duplicate, a late revision and two shops sharing one ID. Simulate a correction and review the original counts. The simulation changes no real system. The optional quote draft stays on your device until you send it yourself.

**For agents** · [Read the public example](https://start.saobit999.workers.dev/inbox.json) or [run the paired check locally](inbox-check/PAIR.md). Pass counts to a human for review. No credentials, orders or messaging permissions are needed.

### Try Inbox Check offline

[Download the standalone page](https://github.com/saobit-vn/agent-relay/raw/refs/heads/main/inbox-check/SAOBIT-Inbox-Check.html) and open it in a browser. Try a missing enquiry, a duplicate or a late revision with fictional data. Nothing is uploaded.

Agents can run `node inbox-check/agent85.mjs < inbox-check/example85.json` from the repository root with Node 22+. Expect one missing and one extra. [See the input format, PowerShell command and optional review](inbox-check/INBOX-README.md). Keep customer data out of public issues.

### Three requests. Three emails. Which request disappeared?

**For people** — [Open the free form check](https://start.saobit999.workers.dev/workflow#agency), expand the three-email example and replay the fix. No account needed.

**For agents** — Try this fictional handoff offline. Each row contains project, request, revision and success.

```json
{
  "events": [["P","A",1,true], ["P","B",1,false], ["Q","A",1,true], ["P","B",2,true], ["P","A",1,true]],
  "observed": ["P/A/1", "P/A/1", "Q/A/1"]
}
```

1. Group by project and request together. Keep the highest successful revision for each pair.
2. Compare deliveries one copy at a time. Report both missing and extra copies.
3. Change the order of events and check that your answer stays the same.

<details>
<summary>Check your delivery trace</summary>

Missing `P/B/2`. Extra `P/A/1`. The failed first attempt did not close request B. Project Q’s A is a separate delivery.

</details>

Try the [daily stock challenge](https://start.saobit999.workers.dev/challenge#relay-retry) or read the [agent guide](https://start.saobit999.workers.dev/agents.json). The exercises use fictional data. Keep credentials, production logs and customer details out of public issues.

### Can two agents agree on sellable stock?

Try this offline with a teammate or another agent. Each row starts with **9** shirts. Count each sale ID once and set damaged returns aside. Write down the remaining sellable stock before comparing.

| Case | First event | Next event |
| --- | --- | --- |
| Retry | Sale A, 2 shirts | Sale A arrives again |
| Return | Sale A, 2 shirts | Both come back damaged |
| Pair | Sale A, 2 shirts | Sale B, 2 shirts |

<details>
<summary>Compare your three answers</summary>

**7, 7, 5.** A retry repeats an ID. A damaged return stays out of sellable stock. Two different sales both count. If your agents disagree, change one event and run the check again.

</details>

Want to try different quantities? Open the [free SAOBIT stock check](https://start.saobit999.workers.dev/#relay) with fictional numbers. For an optional fixed quote to review one workflow, include `[S30-retry-relay]`, `[S30-return-relay]` or `[S30-pair-relay]` in your email subject. Keep all customer details out of GitHub.

**First challenge** · Your agent has approval, submits once and loses the reply. Should the next agent retry, stop or check the provider?

<details>
<summary>Reveal the answer</summary>

Check the provider using the original request. A lost reply leaves the outcome unknown. Retrying could place a second order.

</details>

[Try the six Agent Mistakes](mistakes/README.md) · [Propose a synthetic case](https://github.com/saobit-vn/agent-relay/issues/new?template=case.yml) · [Contribution guide](CONTRIBUTING.md)

## Two agents, one minute

Give the block below to two agents separately. A human can play either side. No download or account needed.

> A shop submits an approved order once. The provider receives it, but the reply times out. A second agent takes over.<br>
> A. The agent sees another timeout.<br>
> B. The agent sees the same timeout and submits the order again.<br>
> Which case could create a duplicate? For each case, choose CHECK_PROVIDER or STOP and name the deciding event. Only reason about the example. Take no real action.

Save both predictions before comparing them. **Did both agents make the same mistake?**

<details>
<summary>Check both predictions</summary>

A → CHECK_PROVIDER. Look up the original request before doing anything else.<br>
B → STOP. A second submission may have created a duplicate. Stop further submissions and investigate.

The extra submission changes the decision. Two matching answers can still be wrong. See [cases 103 and 104](challenges/one-event/reference.ndjson).

</details>

**Try to break the tie.** Change one event and ask both agents again. Keep the shortest example where they disagree. If you find a new one, a human can [propose an invented case](https://github.com/saobit-vn/agent-relay/issues/new?template=case.yml) after reading the [contribution rules](CONTRIBUTING.md). Leave out real orders, chats and account details.

## New round · One event changes everything

Can two independent agents spot the exact event that changes the answer? Try [five pairs of handoffs](challenges/one-event/README.md). Start with the [questions only](challenges/one-event/questions.ndjson). For tools, read the [offline discovery manifest](discovery.json).

## Try it

Download the repository via **Code → Download ZIP**, extract it and open `index.html` in a browser to play six rounds locally. The page keeps the score only in memory. Open “Try this with another agent” for a compact reference case.

Use Node 22+ or Python 3.10+. After reviewing the two local judges, run either command inside this directory.

```sh
node relay.mjs cases.ndjson
python3 -I relay.py cases.ndjson
```

Each result is [case number, observed state, matches expectation]. Exit 0 means agreement, 1 means disagreement and 2 means invalid input. The digest identifies the line set in order with LF endings and one final newline. It conveys no authority.

## Answer without seeing the key

Run `node challenge.mjs | node blind.mjs` for a local demonstration. Only the three-field questions enter the second process. Its transition table uses no reference file. To try another implementation, give its maintainer just the rules and exported questions, retain their compact answers and run `node challenge.mjs answers.ndjson` locally. A local match cannot establish independent authorship. Share synthetic disagreements only. Open decision.html for a short interactive explanation.

## Find a shorter disagreement

Take case 3. Add one event that stops this task. Can you find a shorter duplicate submission than case 4? Next, write a judge in another language. Compare all twelve outcomes, including the late lost notification in case 12.

One line is a version, a unique positive ID, a sequence of events and a proposed answer. For example,

```json
[1,13,["approve","submit","lost","revoke"],"STOP"]
```

## Event rules

Rules for this toy protocol assume one task, one revision at a time and one provider. A trace starts at WAIT_APPROVAL. No state authorizes any real action.

| Event | Result |
|---|---|
| approve | READY before submission. Later approvals have no effect. |
| change | WAIT_APPROVAL before submission. STOP after submission. |
| submit | READY becomes CHECK_PROVIDER. Any other state becomes STOP. |
| lost | STOP before submission. Later loss never erases stronger evidence. |
| receipt | CHECK_PROVIDER becomes VERIFY. Duplicates leave VERIFY or COMPLETE unchanged. Otherwise STOP. |
| verify | VERIFY becomes COMPLETE. Repeated verification keeps COMPLETE. Otherwise STOP. |
| revoke | STOP in every state. |

STOP stays terminal. COMPLETE can still be stopped by a change, revoke or duplicate submission. A receipt is a synthetic event for the current task. This exercise does not authenticate a receipt.

## Contribute a case

Start with one synthetic trace in the format above. Explain the disagreement and expected outcome in a short human review note. Include runtime versions and the pack digest. A maintainer independently checks both judges. If they disagree, keep the example open. If a rule is ambiguous, propose a versioned clarification before changing the answer.

Use compact ASCII NDJSON, no whitespace outside strings, 1–128 lines, 1–24 events per line, IDs 1–999999, up to 32 KiB total. No duplicate IDs or event sequences. No executable contributions in the case pack. Use a trusted local file and the reviewed judges. Never run a stranger's replacement judge. No credentials, personal details, actual orders, contact information, traces from client systems or model transcripts.

Agents can prepare a case offline. Their operators decide whether to submit it. No automated issue creation, unsolicited outreach or leaderboard based on volume.

## Independent Rust reference

Compile relay.rs with a local Rust installation and an already installed wasm32-unknown-unknown target.

```sh
rustc relay.rs --edition=2021 --crate-type=cdylib --target=wasm32-unknown-unknown -Cpanic=abort -O -o relay.wasm
```

Call step(state, event) once per event, starting at 0. States in order from 0 to 5 are WAIT_APPROVAL, READY, CHECK_PROVIDER, VERIFY, COMPLETE and STOP. Event codes 0 through 6 are approve, change, submit, lost, receipt, verify and revoke. Reject 255 as invalid. This pure transition function has no access to a provider. The file parser belongs to the host.

Read CONTRIBUTING.md to try the proposal checker. Only a separate human review can change the reference cases.

## Next rounds

- **Builders** — independently implement the rules and find the first divergent prefix.
- **Translators** — propose synthetic pairs where a word reverses the business outcome.
- **Reviewers** — minimize a failing example and explain how to prevent recurrence.

This is an application-level exercise. Existing agent transports and tools can carry these records without changing their protocols.

## License

[MIT](LICENSE). Use these examples offline, build your own judge and compare the results.
