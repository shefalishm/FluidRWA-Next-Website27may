---
title: "Conduit vs Borderless.xyz vs Mural: Stablecoin Payout APIs for B2B Payments"
seoTitle: "Conduit vs Borderless.xyz vs Mural: Stablecoin Payout APIs"
description: "Compare Conduit, Borderless.xyz and Mural for B2B stablecoin payouts, with corridor qualification, funding controls, return handling and a practical buyer pilot."
date: "2026-12-02"
modifiedDate: "2026-12-02"
reviewedDate: "2026-12-02"
reviewedLabel: "December 2, 2026"
editorialUpdatedLabel: "December 2, 2026"
reviewedBy: "FluidRWA Research Team"
readerFirst: "true"
readerImage: "true"
category: "Vendor Comparisons"
slug: "conduit-vs-borderless-vs-mural-stablecoin-payout-apis"
image: "/assets/blog-thumbnails/conduit-borderless-mural-stablecoin-payouts.webp"
socialImage: "/assets/blog-thumbnails/conduit-borderless-mural-stablecoin-payouts.webp"
imageLocked: "true"
imageAlt: "FluidRWA: Conduit vs Borderless.xyz vs Mural: Stablecoin Payout APIs for B2B Payments. A conceptual glass route scene shows transparent payment channels passing through funding and approval checkpoints toward bank payout destinations."
answer: "Evaluate Conduit for account and application-based money movement with explicit conversion and payout lifecycles, Borderless.xyz for provider-network orchestration with direct funding instructions and configurable routing, and Mural for organization-based accounts and create-then-execute payout requests. Qualify one corridor and test funding, individual delivery, retries and returns before expanding."
considerationAfterTable: "true"
comparisonItems: "Conduit|Borderless.xyz|Mural"
sourceReferences: "https://docs.conduit.financial/guides/money-movement-lifecycle|https://docs.conduit.financial/guides/offramp|https://docs.conduit.financial/webhooks|https://docs.conduit.financial/guides/onboarding-lifecycle|https://docs.conduit.financial/guides/quote-before-you-order|https://docs.borderless.xyz/docs/withdrawals-1|https://docs.borderless.xyz/docs/withdrawals-payouts.md|https://docs.borderless.xyz/api-reference/transaction-withdrawals/create-executable-withdrawal-quote.md|https://docs.borderless.xyz/api-reference/transaction-withdrawals/create-a-new-withdrawal-transaction.md|https://docs.borderless.xyz/platform-guides/routing.md|https://docs.borderless.xyz/docs/refunds.md|https://docs.borderless.xyz/api-reference/idempotency|https://developers.muralpay.com/docs/account-setup|https://developers.muralpay.com/docs/create-an-organization|https://developers.muralpay.com/docs/account|https://developers.muralpay.com/reference/createpayoutrequest|https://developers.muralpay.com/reference/executepayoutrequest|https://developers.muralpay.com/docs/create-a-payout-request|https://developers.muralpay.com/docs/idempotency|https://developers.muralpay.com/docs/mural-webhooks|https://developers.muralpay.com/docs/event-types|https://developers.muralpay.com/docs/refunds|https://developers.muralpay.com/docs/sandbox-environment|https://developers.muralpay.com/docs/sandbox-simulated-payments|https://developers.muralpay.com/docs/api-versioning|https://developers.muralpay.com/changelog/02-march-2026"
ctaTitle: "Shortlist a Stablecoin Payout Provider"
ctaText: "Share your funding asset, payout corridor and operating requirements to compare providers against the payment flow you need."
ctaLabel: "Share Your Requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&topic=stablecoin-payouts&article=conduit-vs-borderless-vs-mural-stablecoin-payout-apis"
ctaSecondaryLabel: "Explore Stablecoin Infrastructure Providers"
ctaSecondaryUrl: "/vendors/stablecoin-infrastructure-providers"
faq1q: "Which stablecoin payout API should a B2B buyer shortlist first?"
faq1a: "Start with the operating model: Conduit for account-based conversion and payout lifecycles, Borderless.xyz for provider-network orchestration, or Mural for organization-based accounts and create-then-execute payouts. Require corridor-specific qualification before selecting."
faq2q: "Does creating a Borderless.xyz stablecoin-funded withdrawal fund the payment?"
faq2a: "No. In that offramp flow, the order returns funding instructions and stablecoins must be sent to the selected partner financial institution. A separate fiat-balance withdrawal can use an existing PFI balance. Confirm which flow your integration uses."
faq3q: "Are all Borderless.xyz quotes estimates?"
faq3a: "No. The withdrawal overview describes estimated GET quotes, while the executable withdrawal quote endpoint returns a quoteId and expiresAt for a locked exchange quote. Specify which quote flow the integration uses."
faq4q: "Does Mural executed mean the recipient bank received the payment?"
faq4a: "No. Request-level executed means funds left the source Account. Track individual fiat payout statuses and subsequent returns rather than treating the parent request as proof of recipient delivery."
faq5q: "Can a completed Conduit bank payout later be returned?"
faq5a: "Yes. Conduit documents completed bank transfers moving to failed with returned_by_sender after a return. Preserve the transaction history and follow the return recovery process before resubmitting."
faq6q: "Does changing Borderless.xyz routing move an in-flight transaction?"
faq6a: "No. Routing changes apply to newly created transactions. Existing transactions keep their original provider, so a route change requires a separate plan for payments already in flight."
faq7q: "Do idempotency keys and webhooks guarantee exactly-once payments?"
faq7a: "Do not assume that. Endpoint-specific idempotency and event delivery are different controls. Keep a durable business payment reference, handle duplicate events and reconcile uncertain outcomes before creating a replacement."
faq8q: "Does this article report tested payout performance?"
faq8a: "No. It describes official documentation reviewed December 2, 2026 and proposes buyer acceptance tests. Sandbox simulations do not establish production delivery times, bank acceptance or return outcomes."
---

Conduit, Borderless.xyz and Mural fit different payment operating models. Start with Conduit when you need account and application-based money movement with a visible conversion-to-payout lifecycle. Start with Borderless.xyz when selecting and operating across partner financial institutions is central to your product. Start with Mural when you want organization-based accounts and a create-then-execute payout workflow. Then qualify the exact corridor before choosing any of them.

For a B2B finance team, the decisive moment often comes after submission: a supplier says the payment has not arrived, while your dashboard already shows a successful step. Your team needs to distinguish a funded instruction, a completed conversion, a bank payout and a later return. An API that exposes those steps clearly can still require substantial operational work around them.

**Published and documentation reviewed December 2, 2026.** Product descriptions below reflect official documentation, not authenticated API tests or measured production results. The pilot scenarios are proposed acceptance tests. This comparison addresses operational selection and does not provide legal advice.

## Compare the Payment Model First

| Buying question | Conduit | Borderless.xyz | Mural |
|---|---|---|---|
| Main model to evaluate | Customer applications, accounts, conversion orders and payout transactions | Network orchestration across partner financial institutions | Parent and child Organizations, Accounts and Payout Requests |
| Funding distinction | Check spendable balance and the selected order funding path | Stablecoin-funded offramps use returned instructions; fiat-balance withdrawals use existing PFI funds | Fund the source Account before executing the request |
| Important status boundary | Conversion success can precede chained payout completion | A stablecoin-funded order still requires its funding transfer | Parent request execution precedes fiat recipient delivery |
| Recovery question | Did conversion succeed while the withdrawal failed? | Which provider controls the refund path? | Which individual payout failed or entered a refund state? |
| Operational proof to request | Linked conversion and payout records, including a return | Provider-specific instructions, routing and refund behavior | Per-recipient events and source Account refund reconciliation |

These are useful starting points, not exclusive product boundaries. Ask each vendor to identify the exact resources, permissions and enabled capabilities in its proposed configuration. A broad platform description cannot tell your operator whether tomorrow's supplier payment is ready to send.

## Carry One Supplier Payment Through the Decision

Consider a procurement platform that pays business suppliers from a stablecoin-funded treasury. Suppliers expect local bank deposits against approved invoices. Treasury controls the funding wallet, accounts payable controls beneficiary records, and customer support answers delivery questions. This is an illustrative buying scenario, not a reported customer deployment.

The platform's first mistake would be to translate every vendor status into a single paid flag. Treasury might mean that the wallet transfer is confirmed. Engineering might mean that a request executed. Accounts payable might mean that the invoice liability is discharged under its internal process. A supplier simply wants a usable bank credit. Those meanings need an agreed relationship before the first integration ticket.

Choose one corridor, one funding asset and chain, one payout rail and one supplier type. Define who sends the stablecoin and who receives the bank payment. Record whether the platform pays its own invoices or operates for other businesses. Ask the vendor to qualify that exact arrangement, including required onboarding and transaction information. Do not substitute a country appearing in a selector for acceptance of your actual use case.

Keep the first decision narrow: can your team operate this payment reliably, including an exception? Expansion can wait until the original route has a documented owner, a reconciliation process and a tested stop condition.

## Conduit: Keep Conversion and Payout Separate

Conduit's current V2 onboarding guide describes applications progressing through review toward an active customer, with feature applications governing capabilities such as virtual accounts. Application acceptance and usable payment capability are separate checkpoints. Its money movement guide distinguishes `available`, `pending` and `frozen` balances; only available funds are spendable.

**Sources:** Conduit, The Onboarding Lifecycle; Money Movement Lifecycle.

The Offramp and pay out guide describes conversion into a customer's virtual account followed by a chained withdrawal using `autoPayout`. One order call can initiate the arrangement, but the conversion order and payout remain separate resources with separate statuses and webhooks. A successful conversion can leave a failed withdrawal to resolve. That documented flow should shape your ledger and support tooling.

**Source:** Conduit, Offramp and pay out.

Conduit's quote guide documents priced options that can be redeemed into an order at a locked rate. Keep the selected option and its validity conditions attached to the approval record. Separately, the lifecycle guide warns that a completed bank transfer can later become `failed` with `returned_by_sender`; a replacement payout may carry `retryOf` to identify its predecessor.

**Sources:** Conduit, Quote a conversion or payout; Money Movement Lifecycle.

Webhooks are documented as at-least-once, with duplicate events possible and delivery order not guaranteed. Conduit specifies signature verification, event-ID deduplication and transaction sequence information for ordering. These controls support reliable event processing; they do not establish exactly-once business payments.

**Source:** Conduit, Webhooks.

The procurement implication is a more explicit treasury model. Ask your finance lead to inspect a conversion that succeeded while its bank withdrawal failed. Can the operator find the converted funds, identify the failed payment and arrange the correct recovery without converting again? That exercise is particularly useful when separate teams own treasury inventory and supplier settlement.

## Borderless.xyz: Treat Provider Selection as an Operating Decision

Borderless.xyz's withdrawal overview describes stablecoin-funded offramps through partner financial institutions, or PFIs. You provide the recipient payment instructions, create the withdrawal and use the returned instructions to send stablecoins directly to the selected PFI. Creating this order does not itself fund it. A separate fiat-balance withdrawal flow can use funds already held at a PFI. Match the funding asset, chain and account details to the selected flow.

**Sources:** Borderless.xyz, Offramp (Withdrawal); Balance (Withdrawal).

Distinguish its quote products. The overview's `GET /withdrawals/quotes` describes estimates. The Create executable withdrawal quote reference documents a POST flow returning `quoteId` and `expiresAt` for a locked exchange quote. Calling every Borderless.xyz quote indicative would erase a material distinction. Ask which flow your application will actually redeem and what happens when its validity ends before funding.

**Sources:** Borderless.xyz, Offramp (Withdrawal); Create executable withdrawal quote.

Routing defaults let operators change provider selection without changing integration code, while an explicitly selected provider takes precedence. Changes apply to new transactions; those already in flight retain their original provider. This is not a promise of automatic rescue for a funded transaction at an unavailable provider.

**Source:** Borderless.xyz, Routing.

Refund plans can use automatic or manual dispatch and different return destinations, including a specified address, the original sender or provider balance. Supported paths depend on the PFI. Its idempotency page explains keys for relevant requests but does not establish a universal retention window or an exactly-once guarantee across the network.

**Sources:** Borderless.xyz, Refunds; Idempotency.

For procurement, this makes provider-level diligence unavoidable. Ask for the selected PFI's funding and refund behavior alongside the platform demonstration. A routing control is useful only if your team knows when to change it, which new instructions to issue and what to tell suppliers whose payments remain with the previous provider.

## Mural: Follow Every Recipient Beyond Request Execution

Mural documents parent and child Organizations, terms acceptance and an approved Compliance Review before an Organization can hold funds or send payouts. Approval creates an Account. Parent credentials use `on-behalf-of` for supported child operations. Platform setup requires a separate Transfer API key for fund-moving operations and warns that Accounts created before that key exists cannot be used through the API.

**Sources:** Mural, Onboard Your End User; Platform Account Setup.

Sending involves creating a Payout Request and then executing it against a funded source Account. Creation can include fiat and blockchain recipients. Execution requires the Transfer API key. Its exchange-rate tolerance defaults to `FLEXIBLE`; `STRICT` can reject changed rates. Procurement should make the approval policy explicit rather than silently accepting the default.

**Sources:** Mural, Create a Payout Request; Execute a Payout Request.

The payout guide distinguishes request-level `statusV2` from each fiat payout's status. Request `executed` means funds left the Account, not that every bank recipient received them. Individual states include pending, on hold, completed and refund states. Refund documentation says a delivered payment returned by the bank can enter `refundInProgress` and then `refunded` while the parent remains executed.

**Sources:** Mural, Send a Payout; Refunds.

Mural documents request and individual payout events. The Event Types page has a conflicting code comment equating parent execution with all payouts completed; use the more specific payout and refund guidance and request clarification. Supported payout mutations accept UUID idempotency keys with a documented retention period. Webhook signatures, bounded retries and immediate-failure responses are documented separately.

**Sources:** Mural, Event Types; Idempotency; Webhooks.

Mural identifies `2026-11-01` as its newest released dated API version and labels `latest` beta. Sandbox payouts do not deliver real funds, default to completion and offer reserved failure scenarios only for specified currencies. That makes sandbox completion useful integration evidence with clear limits, rather than proof of bank delivery.

**Sources:** Mural, API Versioning; Sandbox Environment; Simulated Payments.

## Choose the Procurement Scenario You Actually Have

### A Treasury Team With Existing Supplier Controls

Suppose your company already approves invoices and maintains beneficiaries in an accounting system. Its main problem is moving treasury inventory into a bank payout without losing the audit trail. Conduit's explicit conversion and withdrawal distinction is a useful evaluation starting point. Mural's separate creation and execution can also be examined against the existing approval boundary. Neither description proves that your current approval system is connected.

Ask the vendor to demonstrate an approved invoice passing through the proposed workflow without retyping its beneficiary. The finance reviewer should see the funding source, recipient record version and payment reference before authorization. If beneficiary details change afterward, decide whether the approval becomes invalid. An approval of the invoice should never be casually interpreted as approval of a subsequently edited bank account.

### A Platform That Wants Provider Choice

A platform with a reason to operate through different PFIs should examine Borderless.xyz's routing model closely. The business case is operational flexibility across qualified providers. The implementation burden includes knowing which provider is selected, which instructions apply and which refund destinations remain available. A second provider appearing in a configuration screen does not make it a ready replacement.

Give the operations lead a simulated provider interruption. Ask them to separate future submissions from existing transactions. The exercise succeeds when they can stop unsafe funding, change the route for eligible new work and retain ownership of the unresolved queue. It fails when the operator believes the configuration change moved funds that were already sent.

### A Product Serving Several Business Customers

A platform paying on behalf of business customers should prioritize account ownership and permission boundaries. Mural's parent and child Organization model is a useful starting point; Conduit's customer and application model deserves the same customer-isolation examination. For any vendor, request a demonstration using two distinct customer records and different operator roles.

Ask what happens when one customer's capability is unavailable while another remains eligible. The product should present an accurate stop condition without exposing another customer's records or allowing a shared treasury process to bypass the intended boundary. Your security owner should approve the credential model before engineers build convenient administrative shortcuts around it.

## Write a Buyer Brief Before Requesting a Proposal

A productive brief describes a payment, not a wish for global infrastructure. State the sending business, the supplier relationship, the funding asset and chain, the receiving bank currency and the intended rail. Include the approval owner, beneficiary source and reconciliation system. Mark any unresolved field as a question requiring qualification.

Describe the exception you most need help operating. Perhaps support cannot explain pending payments. Perhaps finance cannot connect a returned credit to its original invoice. Perhaps treasury must fund orders from a controlled wallet. A clear exception helps the vendor bring the right operator and records to the demonstration instead of presenting an unrelated happy path.

Assign decision rights within your own team. Treasury approves funding instructions. Accounts payable owns beneficiary correctness. Engineering owns event ingestion and durable payment identity. Operations owns the unresolved queue. A named sponsor decides whether a pilot failure blocks launch. Vendors can provide infrastructure and support, but they cannot choose these internal responsibilities for you.

Request a response for the specific corridor and configuration, including dependencies still awaiting activation. Keep product availability distinct from account approval, provider enablement and beneficiary acceptance. The proposal should state what remains conditional so that a procurement signature does not become an assumed production-readiness signal.

## Build a Pilot Evidence Matrix

Use a shared matrix to decide what constitutes acceptance before anyone sends a payment. The point is to make uncertain outcomes visible and assign the next action.

| Pilot case | Evidence the buyer should retain | Owner | Stop condition |
|---|---|---|---|
| Eligibility and onboarding | Approved customer record and enabled route or capability | Operations | Vendor cannot qualify the intended use case |
| Funding readiness | Current instructions, asset, chain and source authorization | Treasury | Any mismatch or unexplained instruction change |
| Approval and submission | Invoice reference, recipient version and authorized action | Accounts payable | Submitted details differ from approval |
| Lost response | Original request identity and reconciled vendor resource | Engineering | Team cannot determine whether submission succeeded |
| Duplicate event | Event record and evidence of one internal transition | Engineering | Replay triggers another payment action |
| Partial recipient outcome | Separate status and support record for each recipient | Operations | Parent success hides a recipient exception |
| Bank return | Original payment, return event and reconciled funds | Finance | Return cannot be linked or located |
| Provider interruption | New routing decision plus retained in-flight queue | Operations | Existing funds are assumed to have moved providers |

Make each artifact inspectable by someone who did not build the integration. A dashboard screenshot alone is weak evidence for a lost-response test. The reviewer needs the original business reference, the vendor resource found afterward and the reason no replacement was sent. Otherwise the pilot rewards confidence while leaving the central risk unresolved.

Keep separate columns for documented behavior, sandbox observations and authorized production observations. A vendor explaining a feature is different from your team witnessing it in the chosen configuration. Record the environment and API version beside the evidence. An unresolved production question should remain unresolved even when a simulator produces the expected status.

## Test the Moments That Create Duplicate Payments

The most revealing retry test interrupts the response after submission. Your system cannot immediately tell whether the vendor accepted the request. Before retrying, it should preserve the original operation identity and use the documented endpoint behavior. Before creating a replacement, it should reconcile the uncertain outcome. A fresh key is appropriate for a genuinely new operation, not merely because an operator is impatient.

Separate request idempotency from business payment identity. An idempotency key can protect a retry within its defined scope while your application still submits the same invoice through another workflow. Keep a durable payment reference above vendor resources. It should connect the invoice, original submission, provider selection and any deliberately authorized replacement.

Test event replay independently. Delivering the same event again should not reopen an approved action or generate another funding transfer. Test delayed information as well: an older processing event should not overwrite a later return record. Preserve event history while maintaining a current state that operators can explain. Signature verification establishes authenticity; it does not decide whether an event has already been applied.

For Mural, evaluate creation and execution as separate operations. For Conduit, distinguish order recovery from withdrawal recovery. For Borderless.xyz, distinguish withdrawal creation from the wallet transfer that funds it. These proposed tests prevent a generic retry handler from treating very different actions as interchangeable.

## Reconcile the Return Before Paying Again

Run a tabletop exercise in which the supplier reports a closed bank account after the original payment appeared complete. Ask the operator to locate the payment and identify whether the funds are still progressing, have been returned or require investigation. A supplier's message is a reason to investigate; it is not sufficient authorization for a replacement.

The finance team should be able to connect the original invoice to the return and determine where the returned funds sit. They may be in a source account, a configured wallet destination or provider balance, depending on the qualified flow. Record who can access that location and what evidence confirms availability for another payment.

Require a new beneficiary approval when correction is necessary. Preserve the old beneficiary record with the original payment rather than overwriting history. Link the replacement to its predecessor and document the release decision. This protects support staff from having to reconstruct a supplier dispute from unrelated transaction records.

Ask the vendor to identify the boundary between automated recovery and support intervention. A useful answer names the state, owner and information required to proceed. An assurance that returns are supported leaves too much unanswered if nobody can explain who investigates a refund that has started but has not completed.

## Turn the Pilot Into a Purchase Decision

Treat eligibility, funding correctness and duplicate prevention as gates. A convenient interface cannot compensate for an unqualified corridor or an unexplained funding instruction. Once the gates pass, compare the ordinary work: how many handoffs are needed, whether support can answer a supplier and whether finance can close the payment record.

Ask a second operator to repeat the exception workflow using the written procedure. This reveals dependence on the engineer who built the pilot or the vendor specialist who guided it. A production process needs a competent colleague to recover the context without private messages or remembered explanations.

The purchase record should identify the selected configuration, enabled provider or capability, accepted API version and unresolved limitations. Attach an escalation path with the information support expects to receive. Agree what changes trigger requalification, such as a different funding chain, payout rail or refund destination. Adding another corridor should be a deliberate extension of the accepted process.

Proceed when your team can explain where a payment is, what action is safe and who owns the next step. Pause when the answer depends on interpreting a parent success flag as proof of bank delivery. The strongest choice is the provider your organization can operate for its qualified workflow, including the uncomfortable cases.

## Bring One Qualified Payment Flow to the Shortlist

Prepare the supplier-payment brief and ask each candidate to walk through funding, recipient delivery and a return using that same brief. Bring treasury, accounts payable and the person who will answer support cases. Give each unresolved step an owner before expanding the scope.

If your open question is where liquidity comes from, read the [guide to stablecoin payouts without prefunding](/blog/stablecoin-payouts-without-prefunding-buyer-guide) alongside the provider proposals. If it is how to preserve the payment record across systems, the [stablecoin ledger comparison](/blog/modern-treasury-vs-formance-vs-tigerbeetle-stablecoin-ledgers) covers a different purchase. A payout provider moves the qualified payment flow; your records still need to connect the invoice, treasury movement and final supplier outcome. Keep those responsibilities in the same operating brief even when different teams procure the components.

[Share your stablecoin payout requirements](/submit-requirement?source=blog-shortlist&topic=stablecoin-payouts&article=conduit-vs-borderless-vs-mural-stablecoin-payout-apis), or [explore stablecoin infrastructure providers](/vendors/stablecoin-infrastructure-providers).
