---
title: How to import a PDF or CSV bank statement
description: Turn a PDF statement or CSV export from your bank into categorized transactions in Bento. Where to find the file, how the import works, file limits, and fixes for common errors.
published: 2026-12-11
updated: 2026-12-11
category: Guides
related: track-money-without-linking-a-bank, log-expenses-with-your-voice, build-a-budget-dashboard
---

If you track your money manually, typing in a month of transactions is the part nobody enjoys. Bento can read a **PDF statement** or a **CSV export** from your bank or credit card, sort each transaction into a category, and let you check everything before it's saved.

This guide covers where to find the right file, how the import works, the file limits, and what to do when a file won't import.

## Before you start

- **You need a manual account to import into.** Imports go into manual accounts, so if you haven't made one, see [how to track your money without linking a bank](/guides/track-money-without-linking-a-bank).
- **One account per file works best.** If a CSV covers several accounts, Bento asks you to pick one to import.

## Step 1: Get the statement from your bank

1. Open your bank's app or website and go to the account you want to import.
2. Look for **Statements**, **Documents** or **Export transactions**.
3. Download either a **PDF statement** or a **CSV export**, and save it to the Files app on your iPhone.

If your bank's app doesn't have an export, try its website. Most banks offer both PDF statements and CSV downloads there.

**PDF or CSV?** Either works. A CSV export lets you pick an exact date range, which is handy for a big backfill. A PDF statement is what most people already have.

## Step 2: Start the import

On the **Transactions** tab, tap **+**, then **Import from file**. You can also open **More → Accounts**, tap **⋯** on a manual account and choose **Import statement**.

<!-- fig:add-transactions-sheet -->

Pick your file in the iOS file picker. Bento works out whether it's a PDF or a CSV on its own.

## Step 3: Keep using the app while it processes

A small banner at the bottom of the screen tracks the import. Tap it to see the current stage (**Uploading**, **Analyzing** or **Organizing**) and roughly how long is left. A typical statement takes under a minute. You don't need to wait: browse your dashboards, and tap the banner when it says **Ready to review**.

<!-- fig:import-stages -->

If you close the app halfway through, the import picks up again when you come back.

## Step 4: Review and add the transactions

Nothing is saved until you've checked it. On **Review Your Transactions**:

1. Check the account under **Importing to**.
2. Swipe left on any row to delete it, such as a duplicate you'd already added by voice.
3. If you see something like **3 Transactions Need Info**, Bento wasn't sure about those. Open them, fix any details, then tap **Confirm all 3**.
4. If some transactions are older than the account's balance, Bento asks **Update account balance?** Leave it off if your balance already includes them, or turn it on to add them to it. The balance printed on the statement isn't imported.
5. Tap **Add 48 Transactions** (the number matches your file).

<!-- fig:import-review -->

<!-- cta -->

## File limits

| | PDF | CSV |
|---|---|---|
| Maximum size | 12 MB | 8 MB |
| Maximum length | 40 pages | 10,000 rows |
| Maximum transactions | 10,000 | 10,000 |

If a file is too large or too long, export a shorter date range and import it in parts.

## When a file won't import

- **"That PDF is a scan."** The PDF is an image with no text in it, such as a photographed page. Download a CSV export instead, or a PDF statement straight from online banking.
- **"Couldn't open that PDF."** The file is password-protected. Remove the password, or download the statement again without one, and try again.
- **"Some rows are missing an account."** The CSV mixes several accounts. Export one account at a time.
- **"That file's too large" or "too long."** Use a shorter date range.
- **"Too many imports."** You've imported a lot in a short time. Wait a little and try again.

## After the import

- Add [tags](/guides/track-the-cost-of-a-trip) to group spending across categories, such as a trip or a renovation.
- Turn messy bank text like "AMZN Mktp" into clean names with a [merchant rule](/guides/clean-up-merchant-names).
- Ask Benii to "Suggest budgets based on my spending" once you have a month or two of history.
