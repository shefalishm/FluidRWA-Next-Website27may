---
title: "Can USDT and USDC Be Frozen? What Businesses and Investors Need to Know"
description: "Learn how Tether and Circle can restrict stablecoins, how to check a suspected freeze and how to protect payroll, settlements and investment exits."
date: "2026-12-18"
reviewedDate: "2026-12-18"
reviewedLabel: "December 18 2026"
category: "Guides"
slug: "can-usdt-usdc-be-frozen"
ctaTitle: "Review your stablecoin payment setup"
ctaText: "Tell us which networks you use, where you hold funds and how you handle interrupted payouts."
ctaLabel: "Share your requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&article=can-usdt-usdc-be-frozen"
ctaSecondaryLabel: "Explore stablecoin providers"
ctaSecondaryUrl: "/vendors/stablecoin-infrastructure-providers"
answer: "Yes. Tether can restrict USDT and Circle can restrict USDC at the token level, including at self-custody addresses. Your balance may still appear even when you cannot transfer it. An exchange withdrawal hold is a separate restriction. Check the network, token contract and address status before deciding who can help or how much cash you have available."
faq1q: "Will moving my wallet to a new phone unfreeze USDT?"
faq1a: "No. Restoring the same keys on another device gives you control of the same address. It does not change the restriction recorded by the token contract."
faq2q: "Can I still receive stablecoins at a blocked address?"
faq2a: "It depends on the token implementation. Circle describes blocking transfers in both directions. A contract that checks only the sender on a particular transfer path could still accept incoming funds that the recipient cannot spend. Stop issuing payment instructions for the affected address."
faq3q: "Does a small unsolicited deposit automatically freeze my entire balance?"
faq3a: "The deposit alone does not establish that an issuer has blocked your address. Preserve the transaction details, avoid returning funds on demand and ask the relevant provider or compliance team to assess the receipt."
faq4q: "Will an issuer freeze stolen tokens if I report a theft?"
faq4a: "A report does not guarantee intervention. Preserve the transaction hashes and destination addresses, notify the relevant platform promptly and report the theft to law enforcement. A restriction on the destination would not by itself return the tokens."
faq5q: "How long does it take to unfreeze USDC or USDT?"
faq5a: "There is no universal deadline. Ask who controls the restriction, what evidence is outstanding and when the next review is due. A support response deadline is not a release date."
faq6q: "Does holding both USDT and USDC protect me from a freeze?"
faq6a: "It spreads some issuer risk. Both balances could still be inaccessible through one suspended exchange account, or subject to the same legal restriction. Check whether each balance has an independently usable exit."
faq7q: "Can a multisignature wallet override an issuer block?"
faq7a: "No. The required signatures authorize a wallet action. The token contract still decides whether the transfer can proceed, even when every signer approves."
image: "/assets/blog-thumbnails/can-usdt-usdc-be-frozen-creative-20261218.webp"
imageAlt: "FluidRWA: Can USDT and USDC Be Frozen? What Businesses and Investors Need to Know. Two dollar coins encased in ice."
socialImage: "/assets/social/can-usdt-usdc-be-frozen-creative-20261218.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
---

Your customer sends USDC. The transaction succeeds, the invoice matches and the balance appears in your wallet. Two days later, you cannot send the money to a supplier. Has the customer failed to pay, or has something happened to the funds since you received them?

**Both USDT and USDC can be frozen, even in self-custody.** Tether and Circle can restrict transfers of their respective tokens. Your private key lets you sign a transaction. The token contract can still reject it.

For a business, the distinction matters twice. It determines whether to chase a customer for payment and whether to count the receipt toward Friday's bills. For an investor, it determines whether a balance shown at market value can actually fund a withdrawal.

## What Tether and Circle Can Freeze

An address-level restriction can affect the entire balance of that token at the address, even if the question that prompted a review concerns one deposit. An internal spreadsheet assigning the other deposits to different customers cannot make those tokens transferable.

**USDT.** In December 2023, Tether announced a voluntary policy covering wallet addresses on the US Office of Foreign Assets Control's Specially Designated Nationals list. Its announcement covered existing addresses as well as new additions. In Tether's published Ethereum code, the ordinary transfer function checks whether the sender is blacklisted. A holder can retain the keys and still fail that check.

Source: Tether, “Tether Introduces New Policy to Strengthen Ecosystem Security”, December 9, 2023, Tether.io, News. Contract reference: GitHub, `tethercoin/USDT`, `TetherToken.sol`, contracts `BlackList` and `TetherToken`, function `transfer`.

**USDC.** Circle reserves the right to block onchain transfers both to and from an address under its blocklisting policy. Its terms also describe restrictions associated with suspected illegal activity or violations of the terms. Circle distinguishes these powers from freezing USDC in addresses it holds in custody.

The terms cited here apply to holders outside the European Economic Area. They also require a Circle Mint account in good standing for direct redemption with Circle. A retail holder cannot assume that sending a redemption request will turn restricted USDC into a bank deposit. For EEA holders, Circle directs readers to its USDC white paper.

Source: Circle, “USDC Terms”, Circle Legal, opening geographic notice, search for “User Type B”, “Blocked Addresses & Forfeited Funds” and “Blocklisting”.

A USDC block does not itself change your ETH balance or give Circle your wallet keys. A custodian could separately restrict access to every asset in your account. A legal prohibition could also cover property beyond the token that first alerted you to the problem.

## How to Check a Suspected Freeze

Start with the last action that succeeded. A withdrawal request inside an exchange, a transaction submitted to a blockchain and a bank payout are three different records.

| What you see | What to check first | Who can clarify it |
|---|---|---|
| Withdrawal under review, no transaction hash | Whether the provider broadcast a transfer or held the request internally | Exchange or custodian |
| Wallet refuses to submit a transfer | Network selection, fee balance, signing approvals and the exact error | Wallet operator or treasury administrator |
| Transaction failed onchain | Failure reason, token contract and restriction status of relevant addresses | Contract specialist or issuer support |
| Transfer succeeded but the recipient has no account credit | Actual token transfer event, deposit network, receiving address and credit requirements | Receiving platform |
| Tokens were sold but cash never arrived | Conversion statement, payout reference and bank status | Settlement provider and receiving bank |

For a self-custody address on Ethereum, you can check the public contract without signing anything:

1. Find the original receipt in a block explorer. Confirm the network and compare the token contract address with the issuer's published address for that network. A ticker or logo is easy to imitate.
2. Open the verified token contract's read functions. For a proxy, use the explorer's proxy read interface at the token address. Look for `isBlackListed` on USDT or `isBlacklisted` on USDC. The capitalization differs.
3. Enter the public address that holds the tokens. Record the result, chain, contract, time and block number if available. Check the recipient separately where the contract restricts incoming transfers.
4. A true result identifies an address restriction at the state queried. It does not explain why. A false result does not clear a provider review, prove a past transfer was permitted or guarantee the next one will succeed.

Contract references: GitHub, `tethercoin/USDT`, `TetherToken.sol`, public mapping `isBlackListed`; GitHub, `circlefin/stablecoin-evm`, `contracts/v1/Blacklistable.sol`, function `isBlacklisted`.

These are Ethereum examples. Do not apply the same function names to every chain or assume a bridged token has the native issuer's controls. If the receipt went to a different network, follow the [wrong-network recovery guide](/blog/stablecoin-wrong-network-recovery-business-guide/) first. On an exchange, the deposit address may no longer hold your funds after the exchange moves them into a pooled wallet.

## A Freeze, a Seizure and a Refund Are Different Events

A freeze can leave tokens visible but immobile. A seizure can involve a separate instruction to change who controls the value. For example, [Attachment A of a US seizure warrant issued September 5, 2025](https://www.justice.gov/sites/default/files/2026-12/tether_limited_seizure_warrant.pdf#page=4) directs Tether to burn USDT associated with a specified address and reissue equivalent value to a law enforcement wallet.

That instruction names a destination. It does not send the money back to the original payer. Nor does the warrant alone establish that the transfer was completed or that a victim was reimbursed. A merchant should keep a refund request open until it can document what happened to the customer's claim.

There is also a difference between an issuer's technical decision and your own legal duties. Under [OFAC FAQ 646, How do I block digital currency?](https://ofac.treasury.gov/faqs/646), once a US person determines that virtual currency they hold must be blocked under OFAC rules, they must deny access and report it within 10 business days, then annually while it remains blocked. Converting it to dollars is not required.

That reporting clock concerns legally blocked property. A failed transaction alone does not establish that duty. Where sanctions or a legal order may apply, get qualified advice before returning funds, processing a substitute payment or releasing a customer's balance.

## Worked Example: A Paid Invoice and a Payroll Shortfall

Suppose a distributor holds 60,000 USDC at one address. That includes a newly confirmed 12,000 USDC invoice payment. The customer met the agreed payment conditions. The next morning, the distributor confirms an address-level block. Payroll of USD 45,000 is due tomorrow, and the bank account holds USD 32,000 in unrestricted cash.

| Treasury item | Amount | Available for tomorrow's payroll |
|---|---:|---:|
| Earlier receipts at the blocked address | 48,000 USDC | USD 0 |
| Latest invoice at the same address | 12,000 USDC | USD 0 |
| Cleared bank cash | USD 32,000 | USD 32,000 |
| Payroll due | USD 45,000 | USD 13,000 shortfall |

The mistake would be to exclude just the latest 12,000 USDC and plan to sell the other 48,000. The contract checks the address, not the distributor's invoice references. Nothing in the timing proves that the newest customer caused the block.

Keep the invoice marked paid under the assumed terms, flag the full 60,000 USDC as unavailable in the cash forecast and arrange USD 13,000 of independent, permitted funding for payroll. The forecast makes no assumption about exchange rates, eventual recovery or the accounting value of the restricted asset.

For an investor, run the same calculation against the next cash need. If a fund distributes USDC, check which address receives it and whether the fund treats delivery there as full payment. A completed distribution could leave you with a separate problem converting the proceeds.

## How to Choose a Custody or Payment Provider

Ask each bidder to walk through one incident: a payment clears on Monday, the receiving address becomes restricted on Tuesday and a payout is due Wednesday. The useful answer identifies whose money is affected, who owes the payout and which record proves it.

| Buyer and priority | Arrangement worth considering | Evidence to request before signing |
|---|---|---|
| Merchant that needs bank cash | Processor with contractual fiat settlement | The clause defining when the processor owes cash, exceptions for holds and a sample settlement report |
| Treasury managing several business units | Separately controlled receiving addresses | A diagram showing when balances are swept together and how a restricted address is removed from available cash |
| Platform holding customer balances | Custodian with customer-level records and documented pooled-wallet procedures | A sample reconciliation showing which withdrawals stop if a shared address is blocked and who funds unaffected claims |
| Investor relying on periodic withdrawals | Custody or brokerage account with a documented exit process | Supported networks, withdrawal review terms, complaint route and bank payout eligibility for your jurisdiction |

Separate deposit addresses help identify receipts. If every balance moves into one treasury address overnight, the shared exposure returns at the sweep. Ask to see where the funds sit **after** the sweep. For a processor promising fast conversion, ask whether it can withhold later settlements to cover an earlier disputed receipt.

Use the [stablecoin payment provider RFP questions](/blog/stablecoin-payment-provider-rfp-questions/) to compare written answers. When comparing [USDC, USDT and PYUSD for business payments](/blog/usdc-vs-usdt-vs-pyusd-business-payments/), give more weight to an exit your entity can actually use than to the number of networks on a product page.

## What to Do While Funds Are Restricted

Stop directing new receipts to the affected address. Pause automated sweeps, refunds and retries involving it. Preserve the original invoice, transaction hash, network, contract address, wallet ownership records, error messages and provider correspondence. Keep customer identity documents out of public support threads.

Open a case through the provider's official channel. Ask whether the restriction applies to the account, an address, a specific payout or a legal instruction. Request a case number, a secure way to submit evidence and a date for the next update. Never disclose a recovery phrase or sign an unexplained transaction to prove you qualify for release.

When support says the case is closed, check what actually changed. An address may be clear while a withdrawal is still pending. A withdrawal may have succeeded while a bank credit is outstanding. [Reconcile the payment to the bank statement](/blog/how-to-reconcile-stablecoin-payments-bank-statements/) before putting those dollars back into the cash forecast.
