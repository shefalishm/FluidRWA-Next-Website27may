---
title: "Stripe vs Adyen vs Checkout.com: Multiple Partial Captures"
description: "Compare split shipment payments on Stripe, Adyen and Checkout.com. Follow a 240 USD order through two captures, a cancellation, a timeout and a partial refund."
date: "2026-12-27"
reviewedDate: "2026-12-27"
reviewedLabel: "December 27, 2026"
category: "Vendor Comparisons"
slug: "stripe-vs-adyen-vs-checkout-com-multiple-partial-captures"
answer: "For split shipments, Stripe uses an eligible PaymentIntent with manual capture and multicapture available. Adyen requires multiple partial captures to be enabled for the relevant setup. Checkout.com exposes NonFinal and Final capture types. Check that the first capture leaves enough authorization for the next shipment and that the last one releases the unused balance."
ctaTitle: "Discuss your split shipment payment requirements"
ctaText: "Tell us where you sell, which methods you accept and how your warehouses split orders."
ctaLabel: "Share your requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&article=stripe-vs-adyen-vs-checkout-com-multiple-partial-captures"
ctaSecondaryLabel: "Compare payment providers"
ctaSecondaryUrl: "/vendors/payments-stablecoins"
comparisonItems: "Stripe|Adyen|Checkout.com"
faq1q: "Can a store charge one card authorization twice?"
faq1a: "Yes, when the account, payment method and specific authorization support multiple captures. Confirm this before the first shipment. A standard single partial capture can close the remaining balance."
faq2q: "Can a second warehouse use the original order reference?"
faq2a: "It can share the order reference, but each shipment needs its own capture instruction and a reliable way to distinguish a retry from a new shipment."
faq3q: "Does a successful authorization guarantee settlement?"
faq3a: "No. Capture, subsequent processing and payout are distinct. Reconcile the capture response and any later failure notices against the settlement report."
faq4q: "Should a cancelled item be refunded?"
faq4a: "If that item was never captured, there is no captured amount for it to refund. Close or release the unused authorization according to the provider’s supported process."
faq5q: "Is multicapture the same as an installment plan?"
faq5a: "No. Multicapture uses an existing authorization for several eligible captures. An installment arrangement has its own credit or payment terms and collection schedule."
faq6q: "What does final capture mean when the amount is below the order total?"
faq6a: "It tells the processor that no more captures are intended against that authorization. Check its release behavior and the remaining amount rather than treating the difference as a refund."
image: "/assets/blog-thumbnails/stripe-vs-adyen-vs-checkout-com-multiple-partial-captures-creative-20261227.webp"
imageAlt: "FluidRWA: Stripe vs Adyen vs Checkout.com: Multiple Partial Captures. A red handbag in a shipping box beside a second parcel and payment card."
socialImage: "/assets/social/stripe-vs-adyen-vs-checkout-com-multiple-partial-captures-creative-20261227.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
sourceReferences: "https://docs.stripe.com/payments/multicapture|https://docs.stripe.com/api/payment_intents/capture|https://docs.stripe.com/payments/place-a-hold-on-a-payment-method|https://docs.adyen.com/online-payments/capture/|https://api-reference.checkout.com/tag/payments|https://support.checkout.com/hc/en-us/articles/26443377835794-Partial-capture-action-limit"
---

A customer buys a handbag, a wallet and a scarf for 240 USD. The handbag ships from Delhi today. The wallet arrives from a second warehouse tomorrow. Nobody can find the scarf.

If you capture 140 USD for the handbag this afternoon, will the other warehouse be able to collect 70 USD tomorrow? That depends on a setting that may have been decided long before the packing team scanned its first label.

A processor can support a partial capture and still close the authorization as soon as the first parcel leaves. For an online retailer, that distinction can determine whether a paid order turns into a call asking a customer to authorize their card again.

## Stripe, Adyen and Checkout.com for split shipping

| Processor | Where to start | Evidence to obtain before shipping |
| --- | --- | --- |
| Stripe | Manual capture with multicapture requested where supported | The charge shows availability and the first capture preserves the remaining amount |
| Adyen | Manual capture with multiple partial captures enabled | Confirmation for the merchant account and payment method, followed by capture references for both shipments |
| Checkout.com | Payment capture request with the appropriate capture type | A NonFinal first capture, a Final second capture and the corresponding payment actions |

These are integration differences from the providers’ documentation. A commercial agreement may restrict countries, methods or merchant activities. Get a demonstration using a payment method you actually accept. A successful card demonstration says little about a local payment method with a different capture model.

## Follow one authorization through the warehouse

The example uses US dollars and a single authorization. Ignore taxes and shipping charges for the moment. The customer approves 240. The retailer allocates 140 to the handbag, 70 to the wallet and 30 to the scarf. On the second day the customer agrees to cancel the scarf.

| Warehouse event | Amount captured so far | Amount still available to capture |
| --- | --- | --- |
| Authorization approved | 0 | 240 |
| First shipment, non-final capture of 140 succeeds | 140 | 100 |
| Second shipment, final capture of 70 succeeds | 210 | 0 |
| Unshipped scarf removed from order | 210 | 0 |

The final instruction collects 70 and closes the unused 30. The warehouse shouldn’t send a further 30 refund. Doing so would reduce the net charge to 180, even though the buyer kept goods worth 210.

The customer may still see a pending amount for a time. Support should distinguish the original hold from the two charges. Give the agent the capture dates and amounts, and avoid promising a specific date for an issuer to update a statement.

## Stripe: verify the authorization you actually received

Stripe’s multicapture guide describes requesting multicapture with **request_multicapture** set to **if_available** for eligible cards. Set up manual capture and inspect the resulting charge’s multicapture status. An integration can request the feature without receiving it for a given transaction.

The critical instruction for the first 140 is **final_capture=false**. Stripe’s PaymentIntent capture reference documents that final capture defaults to true. A developer who sets only the amount may get the first shipment paid correctly and lose the ability to collect against the remaining hold.

Run the same order with a transaction that does not support multicapture. Where should fulfillment stop? A retailer might consolidate the shipment or seek a new authorization for the second parcel under a permitted customer arrangement. The warehouse needs that decision before it dispatches the wallet.

Ask the team to show the current capturable amount and the payment’s applicable capture deadline in its order screen. Merchandise on back order can outlast an authorization. Record the deadline from the payment data where available and maintain a fallback for methods that do not return it. A generic seven-day timer can create false confidence.

## Adyen: agree on the account setting and the failure path

Adyen distinguishes a single partial capture from multiple partial captures. Under the single partial arrangement, the remaining authorized amount is automatically cancelled after the partial capture. Adyen directs merchants to request enablement for multiple partial captures.

Ask which merchant accounts were configured. A retailer may sell under one brand with separate processing arrangements for two countries. If the team has only tested one account, the checkout page may look identical while the behavior at dispatch differs.

For the first shipment, have the engineer show the original payment reference and the reference returned for the capture modification. Ask which notification changes the order from capture requested to capture successful. Then ask how a later **CAPTURE_FAILED** event reaches finance if the package has already left.

An accepted submission can appear healthy to the warehouse while the payments team still has a collection problem. Put the original authorization, modification reference and shipment ID on the same exception report. The employee dealing with an unpaid order should not have to search for it by customer surname and amount.

## Checkout.com: give the last parcel an explicit instruction

Checkout.com’s payment API describes **NonFinal** and **Final** capture types. Test the first parcel with NonFinal and confirm the remaining amount can be used. The order service should decide when to close the authorization based on outstanding items, including substitutions and agreed cancellations.

What if both warehouses believe they are last? Give the teams a common order service that records which lines remain open before sending a final request. Two separate systems reading last night’s inventory file can both reach reasonable but incompatible decisions.

Checkout.com also documents a limit of 150 partial actions per payment across partial captures and partial refunds combined. For an ordinary two-box shipment this is unlikely to matter. A marketplace that creates a separate capture for every low-value line should estimate the total number of actions, including possible returns. Check the rules for the payment method before relying on the general ceiling.

## The timeout that turns into a duplicate charge

The first warehouse requests 140. The connection drops before it receives the answer. Inventory now shows a packed parcel and the order screen still says authorized.

A second request with a fresh identifier might create another collection attempt. In our example the remaining 100 is too small to cover a second 140 under the original ceiling. Change the example to two items of 70 on a 240 authorization and there is plenty of room for the same shipment to be charged twice.

Save a unique reference for the commercial instruction before submitting it. Keep the same supported idempotency key when retrying that instruction within the provider’s documented rules. Check the payment history where the result remains uncertain. A genuine second parcel gets a different reference, even if the amount is identical.

Ask for a demonstration where the capture notification arrives before the browser or order system receives its response. A late reply must not send a completed shipment back to pending. Our [payment webhook comparison](/blog/svix-vs-hookdeck-vs-webhook-relay-payment-events) covers the delivery side of this problem.

## The numbers finance needs after a return

The customer later returns the wallet. Finance should see captures of 140 and 70, a release of 30 and a refund of 70. Gross captures were 210. Net customer charges after the refund are 140. The release doesn’t enter that subtraction. Fees, reserves, settlement currency and the payout date can make the bank deposit different again.

Ask each bidder to produce a settlement export for the two shipments and the later return. Can a bookkeeper link the 70 credit back to the wallet rather than the handbag? Can customer support see whether the credit was requested or actually processed? What happens if a dispute arrives for the same item before the refund completes?

## Who pays for the discount on a cancelled item?

Take the same basket and give the buyer a 24 USD discount on the original 240 USD order. Under a proportional allocation the handbag now costs 126, the wallet 63 and the scarf 27. The authorization is 216. Capturing 126 and then 63 leaves 27 to release on the final action.

Suppose the first warehouse sent the original sticker price of 140 instead. A final capture of 63 would bring the total to 203, still below the authorized 216. The customer should have paid 189 under the stated allocation. A processor checking the authorization ceiling could accept both instructions while the customer pays 14 too much.

Ask merchandising whether the discount survives a cancellation and who recalculates tax and freight. That decision belongs in the order record. Have the capture service read the approved amount from that record rather than estimating it from the contents of the box. A payment API can enforce the ceiling without knowing anything about the promotion that attracted the buyer.

## Which processor would you shortlist?

For a retailer already using PaymentIntents, first establish how many of its existing orders qualify for Stripe multicapture. For a merchant using Adyen across multiple legal entities, a country-by-country enablement and failure-handling exercise will be more useful than a generic feature list. For a Checkout.com buyer, have the order team demonstrate how it chooses the final action and preserves enough information to reconcile returns.

Ask for the cost of the same hypothetical month: 10,000 orders, 2,000 with a second capture and 300 refunds. That is 12,000 captures and 300 refunds assuming all succeed. Ask which charges apply per authorization, per capture, per refund and per settlement batch. Compare the extra cost with the margin lost on goods shipped without collection.

Use the capture and API references below alongside our [guide to network tokenization](/blog/stripe-vs-adyen-vs-cybersource-network-tokenization). A stored payment credential and an open authorization solve different problems. Reusing the credential later is a new payment decision.
