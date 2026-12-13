---
title: "Cutting a Lambda receipt API from 30 seconds to 1"
description: "How batching MySQL writes and EventBridge events, without giving up atomic transactions, made a production receipt-processing API 30x faster."
date: 2026-12-13
tags: [aws, lambda, performance, mysql, eventbridge]
project: "Replenishment & Stock Master Engine"
draft: true
---

<!--
  DRAFT: only visible in `npm run dev`. Set `draft: false` (and update `date`) to publish.
  Everything below is a scaffold built from facts already on the site. Replace each TODO with
  your own words; a post is worth reading because of the specifics only you know.
-->

A receipt-processing API in a production retail system took around **30 seconds** per call. After the changes below it takes about **1 second**, with the same all-or-nothing guarantees.

> TODO: One or two sentences of context. What does this API do for the business, who calls it, and why did 30 seconds hurt (timeouts, retries, store staff waiting)? Keep client details at the level you're allowed to share.

## Where the time went

> TODO: How did you find the bottleneck? Logs, X-Ray traces, CloudWatch timings, adding timers by hand? Show one number that made the cause obvious, e.g. "N rows × M ms per round trip".

The short version: the handler did its work **one row at a time**. Every line in a receipt meant a separate MySQL write, and every change emitted its own EventBridge event, so a large receipt paid for hundreds of network round trips in sequence.

## Fix 1: batch the database writes, inside one transaction

Row-by-row writes became batched queries inside a single atomic transaction, so either the whole receipt is stored or none of it is.

```java
// Illustrative shape only. TODO: replace with a simplified, sanitised version of the real code.
try (Connection conn = dataSource.getConnection()) {
    conn.setAutoCommit(false);
    try (PreparedStatement ps = conn.prepareStatement(
            "INSERT INTO receipt_line (receipt_id, sku, qty) VALUES (?, ?, ?)")) {
        for (ReceiptLine line : receipt.lines()) {
            ps.setLong(1, receipt.id());
            ps.setString(2, line.sku());
            ps.setInt(3, line.qty());
            ps.addBatch();
        }
        ps.executeBatch();
    }
    conn.commit();
}
```

> TODO: Anything that surprised you, e.g. driver settings such as `rewriteBatchedStatements`, batch size limits, lock contention, or deadlocks you had to design around.

## Fix 2: batch the events

Individual event emissions became batched EventBridge `PutEvents` calls.

> TODO: How did you handle `PutEvents` limits (entries per request, payload size) and partial failures (`FailedEntryCount`)? What happens if the database commit succeeds but publishing fails?

## Keeping it correct

The point was to get faster **without** giving up consistency under peak retail traffic.

> TODO: How did you prove nothing broke? Tests, a shadow run, comparing outputs, a staged rollout?

## Results

| | Before | After |
|---|---|---|
| Response time | ~30 s | ~1 s |
| Database round trips per receipt | TODO | TODO |
| Event-publishing calls per receipt | TODO | TODO |

## What I'd do differently

> TODO: The most valuable section for readers and interviewers. What would you change with hindsight? What's the next bottleneck?
