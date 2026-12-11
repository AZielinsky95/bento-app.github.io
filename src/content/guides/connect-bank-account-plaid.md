---
title: How to connect your bank to Bento with Plaid
description: Link your bank, credit card and savings accounts to Bento through Plaid so transactions sync automatically. Step-by-step setup, what Bento can see, and what to do if a connection fails.
published: 2026-12-11
updated: 2026-12-11
category: Guides
related: track-money-without-linking-a-bank, build-a-budget-dashboard, track-subscriptions-and-recurring-bills
---

Connecting your bank is the fastest way to get your spending into Bento. Once an account is linked, new transactions arrive on their own, already sorted into categories, and your dashboards stay current without any typing.

Bento connects to banks through [Plaid](https://plaid.com/), the service many finance apps use to link bank accounts. The connection is **read-only**: Bento can see balances and transactions, but it can never move money or make a payment from your account.

## Before you start

- **Have your online banking login ready.** You sign in to your bank inside Plaid's window, not in Bento. Bento never sees or stores your bank password.
- **Bank connections need a Bento subscription.** If you'd rather not link a bank at all, you can [track everything manually](/guides/track-money-without-linking-a-bank) instead.
- **Plaid works with most banks and credit unions in the US and Canada**, including credit cards and savings accounts.

## Connect your first bank during setup

When you open Bento for the first time, it asks how you'd like to track your money.

<!-- fig:tracking-choice -->

1. Tap **Connect with Plaid**.
2. Search for your bank and select it.
3. Sign in with your online banking username and password. Some banks send you to their own website or app to approve the connection, then bring you back.
4. Choose which accounts to share. You can pick only the ones you want Bento to track, such as your chequing account and one credit card.
5. When Plaid finishes, you're back in Bento and your transactions start loading.

The first sync can take a little while, especially for accounts with a long history. You can keep exploring the app while it runs.

## Add another bank later

You can link more banks at any time:

1. Open the **More** tab and tap **Accounts**.
2. Tap **+** in the top corner.
3. Choose **Connect with Plaid** and follow the same steps.

<!-- fig:add-account-choice -->

The same sheet has a **Manual Tracking** option for cash, or for any account you'd rather update yourself. You can mix both: linked accounts for your main bank, manual accounts for cash or a bank Plaid doesn't support.

<!-- cta -->

## What Bento does with a connected account

- **Transactions are categorized automatically.** You can change a category, add tags, or set up [rules](/guides/clean-up-merchant-names) so the same fix happens every time.
- **Balances feed your dashboards.** Account widgets show spending, money coming in, cash flow and wallet totals for the accounts you choose.
- **Recurring charges get spotted.** Bills and subscriptions show up on the [Recurring widget's calendar](/guides/track-subscriptions-and-recurring-bills).
- **Benii can answer questions about it.** Ask Bento's AI assistant things like "Where does my money go?" and it uses your connected transactions to answer. See [questions to ask Benii](/guides/questions-to-ask-ai-about-your-spending).

## If the connection doesn't work

Bank connections occasionally fail: the bank's login page times out, a security check interrupts the flow, or the bank isn't available through Plaid.

- **Try again from More → Accounts.** A second attempt often works, especially if the bank asked you to approve the login in its own app.
- **Check that you can sign in to your bank's website normally.** If your bank wants a password reset or a new security question, do that first.
- **Use a manual account for now.** If you leave the Plaid window without connecting, Bento asks what got in the way and offers to set up manual tracking instead. You can [import a PDF or CSV statement](/guides/import-a-bank-statement) to bring in your history, then connect the bank later.

## Privacy, in short

- Bento uses read-only access through Plaid and can't move money.
- You choose which accounts to share.
- Bento doesn't sell your data. Read the full [privacy policy](/privacy) for details.

If something isn't working, [contact the Bento team](/help).
