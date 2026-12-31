---
title: "USDC Deposit Confirmed but Not Credited: What to Check First"
description: "Trace a missing USDC deposit from the transaction hash to an exchange balance. Check token versions, confirmations, deposit limits and the evidence to send support."
date: "2026-12-31"
reviewedDate: "2026-12-31"
reviewedLabel: "December 31, 2026"
category: "Payments & On-Ramps"
slug: "usdc-deposit-confirmed-not-credited-exchange"
answer: "If a USDC transfer is confirmed but your exchange balance has not changed, find the token transfer to your exact deposit address on the correct network. Compare its token identifier, amount and any required memo with the receiving account’s instructions. If they match, check the exchange’s confirmation threshold and deposit status. Hold any replacement payment until you know what happened to the original."
ctaTitle: "Compare how payment providers handle delayed deposits"
ctaText: "Tell us the networks you use, where deposits arrive and how your team investigates missing credits."
ctaLabel: "Share your requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&article=usdc-deposit-confirmed-not-credited-exchange"
ctaSecondaryLabel: "Explore stablecoin infrastructure providers"
ctaSecondaryUrl: "/vendors/stablecoin-infrastructure-providers"
faq1q: "How long should a confirmed USDC deposit take to appear?"
faq1a: "Check the receiving platform’s current requirements for the particular network and its service status. A transaction can enter a block before it reaches the number of confirmations required for credit. Escalate if that requirement is met and the deposit is still missing."
faq2q: "Why does the explorer show a different To address from my deposit address?"
faq2a: "On Ethereum a transaction can call a token contract or payment service. Expand the token transfers and check the destination and amount of the relevant USDC movement. The outer transaction’s destination may be the contract handling the payment."
faq3q: "What if a USDC deposit is on hold?"
faq3a: "Follow the instructions in the receiving account. Kraken, for example, directs customers to support for an On hold deposit. A second payment cannot clear the first deposit’s review."
faq4q: "Will sending the difference fix a deposit below the minimum?"
faq4a: "Do not assume deposits are combined. Kraken explicitly warns that a later qualifying deposit will not restore an earlier deposit that failed its minimum. Check the policy for your account before transferring more."
faq5q: "Can I give support my transaction hash?"
faq5a: "Use the provider’s authenticated support channel. A public transaction hash lets support trace the transfer, but anyone who sees it may learn about the wallets involved. Keep account records private and never share your recovery phrase."
faq6q: "Can USDC be credited but unavailable for withdrawal?"
faq6a: "Yes. A provider can apply different conditions to trading and withdrawals. Check deposit history, the trading balance and the amount eligible for withdrawal separately."
image: "/assets/blog-thumbnails/usdc-deposit-confirmed-not-credited-exchange-creative-20261231.webp"
imageAlt: "FluidRWA: USDC Deposit Confirmed but Not Credited: What to Check First. A brass coin hangs in the chute of a red sorting machine."
socialImage: "/assets/social/usdc-deposit-confirmed-not-credited-exchange-creative-20261231.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
sourceReferences: "https://support.kraken.com/articles/360000292886-cryptocurrency-deposit-fees-and-minimums|https://help.coinbase.com/en/exchange/crypto-transfers/deposit-pending-unconfirmed-transaction|https://developers.circle.com/stablecoins/usdc-contract-addresses|https://ethereum.org/en/developers/docs/data-and-analytics/block-explorers/|https://support.kraken.com/articles/360000674066-cryptocurrency-deposit-statuses|https://support.kraken.com/articles/usdce-support-ending-arbitrum-optimism-polygon|https://help.coinbase.com/en/coinbase/getting-started/crypto-education/what-is-a-transaction-hash-hash-id|https://support.kraken.com/articles/203325283-cryptocurrency-deposit-processing-times|https://eips.ethereum.org/EIPS/eip-20|https://help.coinbase.com/en/coinbase/privacy-and-security/avoid-scams/tech-support-scams"
---

At 4:05 a distributor sends over a receipt for 18,750 USDC. At 4:12 the warehouse calls. The truck is loaded, the driver is waiting and the order still shows an unpaid balance. Could someone please look at the green check mark on the receipt and release the goods?

The person who sent the money can see a successful transaction. The person holding the stock can see an empty account. Both can be right.

Before asking the customer to pay again, find out which record is missing. A transfer to a deposit address, a credit on an exchange account and a payment applied to an invoice are three separate entries. Each has a different owner. You can often narrow the search down to one of them while the driver is still on the phone.

## Where did the payment stop?

Ask the sender for the network, the transaction hash or signature, the amount sent and the time with its time zone. On the receiving side, open the deposit history for the account named in the payment instructions. Get the original instructions sent to this customer, too. You will need them if the address or supported network has since changed.

| What you can establish | Who should investigate next | Question to answer |
| --- | --- | --- |
| The sender has a withdrawal reference but no public transfer record | Sending service | Did the service actually broadcast this withdrawal, and on which network? |
| The transaction succeeded but no matching USDC transfer appears | Sender or payout operator | Which transfer in this transaction belongs to our invoice? |
| The right transfer appears and the exchange says Confirming | Receiving team | Has it reached this asset and network’s credit threshold? |
| The transfer matches but there is no deposit entry after the threshold | Receiving platform | Did the deposit reach an address and token route eligible for this account? |
| The exchange credited the deposit but the invoice remains open | Accounts receivable | Which receipt was assigned to the customer’s order? |
| The deposit is visible but withdrawals are unavailable | Treasury or account support | Is there a separate withdrawal restriction? |

This guide uses a fictional business invoice and a hosted exchange account. If the money went straight to a wallet your company controls, there may be no exchange deposit entry to find. Start by checking the receiving wallet on the correct network and whether its interface displays the asset.

## How to read the receipt without mistaking the contract for the customer

An email from the sending platform might contain two long references. One locates the withdrawal inside that platform. The other lets you find a transaction on the network. Keep both. [Coinbase’s transaction hash guide](https://help.coinbase.com/en/coinbase/getting-started/crypto-education/what-is-a-transaction-hash-hash-id) illustrates where to look for the public reference. Start with the explorer linked from your own provider or network documentation rather than a link in a forwarded screenshot.

Here is what the receiving clerk might see in a simplified example on Ethereum:

- Transaction status: success.
- Transaction destination: a payment service’s contract.
- Native value: 0 ETH.
- Token transfer one: 18,750 USDC to the distributor’s deposit address.
- Token transfer two: 320 USDC to another supplier.

The zero beside ETH is not the USDC amount. And the contract shown at the top is not necessarily the intended payee. In this example the service processed two customer payments together. You want the transfer that names your destination and the amount you expected.

The [Ethereum token standard](https://eips.ethereum.org/EIPS/eip-20) describes the transfer record for tokens that follow it. You can use the [block explorer guide](https://ethereum.org/en/developers/docs/data-and-analytics/block-explorers/) to get oriented. Look at the token, sender, recipient and value together. For a batch, save the position of the relevant transfer in the transaction if the explorer provides one. That gives support a way to distinguish the two payments even though both share a transaction hash.

What if the customer sends a screenshot of a successful approval for 18,750 USDC? An approval permits another party to spend under specified terms. Look for the transfer recording the actual movement to your destination. A receipt that shows only the approval leaves the payment itself unaccounted for.

## The right address can still receive the wrong version of USDC

Take the deposit instructions from the receiving account and compare three details with the transfer: the network, the identity of the token on that network and the full recipient address. Check a required memo or tag separately when the deposit screen specifies one. Do not use a ticker or a matching pair of first and last characters as your only check.

[Circle publishes the identifiers for native USDC](https://developers.circle.com/stablecoins/usdc-contract-addresses) by network. That list answers a narrow question: which asset does Circle issue here? Only the receiving platform can tell you which deposits it accepts for your account. Its answer can change even when a wallet’s previous transfer to the same destination worked.

For example, [Kraken’s notice on bridged USDC](https://support.kraken.com/articles/usdce-support-ending-arbitrum-optimism-polygon) set November 16, 2026 as the date it disabled USDC.e deposits on Arbitrum, Optimism and Polygon. Native USDC remained supported on those networks. The notice gave a separate December 14 date for withdrawals of the bridged version.

Consider two invoices paid on Polygon, one in October and one in December. Both payers say they chose “dollars” from a wallet. The October receipt is useful evidence of past practice. It cannot establish whether the version sent in December qualifies for deposit. Compare the actual asset identifiers with the instructions in force at the time of each transfer.

If the route differs, preserve the payment details and ask the receiving service what it can do for that specific transfer. Our [wrong-network recovery guide](/blog/stablecoin-wrong-network-recovery-business-guide) explains why the answer depends in part on who controls the destination. Avoid a second transfer until the team has established the status of the first and agreed who can approve any replacement.

## How many confirmations are enough?

An explorer may display a successful outcome as soon as the transaction appears in a block. The receiving service can have its own rule for how much additional network activity it requires before making the deposit available.

[Coinbase Exchange describes its pending balance](https://help.coinbase.com/en/exchange/crypto-transfers/deposit-pending-unconfirmed-transaction) in terms of required network confirmations. [Kraken publishes processing times](https://support.kraken.com/articles/203325283-cryptocurrency-deposit-processing-times) by asset and network. Use the product you actually have. A figure copied from a different exchange, or from a support example for Bitcoin, tells the warehouse little about this USDC payment.

Suppose a receiving service in a training exercise requires 20 confirmations and the explorer currently shows 14. Six confirmations remain under that counting convention. That subtraction gives the team a reason to wait. It does not guarantee a time the truck will leave. If the service later shows 25 confirmations and there is still no deposit entry, the useful question changes: did the service recognize the incoming transfer?

Before opening a case, check the receiving service’s status page for the network and its current deposit instructions. A notice about withdrawals alone does not establish that incoming deposits are paused. Save the notice and time if it covers the affected incoming route.

## When a test payment is too small to answer the question

A supplier agrees to accept a trial deposit before a larger invoice. You request a transfer of 10 USDC. The sending service deducts a 1 USDC fee from the amount and the actual transfer shows 9. In this illustrative case the receiver requires a minimum deposit of 10. You have just tested a payment the receiving account was never going to accept.

Compare the amount that arrived with the minimum for that exact route. If the sender paid a separate network charge in another asset, there may be nothing to subtract from the USDC amount. Read the receipt before taking a second fee out of the calculation.

[Kraken’s minimum deposit policy](https://support.kraken.com/articles/360000292886-cryptocurrency-deposit-fees-and-minimums) warns that subminimum deposits can be lost even when a later transfer meets the minimum. It directs customers to the signed-in deposit page for current figures. The 10 USDC threshold in this example is hypothetical. Another provider can have a different rule, including how it handles small payments.

This matters even on a large invoice. A customer may split one purchase into a test and a balance. A 9 USDC test followed by 18,741 USDC adds up to 18,750 on the network. If the service credits only the second transfer, the receivables team has 18,741 available to apply. The 9 remains an exception. Agree who will bear that difference rather than rounding it away or issuing an automatic demand for another 18,750.

When the test is going to a supplier who has just changed their payment instructions, [verify the supplier’s new wallet first](/blog/verify-supplier-wallet-change-stablecoin-payments). Receipt of a small transfer cannot establish the recipient’s authority to collect the invoice.

## What if the deposit is credited but you still cannot use it?

The most revealing screenshot may be the deposit detail inside the receiving account. The [Kraken status guide](https://support.kraken.com/articles/360000674066-cryptocurrency-deposit-statuses) distinguishes a deposit under manual review from one still accumulating confirmations. It also describes a Credited stage for certain assets where trading is available before withdrawal. Some deposits skip that stage.

For a finance team, the difference is practical. If a customer’s 18,750 is already credited to your account, requesting a replacement because you cannot withdraw it risks collecting twice. Find the account restriction separately. If you can withdraw the balance but your invoice still says unpaid, look at how the receipt was matched.

Imagine two distributors each owe 18,750 USDC on the same day. Your receiving platform processes one deposit into a shared account. Searching by amount now gives you two plausible invoices. Ask each payer for its transfer reference and compare the destination, network and transfer record against the platform’s entry. If both buyers used the same payout service, the public sending address alone might identify that service rather than the customer.

Assign the deposit once. Keep the other invoice open until there is evidence for it. The [stablecoin reconciliation guide](/blog/how-to-reconcile-stablecoin-payments-bank-statements) follows the money further if you convert the proceeds and need to match them to a bank credit.

## A support request that gets to the missing record

Here is a sample for the original order. Replace the bracketed fields from your own account and use the receiving service’s authenticated help channel.

**Subject: Missing incoming USDC deposit on [network], 18,750 USDC, [date and time UTC]**

“We expected 18,750 USDC in [account or portfolio reference]. The sender’s withdrawal ID is [reference]. The public transaction is [hash]. The relevant token transfer is [transfer position if available], from [source] to [full destination], using [token identifier]. Our deposit instructions at the time specified [asset, network and any required reference]. We saw [confirmation count or network status] at [UTC time]. The receiving account currently shows [exact status or no entry]. Can you confirm whether you identified this transfer and whether it qualifies for credit? If it has already been credited, please provide the account entry reference so we can reconcile it.”

Attach only relevant, redacted evidence. Do not post an account statement under a public support thread. [Coinbase’s warning about support impersonation](https://help.coinbase.com/en/coinbase/privacy-and-security/avoid-scams/tech-support-scams) describes requests for passwords, recovery phrases and codes. Keep those private. A stranger offering to unlock a deposit through a new transfer is a reason to disengage.

## What to tell the customer while the truck waits

Use the most specific statement your evidence supports. “We found the 18,750 USDC transfer to our deposit address and are waiting for the exchange to credit it. Please don’t send a duplicate. We’ll update you at 5 p.m.” That gives the customer a next step without promising that the exchange will finish by five.

If your commercial team decides to release the goods before credit, record who accepted the risk under your existing terms. A warehouse exception should not change the finance record to paid.

When the case closes, keep the transfer reference, the deposit entry and the invoice allocation together. Next time a driver calls, the team can look up which of the three is missing and ask the right person for it.
