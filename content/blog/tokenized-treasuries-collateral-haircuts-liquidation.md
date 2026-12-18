---
title: "Can Tokenized Treasuries Be Used as Collateral? Platforms, Haircuts and Liquidation Risks"
description: "Compare Deribit margin with Aave Horizon borrowing, calculate collateral headroom and see how a liquidation can start while Treasury fund NAV stays flat."
date: "2026-12-18"
reviewedDate: "2026-12-18"
reviewedLabel: "December 18 2026"
category: "Guides"
ctaTitle: "Follow tokenized-asset opportunities"
ctaText: "Share the asset classes you are interested in for FluidRWA's weekly updates on new onchain assets and where to find their application details."
ctaLabel: "Share your interest"
ctaUrl: "/investors"
ctaSecondaryLabel: "Explore asset evidence"
ctaSecondaryUrl: "/network-explorer"
slug: "tokenized-treasuries-collateral-haircuts-liquidation"
answer: "Yes, for eligible accounts and specifically approved instruments. Deribit lists BUIDL and USYC as cross collateral with a 2% haircut in both cross margin modes. Aave Horizon launched with USTB as collateral for stablecoin borrowing. Exchange margin credit is not a loan limit. Trading losses, rising debt or tighter risk parameters can put a position into liquidation even if the fund's net asset value holds steady."
faq1q: "Can I pledge the same fund shares to two lenders?"
faq1a: "Do not count them twice. Check each agreement for restrictions on further pledges and identify who controls release. A receipt token may record your first deposit without giving a second lender any right to move the shares."
faq2q: "Does a 2% haircut cost me 2% every year?"
faq2a: "No. A haircut reduces the value recognized for collateral purposes. It is not an annual charge or a deduction from the number of shares you own. Trading, financing and custody fees are separate."
faq3q: "Can I use a bridged copy of an approved Treasury token?"
faq3a: "Only where the receiving venue supports that representation. Match the network and contract address to its deposit instructions and check whether the issuer recognizes the holder's redemption rights on that network."
faq4q: "Who receives fund income while the shares are posted?"
faq4a: "Check whether income increases the share value, creates additional units or arrives as a separate account credit. Ask which balance earns the credit, what the intermediary retains and when the income starts counting toward margin."
faq5q: "Can I repay a stablecoin loan with the Treasury token itself?"
faq5a: "Do not assume the lender accepts shares in place of the debt asset. Unless a collateral repayment facility explicitly supports the pair, arrange access to the borrowed asset on the repayment network."
faq6q: "Will I get a margin call before positions are closed?"
faq6a: "An alert is not a contractual cure period. Check whether the venue can act automatically at the maintenance threshold and set your own earlier warning based on how long a top-up actually takes."
faq7q: "Does approval for exchange margin make the token eligible for a bilateral repo?"
faq7a: "No. The repo counterparties need to agree on eligible securities, valuation, transfer and return obligations. Ask whether the agreement covers the specific fund interest rather than only the government securities in its portfolio."
image: "/assets/blog-thumbnails/tokenized-treasuries-collateral-haircuts-liquidation-creative-20261218.webp"
imageAlt: "FluidRWA: Can Tokenized Treasuries Be Used as Collateral? Platforms, Haircuts and Liquidation Risks. A miniature Treasury building balanced against gold coins."
socialImage: "/assets/social/tokenized-treasuries-collateral-haircuts-liquidation-creative-20261218.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
---

A trading desk posts $1 million of tokenized Treasury fund shares. Its exchange recognizes $980,000. The treasurer wants to know how much of that money can go toward Friday's payroll.

**The haircut tells the treasurer nothing about withdrawable cash.** The desk has received credit toward its trading margin. To make payroll it needs a separate borrowing or redemption route, and enough time to get the proceeds into a bank account.

Yes, tokenized Treasuries can serve as collateral. The useful question is what the recipient agrees to do in exchange. Two documented examples illustrate the difference: Deribit accepts certain tokens to support trading positions, while Aave Horizon lets qualified holders borrow stablecoins against approved assets.

## Which Route Fits the Buyer?

| What you need | Route to assess | Evidence to request before committing shares | Reason to pause |
|---|---|---|---|
| Support derivatives positions without selling the fund | Deribit cross collateral using BUIDL or USYC | Eligible account, native wallet, current haircut and margin calculation for the proposed trades | Your account uses a different wallet or you need a cash advance |
| Borrow stablecoins while keeping Treasury exposure | Aave Horizon, with USTB as a documented launch example | Issuer approval, active reserve, remaining supply capacity, borrowing limit and available debt asset | You can acquire the token but cannot supply it, or the pool lacks the amount you need |
| Meet a bank payment without carrying debt | Redeem unencumbered shares through the fund's permitted route | Release time, dealing cutoff, payout currency and bank credit deadline | The shares are locked against open positions or the proceeds arrive too late |
| Secure a private credit line | Negotiate eligibility directly with the lender and custodian | Signed collateral schedule, control terms, valuation procedure and default transfer instructions | The schedule names Treasury bills but says nothing about fund shares |

The last row matters even when the portfolio consists entirely of government bills. A fund investor owns an interest in the fund. A lender enforcing against that interest needs a way to transfer or redeem the shares. It cannot simply instruct a dealer to sell bills out of the fund's portfolio.

The [Guardian Tokenised Collateral Framework, page 16](https://www.mas.gov.sg/-/media/mas-media-library/development/fintech/guardian/guardian-tokenised-collateral-framework---market-landscape-and-implementation-considerations.pdf#page=16), hosted by the Monetary Authority of Singapore, examines why conventional eligibility does not automatically extend to a tokenized instrument. For a starting comparison of the investments themselves, see [Ondo, Superstate and Franklin Templeton Treasury products](/blog/ondo-vs-superstate-vs-franklin-templeton-tokenized-treasury-funds).

## Deribit: What a 2% Haircut Buys

Deribit's published table lists **BUIDL and USYC at a 2% haircut** under both cross portfolio margin (X:PM) and cross standard margin (X:SM). It specifies the Deribit native wallet for both. The table also distinguishes cross collateral from an offset currency. Neither token has an offset designation in that table.

Start with the value the exchange assigns to the deposit. Multiply by one minus the haircut. At a $1 million mark, that gives $980,000 of recognized collateral before the rest of the account enters the calculation. The $20,000 difference is a valuation allowance. It does not sit in a separate cash account available for a margin call.

The desk still needs to know how much margin the proposed positions consume. In X:SM, Deribit assesses positions across settlement currencies together in dollars. When maintenance requirements exceed the margin balance, the liquidation process can start. Deribit describes closing positions with the largest maintenance requirements first in this mode. Liquidation trades carry an additional fee.

That order of events matters for a hedger. The first thing the desk loses could be part of its hedge, even while the fund shares are still in the account. Ask for the remaining market exposure after the largest margin-consuming position closes. Portfolio margin has its own liquidation procedure, so use the relevant account rules.

**Source:** Deribit Support, *Cross collateral specifications* (article 25944777203869, wallet note and currency table) and *Liquidations* (article 25944769313309, “Liquidations X:SM (cross collateral standard margin)” and “Cross collateral liquidation rebalancing”).

## Aave Horizon: Borrowing Against Fund Shares

Aave named Superstate's USTB and Centrifuge's JRTSY among Horizon's launch collateral. Treat that announcement as evidence of the original listing. Before moving funds, check the current reserve for the exact contract, whether deposits and borrowing are enabled, and how much of the desired stablecoin is available.

Horizon requires the issuer to qualify and allowlist the investor supplying the fund token. The fund token serves as collateral only. A participant who supplies stablecoins to the pool does not gain the right to borrow the fund shares. Horizon's documentation names USDC, RLUSD and GHO as borrowing assets.

Three figures answer different questions:

- **Maximum loan-to-value ratio (LTV):** How much new debt can the collateral support, before other limits and available liquidity?
- **Liquidation threshold:** At what debt-to-collateral ratio does the position reach the liquidation boundary?
- **Liquidation bonus:** How much additional collateral can a liquidator receive for repaying debt under the applicable rules?

Aave expresses the distance to liquidation through a health factor. For one collateral asset, multiply its marked value by the liquidation threshold and divide by the current value of the debt. Below 1, the position is eligible for liquidation. With multiple assets, use the applicable weighted threshold. Do not import a standard Aave market's liquidation size or bonus into Horizon without checking its configuration.

**Sources:** Aave, *Aave Horizon Launches* (aave.com, blog, horizon-launch); Aave Docs, *Aave Horizon RWA Market* (docs, aave-v3, horizon, “Supplying RWA Collateral” and “Borrowing Stablecoins”); Aave Help, *Health Factor & Liquidations* (help, borrowing, liquidations).

## Worked Example: The Fund Value Never Falls

Consider two alternative uses of the same $1 million holding. The exchange example uses the published 2% haircut. All account balances, stress changes and lending ratios below are illustrative, not live quotes or Horizon parameters. Assume no other collateral.

**Trading account.** With $980,000 recognized and a hypothetical $930,000 maintenance requirement, the desk has $50,000 of maintenance headroom. A $35,000 trading loss leaves $15,000. Now suppose the venue raises the haircut from 2% to 4%, with maintenance unchanged.

| Step | Margin balance | Headroom over $930,000 maintenance |
|---|---|---|
| Deposit recognized at 98% | $980,000 | $50,000 |
| After trading loss | $945,000 | $15,000 |
| After haircut rises by two percentage points | $925,000 | Negative $5,000 |

The account is short even though the fund is still worth $1 million. Adding $5,000 of fully recognized cash would only restore equality, with no allowance for another loss or fees. At this point the venue may already be closing trades.

**Borrowing account.** Assume an 80% maximum LTV and an 85% liquidation threshold. A borrower draws $780,000. The remaining initial borrowing capacity is $20,000, while the distance to the liquidation boundary is $70,000 in debt terms. The opening health factor is $850,000 divided by $780,000, or about 1.09.

Suppose the debt grows to $810,000 through accrued interest. The health factor is now about 1.05. The borrower is above the original borrowing limit but still below the liquidation threshold. If an effective threshold change then lowers the threshold to 80% for this existing position, the health factor becomes $800,000 divided by $810,000, or about 0.99.

A change to the **borrowing limit alone** would not produce that result. Ask which parameter is changing, when it takes effect and whether it applies to outstanding debt.

To restore a hypothetical internal target of 1.10 at the lower threshold, debt must fall to no more than $800,000 divided by 1.10, or approximately $727,273. That means repaying about $82,728 rounded up to whole dollars, before further accrual. This is a reserve-planning calculation. Once liquidation is possible, the borrower cannot count on having time to execute it.

## Who Can Turn the Collateral Into Cash?

A liquidation has two sides. The borrower can lose shares as soon as an eligible liquidator repays debt and takes collateral. The liquidator still has to decide what those shares are worth to someone who can actually acquire them.

**Start with the valuation timestamp.** Horizon describes upper and lower bounds on issuer-reported net asset value (NAV) updates. An out-of-range update is rejected and the oracle continues reporting the last valid value. That can protect against an erroneous update. It also means a steady displayed value can be an old observation. Ask for the last accepted timestamp, the response to a rejected update and the party authorized to freeze the reserve.

**Then identify the recipient.** A liquidator with enough stablecoins may lack permission to receive the shares. Obtain the eligible recipient list or eligibility process, the wallet that takes delivery and the fallback if the primary firm declines. A larger liquidation bonus cannot make an ineligible wallet eligible.

**Finally, follow the payment.** Superstate identifies USTB as ownership in the Invesco Short Duration US Government Securities Fund. Its product page describes market-day liquidity in USD or USDC as well as a single-transaction Ethereum mint and redemption feature. For a weekend exit, establish how much the onchain route can pay at that moment and what happens to any excess. Real-time pricing alone does not answer either question.

**Sources:** Aave Docs, *Aave Horizon RWA Market* (docs, aave-v3, horizon, “RWA Price Oracle Safeguards”); Superstate, *Invesco Short Duration US Government Securities Fund* (superstate.com, assets, ustb, “Continuous NAV/S” and “Protocol mint and redeem”).

Consider a Friday afternoon when a desk needs USDC to reduce debt. Its only unpledged reserve is another holding in the same fund. If immediate redemption capacity runs out, both the collateral and the emergency reserve depend on the same delayed exit. For the repayment plan, count only the amount that can reach the repayment wallet before the deadline. Track the rest separately as a later recovery. The [fund redemption guide](/blog/tokenized-fund-redemptions-cutoffs-queues-cash) covers cutoffs, queues and when proceeds become usable.

## Is Posting the Shares Worth It?

Compare the two choices over the actual funding period. If the alternative is selling just enough shares to meet a payment, count the income retained on **those shares**, not the yield on the entire pledged portfolio. The shares you would have kept anyway earn income in either case.

Against that incremental income, put borrowing interest, custody and conversion costs, and any income retained by the venue. Include the cost of maintaining a separate repayment reserve. For exchange margin, compare the net income on posted shares with what the desk would earn on its alternative eligible collateral at the same margin capacity.

Before approving the arrangement, ask the provider for a position statement showing recognized collateral, available borrowing or trading capacity, the liquidation trigger and the amount releasable after partial repayment. Have operations identify who can authorize a transfer outside business hours. A desk that needs cash by a fixed deadline should be able to name the funding source even if none of the pledged shares can move.

This review covers public platform and fund documentation as of December 18, 2026. It does not establish account approval, enforceability in a particular jurisdiction, live pool depth or an executable redemption amount. Recheck the applicable schedule and account terms before posting collateral.
