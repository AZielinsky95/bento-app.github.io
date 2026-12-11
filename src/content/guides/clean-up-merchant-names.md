---
title: How to clean up messy bank merchant names
description: Turn bank shorthand like "AMZN Mktp" or "SQ *BLUE BOTTLE" into names you recognise, automatically and for good. A Bento recipe using one merchant rule.
published: 2026-12-11
updated: 2026-12-11
category: Tips & Tricks
related: track-the-cost-of-a-trip, import-a-bank-statement, connect-bank-account-plaid
---

Bank transactions rarely use the name on the shop sign. You get "AMZN Mktp US*2K4", "SQ *BLUE BOTTLE COF" or "TST* JOES PIZZA 0412". It makes your spending hard to scan, and it splits one merchant into several rows on your dashboard.

This recipe from Bento's **Tips & Tricks** fixes it with a single rule: **one rule fixes them for good.**

## Step 1: Add a rule

Open **More → Rules** and add a rule.

For the condition, choose **Merchant**, then **contains**, and type the part of the messy text that's always the same, like `AMZN Mktp`. Keep it short: "AMZN Mktp" catches every variation, while the full "AMZN Mktp US*2K4…" would only match that one charge.

## Step 2: Set the merchant

For the action, choose **Set Merchant** and enter the name you want to see, like **Amazon**.

<!-- fig:merchant-rule -->

## Step 3: Apply to past transactions

Turn on **Apply to past transactions**. Bento renames every matching transaction you already have, and every new one from now on.

<!-- cta -->

## Common cleanups

| Bank shows | Rule: merchant contains | Set merchant |
|---|---|---|
| AMZN Mktp US*2K4 | AMZN Mktp | Amazon |
| SQ *BLUE BOTTLE COF | BLUE BOTTLE | Blue Bottle Coffee |
| UBER *EATS PENDING | UBER *EATS | Uber Eats |
| TST* JOES PIZZA | JOES PIZZA | Joe's Pizza |
| APPLE.COM/BILL | APPLE.COM/BILL | Apple |

## Rules can do more than rename

Besides **Set Merchant**, a rule's action can be:

- **Set Category**, so every Uber Eats order lands in Restaurants, not Taxi & Rideshare.
- **Add Tags**, so every charge from your co-working space gets a "Work" tag.

Rules can also match on **Amount**, **Account**, **Category** or **Date**, which is how the [trip recipe](/guides/track-the-cost-of-a-trip) tags everything between two dates.

## Let Benii write the rules

If you have a lot of messy names, ask Benii: "Add a rule" or "Recategorize transactions". Benii proposes the rules, you review them, and you create them all at once from the review screen.

Clean merchant names also make **Merchants** widgets more useful. **Top Habits** and **Top Spending** group by merchant, so "Amazon" shows up as one line instead of five.
