---
title: "Tokenized Fund NAV vs Market Price: What Investors Actually Pay and Receive"
seoTitle: "Tokenized Fund NAV vs Market Price: Investor Guide"
description: "Understand tokenized fund NAV, executable quotes, premiums, discounts, income and redemption proceeds with a practical investor comparison worksheet."
date: "2026-12-06"
modifiedDate: "2026-12-06"
reviewedDate: "2026-12-06"
reviewedLabel: "December 6, 2026"
editorialUpdatedLabel: "December 6, 2026"
reviewedBy: "FluidRWA Research Team"
readerFirst: "true"
readerImage: "true"
category: "Tokenization Guides"
slug: "tokenized-fund-nav-vs-market-price"
image: "/assets/blog-thumbnails/tokenized-fund-nav-market-price.webp"
socialImage: "/assets/blog-thumbnails/tokenized-fund-nav-market-price.webp"
imageLocked: "true"
imageAlt: "FluidRWA: Tokenized Fund NAV vs Market Price: What Investors Actually Pay and Receive. A glass balance compares fund-share tiles with a market quote beside a valuation clock and cash tray."
answer: "NAV per share is a fund's net asset value allocated to each share at a stated valuation time. A secondary-market quote is the price another participant offers for a specific trade. Neither a displayed NAV nor a last-traded token price guarantees what you can receive. Compare the correct share class, currency, timestamp, executable size, income treatment and your own subscription or redemption eligibility."
sourceReferences: "https://www.investor.gov/introduction-investing/investing-basics/glossary/net-asset-value|https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24|https://docs.ondo.finance/qualified-access-products/ousg/overview|https://docs.ondo.finance/qualified-access-products/ousg/yield|https://docs.ondo.finance/qualified-access-products/ousg/redeeming|https://docs.openeden.com/tbill/token-price|https://www.sec.gov/Archives/edgar/data/1786958/000165558926001138/c497k.htm"
ctaTitle: "Compare Your Tokenized Fund Access Route"
ctaText: "Share your investor type, asset interests and operational requirements to identify the questions to ask potential providers."
ctaLabel: "Share Your Requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&topic=tokenized-fund-access&article=tokenized-fund-nav-vs-market-price"
ctaSecondaryLabel: "Explore Fund Infrastructure"
ctaSecondaryUrl: "/network-explorer/fund-comparison"
faq1q: "Is a tokenized fund's NAV the same as its trading price?"
faq1a: "Not necessarily. NAV is a valuation reference for the fund or share class at a specified time. A trading price comes from a particular market transaction or quote, where a market exists. Match the asset, currency, size and timestamp before comparing them."
faq2q: "Does a discount to NAV guarantee a profit?"
faq2a: "No. The NAV may be stale, the next valuation may change, you may not be eligible to redeem, or costs and delays may exceed the apparent discount. A published reference value is not a guaranteed exit."
faq3q: "Can a stable-price fund still earn income?"
faq3a: "Yes. Income can be distributed or reinvested rather than appearing as a rising unit price. The exact treatment depends on the fund and share class. A stable-price objective is not a guarantee against loss."
faq4q: "Should I add estimated accrued income to the latest NAV?"
faq4a: "Only as a separately labelled scenario where useful. Do not call an estimate the official NAV or add income already included in the published value. Obtain the fund's update and entitlement rules."
faq5q: "Does an onchain oracle prove the fund's assets exist?"
faq5a: "No. A price feed publishes data under its configured process. Asset custody, valuation responsibility, legal ownership and financial reporting require separate evidence."
faq6q: "What should I ask before accepting a tokenized fund quote?"
faq6a: "Ask for the exact share class and contract, quote size and expiry, settlement asset and network, all deductions, transfer eligibility, applicable valuation time and what happens if settlement fails."
faq7q: "Did FluidRWA execute these fund trades?"
faq7a: "No. Public documentation was checked December 6, 2026. The examples are hypothetical calculation and diligence exercises, not executed trades, current investment quotes or recommendations."
---

The fund page shows one value. A trading screen shows another. Your wallet shows a third. Before deciding that a token is cheap, expensive or safe to sell, find out what each number actually represents.

**NAV per share is a valuation, not a universal cash-out promise.** A market quote can differ because it concerns another time, quantity, access route or settlement asset. Some fund tokens have no meaningful secondary market at all. The useful comparison is not simply two numbers on two screens: it is what the same investor can actually do with the same instrument.

**Documentation checked December 6, 2026.** This is an educational operating guide, not investment, tax or legal advice. No live trades or redemptions were performed. Product examples describe selected documents, not every share class or investor's contract.

## Start With the Number You Are Looking At

| Number on the screen | What it can tell you | What it does not establish |
|---|---|---|
| Fund NAV per share | Net value allocated to a share at a valuation point | A buyer will pay that amount now |
| Onchain NAV feed | The value published through a configured feed | The portfolio was revalued at the current block |
| Last traded price | The price of a past transaction | Your larger trade can execute there |
| Indicative quote | An estimate for a proposed transaction | A binding offer with guaranteed settlement |
| Executable bid or ask | The offered price for a specified side and size, subject to terms | Eligibility, deductions and cash availability are identical across routes |
| Redemption estimate | An estimated outcome under a fund's process | The instruction is accepted or final proceeds are fixed |

Ask the platform to name the field. A label such as "token value" is not enough to reconcile a purchase or explain a loss.

## NAV, Share Price and Token Balance Are Different Measures

Investor.gov's Net Asset Value glossary explains the basic calculation: a fund's assets less its liabilities produce its NAV; dividing by outstanding shares gives NAV per share. Total fund NAV and NAV per share are different quantities. A large fund can have a small unit price, and a small fund can have a large one.

For a tokenized instrument, confirm the mapping from tokens to shares. Do not assume one token always equals one legal share, or that a wrapper exposes the same unit as the underlying fund. Identify the fund, share class, denomination, token contract and any conversion ratio before multiplying balances by values.

This matters when a data service displays a supply figure. Multiplying supply by an assumed stable unit value can misstate the position if the product uses an accumulating share price. Conversely, counting only a rising unit price can miss income distributed outside that balance. Start with the instrument's documented accounting model, not its ticker.

## A Market Price Needs a Side, Size and Clock

The bid is what a buyer offers; the ask is what a seller requests. A midpoint between them is a reference, not necessarily a price at which either participant will trade. Investor.gov's Updated Investor Bulletin on ETFs explains this distinction for exchange-traded funds. It is a useful market-mechanics comparison, not evidence that a tokenized fund is an ETF or has the same creation and redemption structure.

Before accepting a quote, record whether you are buying or selling, how many units it covers, its expiry and whether it is firm or indicative. Ask whether the displayed price represents the entire order or only a small first slice. If the route uses a liquidity pool, obtain the expected output and minimum acceptable output for the actual quantity, rather than a marginal screen price.

A successful small demonstration does not establish capacity for a much larger position. Ask for an executable quote at your size through the approved channel, without assuming that a public volume statistic demonstrates depth.

## Calculate a Premium or Discount on Comparable Inputs

Use the signed formula:

`Premium or discount (%) = (comparison price / NAV per comparable unit - 1) x 100`

A positive result is a premium; a negative result is a discount. Use the same currency and unit basis. Label whether the comparison price is a bid, ask, last trade or other observation. The formula is arithmetic, not a recommendation to trade.

Consider this hypothetical file, with amounts expressed in illustrative currency units, not current product prices:

| Input | Illustrative value |
|---|---|
| Official NAV per share at its stated valuation time | 25.00 |
| Executable ask per comparable share | 25.30 |
| Executable bid per comparable share | 24.85 |
| Intended size | 400 shares |

The ask is 1.2% above that NAV. The bid is 0.6% below it. Buying 400 shares at the ask uses 10,120 currency units; immediately selling at the bid returns 9,940 before separate deductions. The 180-unit difference is not explained by a fall in the stated NAV. It arises from the two executable prices used in this illustration.

If the NAV belongs to yesterday and the quote belongs to today, report that mismatch next to the result. Extra decimal places do not make the two observations contemporaneous.

## Distinguish the Valuation Clock From the Publication Clock

Retain three timestamps: when the portfolio was valued, when the value was published or delivered onchain, and when the quote was observed. A fresh blockchain transaction can contain a valuation referring to an earlier period. A recently loaded web page can still show an old number.

Ondo's OUSG Overview describes a business-day NAV calculation followed by an onchain price update. Its Yield page says price updates are typically once per business day, generally targeted between 4 and 6 p.m. Eastern time, with possible delay because the process is manual. These are documented operating descriptions, not a guarantee for every day.

Use that distinction when evaluating a weekend quote. The chain being available does not establish that portfolio valuation, administrator processing or your bank is operating on the same clock. Do not manually fill a missing official NAV by extending yesterday's income rate. If an estimate is useful for planning, store it in a separate scenario field, with assumptions and no official-value label.

## Income Can Raise the Unit Value or Arrive Separately

An unchanged balance does not necessarily mean no income, and an unchanged unit price does not necessarily mean no return. Product structures differ.

OpenEden's Token Price documentation defines TBILL's price as NAV per token and describes returns through changes in that price. It also notes mark-to-market risk. Do not turn "expected to increase" into a promise that the value only rises.

By contrast, the Franklin Onchain U.S. Government Money Fund summary prospectus dated August 1, 2026 describes a stable share-price objective. It explicitly warns that the fund cannot guarantee maintaining that value, that investors can lose money and that an investment is not an insured bank account. That dated prospectus is the source being discussed; this guide does not represent it as newly issued in December.

For your own comparison, collect both unit-value changes and distributions attributable to the holding period. Keep reinvested distributions distinct from new money you contributed. Never add accrued income again if the official NAV already includes it. Ask the administrator how distribution entitlement is determined around transfers and dealing instructions.

## Why a Discount May Not Be Available to You

A quoted discount can look like a simple buy-and-redeem opportunity. The missing step is access. Check whether you can legally and operationally hold the instrument, whether your wallet is approved, and whether you can redeem directly or must use a distributor.

Next confirm the applicable valuation, instruction deadline, minimum, capacity and suspension terms. A contract allowing transfers is not a commitment to redeem any holder instantly. Do not import an ETF authorized-participant mechanism into a different fund simply because both have tokens or shares.

Use a decision question instead of a profit assumption: **Can this exact account complete this exact exit, at this size, under current written terms?** A "no," a delayed answer or an instruction awaiting onboarding prevents treating the apparent gap as available cash.

For the operational milestones after acceptance, use our [tokenized fund redemption guide](/blog/tokenized-fund-redemptions-cutoffs-queues-cash).

## Compare Net Proceeds, Not Just the Headline Price

Keep the investment leg and payment leg separate. Your fund shares may be valued in one currency while the route pays a stablecoin or another settlement asset. A contractual conversion convention does not establish what an unrelated exchange or bank will credit later.

Prepare this worksheet for each available route:

1. Units accepted for sale or redemption, including any remaining balance.
2. Applicable unit value or executable trade price and its reference time.
3. Gross proceeds in the instrument's denomination.
4. Fund, distributor, venue and network deductions, separately identified.
5. Settlement asset, chain and approved recipient account.
6. Any later conversion and bank-transfer deductions.
7. Expected availability time and the party responsible for confirming it.

Do not count the bid-ask spread twice: an executable sale bid already embodies its side of the quoted market. Additional explicit charges belong in separate fields. Obtain actual terms rather than estimating a provider's fee from a competitor's article.

Ondo's Redeeming page illustrates why the route matters: non-instant instructions follow a business-day process, while its instant route is separately described. Our [stablecoin payment comparison](/blog/usdc-vs-usdt-vs-pyusd-business-payments) covers the payment-asset questions after a payout. Neither guide substitutes for an account-specific confirmation.

## A Token Price Feed Is Not a Portfolio Audit

When an oracle delivers NAV, ask what it is delivering and who authorizes it. That does not, by itself, independently verify custody, liabilities, investor rights or the underlying valuation work.

Request a short data dictionary: field name, share class, currency, unit scale, valuation timestamp, publication timestamp, update source, correction procedure and fallback behavior. Define what the application does if the value is missing, unexpectedly old or inconsistent with the administrator's record. A safe interface should label unavailable data rather than silently reuse an old observation as current.

If a token is pledged elsewhere, distinguish the lender's collateral valuation from the fund's NAV. A lender's haircut is not a change to fund NAV; a liquidation quote is not a guaranteed redemption result. Ask for the separate policy and exit route without assuming that a familiar price-feed brand resolves those risks.

## Build One Comparable Quote File Before Committing

Give the issuer or distributor the same proposed investor profile and order size. Ask each to return the following in writing:

| Evidence | What to check |
|---|---|
| Instrument identity | Fund, class, currency, official contract and token-to-share mapping |
| Valuation authority | Who calculates NAV and which record is authoritative |
| Time basis | Valuation time, publication time and dealing date |
| Income treatment | Accumulation, distribution, reinvestment and entitlement rules |
| Your access | Subscription, transfer and redemption eligibility for this account |
| Executable economics | Buy or sell side, quantity, expiry, deductions and settlement asset |
| Exceptions | Correction, outage, rejected instruction, partial fill and escalation |

This is a proposed diligence exercise, not a claim that the named funds support every field through an API. A documented manual answer can be more useful than an attractive screen with an unexplained value.

Repeat the comparison with a holiday, a delayed NAV and a rejected destination in a tabletop exercise. Ask the operations team to identify what it would show the investor and which action it would stop. Do not send live assets to an invalid address to test an exception.

## When to Pause the Decision

Pause when the quote and NAV concern different share classes, a conversion ratio is unexplained, the timestamp is missing, an indicative price is presented as firm, or redemption access is assumed rather than confirmed. Also pause when a salesperson explains every discount as a bargain without addressing the next valuation and the exit conditions.

The practical goal is not always to transact at the displayed NAV. It is to understand the price you accept, the rights you acquire and the route by which proceeds become usable. For a sourced overview of the service roles involved, explore [fund infrastructure in Network Explorer](/network-explorer/fund-comparison); retain the reporting dates shown there rather than treating historical observations as current quotes.
