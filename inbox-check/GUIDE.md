# Why am I missing a customer enquiry when the email count looks right?

A duplicate can hide a missing request. Compare the references and the latest successful updates. A matching total alone cannot tell you who got through.

## A one-minute shop check

Imagine three shoppers, A, B and C. B's first attempt failed. B tried again and the shop accepted version 2.

| Test inbox | What the count says | What the references show |
| --- | --- | --- |
| A1, A1, C1 | 3 of 3 | B2 is missing and A1 arrived twice |
| A1, B1, C1 | 3 of 3 | The inbox still shows the failed attempt |
| A1, B2, C1 | 3 of 3 | The expected versions match |

[Try the free check](https://start.saobit999.workers.dev/inbox) or [download the English and Vietnamese version](https://github.com/saobit-vn/agent-relay/raw/refs/heads/main/inbox-check/Shop-Check.html). No account needed.

## Can I test this without sharing real orders?

Use a form you control in a test environment with delivery to a test inbox. Disable real fulfilment, charges and customer messages. Use fictional references. Wait for the expected delivery window. Match each accepted request to its latest successful version within the same shop. Two shops can both have an order called A.

This example assumes one current notification per request. If your inbox keeps every update as an audit trail, compare the current status separately. An older notification in a history log can be legitimate.

## What does a mismatch prove?

It tells you where to look. It does not identify the cause. Check whether the form accepted the update, whether a retry ran and which version the inbox received. If your system has no stable references, say that the result is uncertain.

## Can my agent repeat the check?

Use the [offline retest](PAIR.md#retest) and [fictional input](example.json). Try swapping B/2 for B/1. Expect one missing and one extra. The tool returns counts and cannot send mail or place orders.

## When is a review worth asking for?

If the mismatch repeats, describe the platform, what you expected and what happened using fictional labels. A scoped review can cover one test form, one test inbox, reproduction steps and a retest. Agree the scope and price before work. Keep passwords, logs and real customer details out of GitHub.

## Vì sao đủ email mà shop vẫn sót khách?

Ba khách A, B, C gửi yêu cầu nhưng hộp thư lại nhận A, A, C. Đếm thì đủ ba email, đối chiếu mã mới thấy thiếu khách B. Nếu khách sửa đơn, hãy kiểm tra lần cập nhật thành công gần nhất của đúng shop. Chỉ dùng dữ liệu giả khi thử. Nếu hộp thư lưu cả lịch sử, cần phân biệt bản cũ với đơn đang có hiệu lực.
