---
title: "How to Accept Crypto Payments on Your Website: Integration, Settlement and Refunds"
description: "Build a merchant crypto checkout with server-side order validation, secure payment events, fulfillment rules, settlement matching and controlled refunds."
date: "2026-12-14"
reviewedDate: "2026-12-14"
reviewedLabel: "December 14 2026"
category: "Guides"
slug: "accept-crypto-payments-website-integration-guide"
answer: "To accept crypto payments on your website, choose a supported merchant checkout, create each payment from a server-validated order, and confirm payment server-side before fulfillment. Authenticate signed events using the provider's exact procedure, make retries harmless, and keep payment acceptance, settlement and refunds as separate linked records."
image: "/assets/blog-thumbnails/accept-crypto-payments-website-integration-guide-creative-20261214.webp"
imageAlt: "FluidRWA: How to Accept Crypto Payments on Your Website: Integration, Settlement and Refunds. A merchant verifies an online order beside a parcel, laptop and receipt printer."
socialImage: "/assets/social/accept-crypto-payments-website-integration-guide-creative-20261214.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
faq1q: "Can I accept crypto payments without building a custom API integration?"
faq1a: "Yes. A supported store plugin or hosted payment link can handle checkout. You still need a reliable way to connect the payment to the order, confirm its status and handle refunds. Manual fulfillment can suit a low-volume pilot if someone owns every payment check."
faq2q: "Do I need my own wallet to accept crypto on a website?"
faq2a: "That depends on the product. A processor may settle into a fiat balance or a custodial business account. Direct wallet acceptance requires your team to operate receipt monitoring, key controls and exception handling."
faq3q: "Should my website fulfill an order when the customer returns from checkout?"
faq3a: "No. A redirect is a customer-navigation event. Fulfill only after your server confirms the correct payment resource, amount, currency and accepted status, and checks that fulfillment has not already occurred."
faq4q: "Does a valid webhook signature stop duplicate shipments?"
faq4a: "No. A signature authenticates a message. Separate event deduplication and an atomic order-level fulfillment rule are needed to prevent repeated or concurrent messages from issuing the goods twice."
faq5q: "Can I copy an old Coinbase Commerce integration tutorial?"
faq5a: "Do not use it as a current integration specification. Coinbase set March 31, 2026 as the Commerce portal cutoff. Its current Business documentation describes Checkout APIs, which require a fresh integration review and account eligibility check."
faq6q: "Will a crypto refund return the same number of tokens the customer paid?"
faq6a: "Do not assume so. Establish whether the refund entitlement is denominated in the order currency or token units, and confirm the provider's conversion, fees and destination rules. Stripe specifically documents stablecoin refunds to the customer's original wallet."
faq7q: "What happens if a customer pays after checkout expires?"
faq7a: "Keep the funds exception separate from the expired order. Check the provider's current record and supported late-payment process before reopening the order or returning funds. Inventory availability and the original quote may have changed."
---

A customer pays for the last item in stock, closes the wallet window and never returns to your store. Another reaches your success page while the payment is still processing. Your warehouse needs one answer: which order can it ship?

To accept crypto payments on your website, create a payment against a server-validated order, send the customer to a supported checkout, and confirm the payment on your server before releasing goods. Then reconcile settlement and manage refunds through separate records. A payment button is the visible part; the release rule determines whether you ship the right order once.

## Choose the Integration Your Team Can Operate

Start with how orders reach fulfillment. A small business can review a hosted invoice manually. A store selling downloadable licenses needs automated confirmation because issuing the same license twice may be difficult to undo.

| Integration | Appropriate starting point | Merchant work that remains |
|---|---|---|
| Hosted payment link or invoice | Low-volume sales with manual review | Link the receipt to the order; assign someone to check status and refunds |
| Supported ecommerce plugin | An existing store with compatible checkout and order states | Check plugin maintenance, callback handling, inventory release and refund synchronization |
| Server-created hosted checkout | Custom storefront needing automated order matching | Create payments, authenticate events, manage retries and map financial records |
| Direct wallet acceptance | A business deliberately operating its own collection infrastructure | Secure keys; identify transfers; monitor chain state; handle conversion, exceptions and returns |

A plugin reduces integration work without removing accountability for its configuration. Ask who maintains it and how failed callbacks appear in the store's order queue. A direct wallet address leaves substantially more of the payment system with your team.

For selecting the service behind the integration, use the [crypto payment gateway comparison](/blog/nowpayments-vs-coinbase-commerce-vs-bitpay-crypto-payment-gateways). Here, the decision is how to connect checkout to a dependable order workflow.

## Define the Money Before Creating Checkout

Record three different values: what the customer owes, what asset they will transfer, and what your business expects to receive. A USD-priced order paid in USDC can settle in fiat or remain in tokens, depending on the product and configuration.

Create the order on your server using your catalog, taxes, shipping and authorized discounts. Never let a browser-supplied total determine the payable amount. Keep secret API credentials on the server and separate production from test credentials.

| Order field | Required decision |
|---|---|
| Order amount and currency | Is the obligation USD 240 or 240 token units? |
| Accepted payment asset | Which exact asset or token contract is eligible? |
| Network | Which chain is allowed for this payment? A shared address format is insufficient |
| Quote and expiry | Who sets the conversion and when does it stop being valid? |
| Settlement destination | Provider balance, merchant wallet or bank account? |
| Release rule | Which verified state permits fulfillment? |
| Exception policy | Who owns short, excess, late and unsupported transfers? |

Use integer minor units or decimal-safe amounts according to the API's schema. Token decimals and fiat minor units are different. Preserve the provider's quote rather than assuming every dollar stablecoin converts at exactly one dollar.

Some hosted products let the shopper choose among enabled assets and networks. Store the actual selection when available; do not invent a chain parameter that the checkout API does not offer.

Stripe's [stablecoin payment documentation](https://docs.stripe.com/payments/stablecoin-payments) lists USD presentment, local-currency settlement into the Stripe balance and no manual capture. It lists US business availability and private-preview regions. Confirm account-specific limits and enabled products before launch. Merchant eligibility and customer reach are different checks; an available website button establishes neither local legal permission nor account approval.

## Create One Traceable Payment Attempt

Assign a durable merchant order ID before calling the provider. Save the returned checkout or invoice ID against a payment attempt, alongside the expected amount and currency. If the customer retries after expiry, create a new attempt linked to the same order and retain the old one.

Use the provider's documented idempotency mechanism for creation retries. Idempotency means repeating the same action does not create a second financial action. [Stripe's request documentation](https://docs.stripe.com/api/idempotent_requests) explains its key-based behavior, including API-version differences and the API v1 retention boundary. It is not a substitute for your permanent order history.

If creation times out, the outcome is unknown. Resolve that attempt through supported lookup or retry semantics before creating another. Otherwise two live checkouts can collect against the same basket.

Older Coinbase Commerce tutorials need particular care. Coinbase's [transition notice](https://help.coinbase.com/en/transitioning-from-coinbase-commerce-to-coinbase-business) set March 31, 2026 as the Commerce portal cutoff and requires integration changes. Its current [Checkout APIs overview](https://docs.cdp.coinbase.com/coinbase-business/checkout-apis/overview) describes single-use checkouts credited to Coinbase Business accounts. Do not reuse a completed checkout for another order or assume the old Commerce schema still applies.

Redirect only to the checkout URL returned by the trusted provider. Your return page should display the server's order state, including a useful processing state, rather than changing the order to paid because a success parameter appears in the URL.

## Authenticate Events on the Server

A webhook is a server-to-server notification. Give it a dedicated HTTPS endpoint, bounded request sizes and narrowly scoped access to the payment records it needs. Keep verification secrets out of storefront code and logs.

For signed events, use the provider's supported verification library or exact documented algorithm. Verify the signature before trusting payload fields. Check the intended account and environment, and enforce the documented timestamp tolerance where the signature scheme supplies one.

[Stripe's webhook guide](https://docs.stripe.com/webhooks) requires the raw request body, signature header and endpoint secret. Middleware that changes the body can break verification. Its guidance also covers duplicate deliveries and events arriving out of order. A valid signature proves authenticity, not that this event is new or belongs to the order being viewed.

Coinbase's [Checkout webhook documentation](https://docs.cdp.coinbase.com/coinbase-business/checkout-apis/webhooks) now specifies `X-Webhook-Signature`; the older `X-Hook0-Signature` is deprecated. Its signing scheme includes timestamp and header information. Avoid applying Stripe's verifier to Coinbase payloads merely because both use cryptographic signatures.

BitPay's documentation needs a configuration check. The [invoice webhook guide](https://developer.bitpay.com/docs/invoice-webhooks) describes unsigned IPNs and directs merchants to retrieve the invoice through the API. A separate [HMAC reference](https://developer.bitpay.com/reference/hmac-verification) describes `x-signature` verification. Confirm the behavior and body serialization for your integration. Keep an authenticated invoice lookup as the authority for release rather than trusting an incoming status string.

For unsigned notifications, accept only a bounded resource identifier for a known merchant payment, then retrieve that resource from the provider's fixed API endpoint. Never fetch an arbitrary URL supplied in the callback. Rate-limit this path so forged notifications cannot trigger unlimited upstream requests.

## Make Retries Harmless and Release Once

After authentication, durably record the event or enqueue its processing before acknowledging receipt. Move slow work out of the HTTP handler. Return the response the provider expects; BitPay documents HTTP 200 with an empty body for invoice IPNs.

Use two protections. Event deduplication stops repeat processing of the same delivery identity. An atomic order-level rule stops two different valid events, or two concurrent workers, from shipping the same order twice.

A proposed processing sequence is:

1. Authenticate the signed event, or retrieve the known invoice for an unsigned notification.
2. Persist the message and associate it with the existing payment attempt.
3. Confirm current payment state, amount, currency and merchant account server-side.
4. Apply the configured release policy while locking or atomically updating the order.
5. Record one fulfillment instruction in a durable outgoing queue.
6. Retry delivery to the warehouse or licensing service using the same fulfillment identifier.

The downstream service also needs duplicate protection. A database flag cannot prevent two shipments if a warehouse accepts an instruction, your connection drops, and your retry creates another shipment.

Do not rank every status on a simple numerical ladder. Refunds and payment exceptions are separate transitions. An older processing event should not overwrite a later accepted payment, while a genuine refund must still update the financial record.

For missing events, use the provider's supported recovery tools and rate-limited checks of unresolved payments. BitPay's [checkout integration guide](https://developer.bitpay.com/docs/checkout-integration) discourages continuous API polling; an event-triggered invoice verification is different from repeatedly polling every order.

## Decide What Each Payment State Permits

Provider status labels are not interchangeable. BitPay explicitly says `paid` is not a payment guarantee and advises fulfillment at `confirmed` or `complete`. Coinbase documents that the customer can return while checkout remains `ACTIVE`; its success event or confirmed `COMPLETED` resource is the relevant signal.

Blockchain finality concerns confidence that a recorded transfer will remain accepted. A processor's acceptance rule can incorporate its own confirmation and risk policy. Neither a wallet's broadcast message nor a universal confirmation count should become your release policy across every network.

Use this as a merchant routing design, mapped to the exact product states:

| Situation | Fulfillment decision | Owner and next action |
|---|---|---|
| Pending or broadcast only | Hold | Payment service waits for the documented acceptance state |
| Accepted, correct payment | Release once | Order service records the payment and fulfillment instruction |
| Expired with no accepted payment | Do not release | Order service expires reservation; a retry gets fresh instructions |
| Underpayment | Hold unless the contracted tolerance explicitly accepts it | Support follows the provider's exception route; no improvised top-up address |
| Overpayment | Release only the accepted sale | Finance separates excess from revenue and checks any automatic return |
| Late payment | Hold for a separate decision | Support checks current quote, stock and provider treatment |
| Wrong network or token | Do not infer acceptance | Operations records evidence and requests supported recovery; recovery may be impossible |
| Payment accepted, settlement delayed | Follow the agreed release policy | Treasury investigates settlement without asking the customer to pay twice |

BitPay's [additional integration guidance](https://developer.bitpay.com/docs/api-integrations-additional-information) describes partial-payment refunds and excess-payment returns. Its [invoice notification reference](https://developer.bitpay.com/reference/notifications-invoices) recommends extended notifications for additional states. Confirm which exceptions actually generate events; a queue cannot depend on a notification the product does not send.

Wrong-network transfers need their own process. Preserve the network, asset, destination and transaction evidence, then follow the [wrong-network recovery guide](/blog/stablecoin-wrong-network-recovery-business-guide). Do not promise that control of a similar-looking address makes recovery possible.

## Work Through a Hypothetical Order

Imagine a fictional spare-parts store selling an order for USD 240. Assume its configured checkout requests exactly 240 USDC on Base, converts at an agreed USD 1 per USDC and permits fulfillment after provider acceptance. These are hypothetical transaction assumptions, not provider fees or a claim that every checkout supports this configuration.

The store records order `PARTS-2401` and payment attempt `A1`. The shopper pays, returns to a processing page and refreshes twice. Neither refresh changes the order. The server later verifies acceptance for `A1` and records one warehouse instruction. Two repeated event deliveries find that instruction already exists.

Assume the provider statement subsequently records USD 240 gross conversion and USD 3 in documented charges. The expected net credit is USD 237. A bank credit of USD 235 leaves a USD 2 exception until the records explain it. The customer has still paid the USD 240 order; a settlement discrepancy does not create a new customer debt.

Now suppose a returned item creates an approved USD 60 refund. If the contracted refund calculation uses USD 1 per USDC with no refund deduction, the return is 60 USDC. If that basis or fee treatment differs, the token amount must follow the actual terms. Store the USD entitlement, calculated token amount and outgoing result separately.

If the shopper instead sends 260 USDC initially, investigate the 20 USDC excess as a separate liability. Check whether the processor already returned it before authorizing another transfer. The warehouse should still receive only one instruction for the original order.

## Separate Refunds from Settlement

A refund is a new movement of value linked to the original sale. Define its currency basis, permitted recipient, funding source and approval before exposing a refund button to support.

Stripe documents full and partial stablecoin refunds to the customer's original wallet. Its general [refund guide](https://docs.stripe.com/refunds) also constrains cumulative refunds to the original charge amount. Do not turn card-specific refund timing elsewhere in that guide into a stablecoin promise.

Reserve the approved refund amount while an attempt is outstanding. After a timeout, investigate that attempt instead of immediately creating another. Record failed and successful outcomes without erasing earlier attempts. For exchange-origin payments, distinguish sending a return from the exchange crediting its customer.

The [refund and overpayment guide](/blog/stablecoin-payment-refunds-overpayments-exchange-wallets) covers recipient controls and exchange-wallet risks in greater depth.

Settlement needs its own record: gross receipt, conversion, fees, net provider credit, payout reference and actual bank credit. For manual settlement, assign who initiates conversion or withdrawal, who approves it and who confirms arrival. Funds sitting in a business balance are not automatically spendable in your bank account.

Use the [bank reconciliation workflow](/blog/how-to-reconcile-stablecoin-payments-bank-statements) for daily close. A manually accepted payment or externally issued refund must enter the same order history, with evidence and an approver. A dashboard override without a linked financial record leaves the next operator exposed to duplicate collection or repayment.

## Choose a Launch Boundary

Before launch, have engineering demonstrate invalid-signature rejection, duplicate delivery, concurrent fulfillment and a missing callback. Have support resolve an expired payment and an excess return without copying addresses into an unrelated payout tool. Have finance trace one accepted payment to its settlement record and explain an unmatched amount.

These are checks to perform for your configuration, not evidence of guaranteed provider behavior. A sandbox can validate message handling; it does not establish production banking access, account approval or every live-chain recovery outcome.

Start with a defined asset/network scope and a named owner for unresolved funds. Document who can pause new checkouts while existing attempts continue to reconcile. Then [submit your integration requirements](/submit-requirement) with your store platform, merchant entity, settlement currency, fulfillment rule and hardest refund scenario. That gives a prospective implementation partner something concrete to design and demonstrate.

