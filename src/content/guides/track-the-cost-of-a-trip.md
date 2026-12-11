---
title: How to track what a trip really costs
description: See what a vacation costs as it happens, separate from your everyday budget. A Bento recipe using one rule, an event dashboard and a tag widget.
published: 2026-12-11
updated: 2026-12-11
category: Tips & Tricks
related: budget-a-project-with-a-tag, build-a-budget-dashboard, questions-to-ask-ai-about-your-spending
---

Trip spending is scattered across categories: flights under Travel, hotels under Lodging, dinners under Restaurants, train tickets under Transport. Category totals can't tell you "the Japan trip cost $1,737". A **tag** can.

This recipe comes from **Tips & Tricks** in the Bento app. It takes three steps: **a rule, a dashboard and a widget**.

## Step 1: Ask Benii for a rule

Open Benii, Bento's AI assistant, and describe the trip:

> Create a rule that tags everything from July 1 to July 14 as Japan trip

Benii drafts a rule (if the transaction date is between July 1 and July 14, add the tag **Japan trip**) and shows it as a card. Tap **Review** to check it, then **Finalize**. Turn on **Apply to past transactions** so bookings you've already made get tagged too (it's off by default), and tap **Create Rule**.

If you just say "Add a rule for my trip", Benii asks for the dates and the tag name.

<!-- fig:benii-trip-rule -->

Prefer to do it yourself? Go to **More → Rules**, add a rule with a **Date** condition and an **Add Tags** action, and turn on **Apply to past transactions**.

## Step 2: Add a dashboard for the trip

Tap **+** on the Dashboards tab and choose **Add Dashboard**. Under **Dashboard Type**, pick **Event** ("For trips, projects or one-time events") and name it after the trip. Leave **Date Mode** on **Fixed** and set **From → To** to the trip dates. An event dashboard can cover up to a year.

<!-- fig:dashboard-event -->

Keeping the trip on its own dashboard means it doesn't clutter your everyday view, and when the trip ends you still have a complete record.

## Step 3: Add a widget for the tag

On the new dashboard, tap **+** and choose **Add Widget**. Switch to tag widgets with the tag icon at the bottom of the gallery, tap the spending preview, and select **Japan trip**. The widget shows the running total as you spend, and you can double-tap it to see every transaction behind the number.

Worth adding too:

- **Categories → Top Spending** to see where the trip money went: food, transport or shopping.
- **Merchants → Top Spending** to see which places took the most.

<!-- cta -->

## Variations

- **Pre-trip bookings:** if you booked flights months earlier, tag them by hand. Open the transaction, tap **Tags** under Grouping, and select the trip.
- **Several trips a year:** use a tag per trip ("Japan trip", "Lisbon weekend") and compare them later with a **Tags → Compare** widget.
- **Work travel:** tag reimbursable expenses, then ask Benii "Tag transactions above $500 as Reimbursable" or filter the Transactions tab by tag when it's time to file.

## Why this works

Tags sit on top of categories. Every transaction keeps its normal category, so your everyday budgets stay accurate, and the trip tag adds a second view that cuts across all of them. The same idea works for weddings, renovations and side projects. See [budget a project with a tag](/guides/budget-a-project-with-a-tag).
