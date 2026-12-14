---
title: "Superstate FundOS vs Securitize Fund Services vs KAIO: Tokenized Fund Operations Compared"
description: "Compare FundOS, Securitize Fund Services and KAIO by issuer workflows, administration, investor roles, settlement records and redemption responsibilities."
date: "2026-12-14"
reviewedDate: "2026-12-14"
reviewedLabel: "December 14 2026"
category: "Vendor Comparisons"
comparisonItems: "Superstate FundOS|Securitize Fund Services|KAIO"
slug: "superstate-fundos-vs-securitize-vs-kaio-tokenized-funds"
answer: "Start with FundOS when retaining existing service providers and adding tokenization and transfer-agent infrastructure; assess Securitize Fund Services when buying administration and accounting; examine KAIO when coordinating permissioned issuance, dealer access and cross-network distribution. These are different purchasing scopes. Confirm the appointed entities, NAV ownership, settlement authority and cash-payment obligations before comparing quotes."
image: "/assets/blog-thumbnails/superstate-fundos-vs-securitize-vs-kaio-tokenized-funds-creative-20261214.webp"
imageAlt: "FluidRWA: Superstate FundOS vs Securitize Fund Services vs KAIO: Tokenized Fund Operations Compared. Three linen record binders and separate workflow trays represent operating choices."
socialImage: "/assets/social/superstate-fundos-vs-securitize-vs-kaio-tokenized-funds-creative-20261214.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
faq1q: "Can FundOS replace our existing fund administrator?"
faq1a: "FundOS is presented as connecting existing fund operations and service providers. Its tokenization and shareholder-registry capabilities do not establish a mandate to calculate NAV or prepare fund accounts. Agree separately who performs administration and how approved data reaches FundOS."
faq2q: "Is Securitize Fund Services the same as Securitize Transfer Agent?"
faq2a: "No. Securitize identifies Fund Services as an administration business and separately identifies Securitize Transfer Agent, LLC. An administration appointment should specify whether transfer agency, tokenization and other group services are included under additional agreements."
faq3q: "Does KAIO's Fund Admin role mean KAIO administers the fund?"
faq3a: "No. The role describes platform permissions for an administrator or service provider, including NAV updates and order reviews. The legal administration appointment and responsibility for calculating those values still need to be established for the fund."
faq4q: "Does an onchain settlement event prove the investor received dollars?"
faq4a: "Not by itself. Identify what the settlement event represents, the payout asset and the receiving account. A security-token cancellation, an internal settlement token and a bank credit are different records that must be reconciled."
faq5q: "Can we use a fund's management fee to estimate platform costs?"
faq5a: "No. A fund management fee prices a different service from issuer infrastructure. Request quotes separating implementation, software, administration, transfer agency, transaction activity, external providers and exit obligations."
faq6q: "What should a tokenized fund demonstration include?"
faq6a: "Use the same fictional subscription, approved NAV, redemption and delayed payout for every bidder. Require named decision makers, reconciled unit balances, cash evidence and a successor-readable export. Treat this as a proposed acceptance exercise, not proof that a vendor has passed it."
---

Your administrator can produce the fund's NAV, but the launch team still cannot say who releases the token issuance. Treasury sees the subscription money. Investor relations sees an approved application. The platform shows a pending order. Until someone connects those records and accepts responsibility for the handoff, the fund is not operationally ready.

**The short answer:** FundOS is the starting point for adding tokenization around retained operators; Securitize Fund Services is the administration-led purchase; KAIO merits examination for role-based issuance and distribution workflows. None should be assumed to include every function supplied by the others. This comparison concerns fund issuer operations, not which investment product to buy.

## Three Different Purchasing Boundaries

Superstate describes **FundOS** as tokenization and transfer-agent infrastructure for private funds, mutual funds and ETFs, connected to existing service providers. Its disclosures name **Superstate Services LLC** as its SEC-registered transfer agent. [FundOS product description and disclosures](https://superstate.com/fundos).

**Securitize Fund Services**, or SFS, supplies administration. An April 2026 company filing names **Securitize Fund Services, LLC** separately from **Securitize Transfer Agent, LLC** and **Securitize Markets, LLC**. The latter handles brokerage and an alternative trading system. A group relationship does not make these one contractual service. [Entity descriptions in the company filing](https://d18rn0p25nwr6d.cloudfront.net/CIK-0002094496/512c8ebd-a800-4e85-94af-b71991486438.pdf).

**KAIO** describes infrastructure connecting managers, service providers and distribution platforms. Its current documentation uses **KAIO Platform** and **KAIO Gateway**; the documentation index also retains a separate original application guide. Ask which environment and version the proposal covers. [KAIO overview](https://docs.kaio.xyz/) and [documentation index](https://docs.kaio.xyz/llms.txt).

For a wider shortlist, use the [fund-tokenization platform guide](/blog/best-fund-tokenization-platforms-asset-managers). The narrower decision here is which operating responsibilities each proposal would take over.

## Module and Role Comparison

The table separates published functions from work that needs a specific appointment or implementation agreement. A missing commitment is a procurement question, not proof that a provider cannot supply it.

| Operating module | Superstate FundOS | Securitize Fund Services | KAIO |
|---|---|---|---|
| Primary purchase | Tokenization with existing operators | Administration, accounting and investor services | Issuance, compliance and distribution infrastructure |
| Ownership records | Registry across book-entry and supported chains | Administration scope does not itself appoint the group's transfer agent | Investor, fund and instrument registries; legal register authority needs agreement |
| NAV and accounting | Integration with existing fund operations; no accounting mandate established by the product page | NAV calculation, financial statements and audit coordination described | Service-provider role sets audited and unaudited NAV values; calculation responsibility needs appointment |
| Investor admission | Superstate Allowlist and onboarding flows | KYC/AML verification and subscription services | Dealer submits checks; administrator accepts or rejects fund-access requests |
| Order approval | Subscription and redemption visibility; agree approval authority | Agree authorization and execution across administrator and other operators | Agreement review separated from settlement; administrator settlement permissions can be delegated |
| Payment route | Existing rails or FundOS payments supporting USD and USDC | Distribution processing described; payment execution scope needs definition | Order books and settlement tokens; map these to actual bank or wallet payout |
| Reporting | Portal and APIs; validate issuer-specific access and exports | Capital account statements and performance reporting | Role-specific APIs and investor order tracking; agree fund reporting deliverables |
| Cross-network use | Supported blockchains and DeFi integrations | Separate from the administration mandate | Gateway connects EVM and non-EVM ecosystems; confirm instrument-specific routes |

Sources for the module boundaries: [FundOS](https://superstate.com/fundos), [SFS service scope](https://securitize.io/fund-services), [KAIO architecture](https://docs.kaio.xyz/how-kaio-works/architecture.md) and [administrator responsibilities](https://docs.kaio.xyz/guide-to-using-kaio/kaio-platform/fund-admin/fund-admin-how-tos.md). The following sections explain the implementation consequences.

### FundOS: Keep the Operators, Define the Data Contract

FundOS explicitly supports integration through portals, APIs and custom workflows. Its natural procurement question is whether the retained administrator, custodian and manager can exchange approved records with the new infrastructure under an agreed operating timetable.

A useful detail appears in Superstate's [book-entry tokenization guide](https://docs.superstate.com/investors/investor-portal/tokenizing-book-entry-shares): an added allowlist address has a six-hour delay before it can receive tokenized book-entry shares. The guide also requires the wallet to match the subaccount holding the shares. Launch planning should account for address readiness instead of treating wallet registration as an instantaneous final step. Confirm how this applies to the proposed configuration.

The integration team should also read the [Transactions API](https://docs.superstate.com/investors/api/transactions-api). Temporary `UsdPurchase` and `UsdcPurchase` rows are inbound-payment records, not completed subscriptions, and disappear when allocated. The guide directs users to completed `Purchase` records for completed subscriptions. For its documented USTB transaction shape, `dollar_amount` is subscription notional rather than independently reconciled wire settlement.

That distinction matters to the controller: retain a separate cash receipt reference and join it to the allocation. Do not build the fund's close process by summing whichever payment rows happen to remain visible. This documentation illustrates a concrete integration issue; it does not establish identical fields for every new FundOS instrument.

### SFS: Buy Accounting Deliverables Explicitly

SFS's [published administration scope](https://securitize.io/fund-services) includes digital-asset transaction reconciliation, investor reporting, distribution processing and assistance with FATCA and CRS filings. It also describes optional in-kind subscription processing. Specify which activities, assets and reporting periods the engagement includes.

The group's [Fund Services launch announcement](https://investors.securitize.io/news/news-details/2024/Securitize-Launches-New-Fund-Administration-Services-and-Surges-Past-1B-in-On-chain-Issuances-10-31-2024/default.aspx) places administration alongside tokenization, transfer agency and marketplace services. That is a route to coordinated procurement, but each deliverable still needs an owner. Ask whether the proposal includes a tokenization implementation, a transfer-agent appointment, or administration alone.

Keep capacity figures in perspective. The service page dates its headline figures to July 2025. The company's November 9, 2026 results report 669 active funds and $25.2 billion under administration at September 30, 2026, while explaining that the fund count includes engagements without NAV reporting. Those figures establish neither tokenized-fund count nor your service scope. [Quarterly results and metric definitions](https://s21.q4cdn.com/825684987/files/content_files/SECZ-3Q26-Earnings-Press-Release_vF.pdf).

For a buyer replacing appointments, the [Securitize alternatives guide](/blog/securitize-alternatives-2026) covers staged transitions. Here, make the accounting output the acceptance point: who calculates, approves, publishes and corrects the NAV, and who reconciles the resulting share activity?

### KAIO: Software Roles Expose the Human Handoffs

KAIO's [dealer guide](https://docs.kaio.xyz/guide-to-using-kaio/kaio-platform/dealer/dealer-how-tos.md) describes registering investors, adding KYC/AML/sanctions results and requesting instrument access. A dealer can also create and confirm orders for an investor. These are software permissions; they do not establish a distribution license or mandate for a particular organization.

The [administrator guide](https://docs.kaio.xyz/guide-to-using-kaio/kaio-platform/fund-admin/fund-admin-how-tos.md) assigns instrument terms, NAV updates, access decisions and agreement review to the administrator/service-provider role. It describes KAIO Admin settlement or cancellation after review. Where settlement permission is delegated to fund administrators, multiple administrator approvals are required; subscriptions must also be locked before settlement.

This makes KAIO worth investigating when several organizations must operate one instrument. It also makes permission design a substantial launch task. Request the actual role matrix, required approvers and replacement procedure when an approver is absent.

The website names Conduit Asset Management Pte. Ltd. as manager for its displayed funds, while describing VOLT as a tokenized feeder. Those disclosures concern listed products, not a universal structure for a new issuer. Establish the proposed vehicle, contracting provider and appointed manager rather than importing a familiar underlying fund manager's name into the responsibility map. [Product and manager disclosures](https://kaio.xyz/).

## One Hypothetical Fund, Three Proposals

Consider a fictional manager launching a private-credit fund with an existing administrator and custodian. Counsel has yet to approve the tokenized structure. For the operating exercise only, assume 100 eligible entity investors, USD subscriptions, one initial blockchain and monthly redemptions. These are invented requirements, not any provider's terms or a statement of legal availability.

The manager wants a USD 1,000,000 subscription allocated at a hypothetical USD 100 NAV per share. That produces 10,000 shares, ignoring fees and rounding for illustration. Later the investor requests redemption of 2,000 shares at an assumed USD 102 approved NAV. Gross proceeds would be USD 204,000, leaving 8,000 shares after the redemption is fully processed.

Send these exact economics to all three bidders. Do not change the liquidity terms to match a provider's flagship Treasury fund.

| Stage | FundOS proposal must resolve | SFS proposal must resolve | KAIO proposal must resolve |
|---|---|---|---|
| Launch | Retained administrator feed, register appointment and wallet readiness | Whether incumbent administration stays or moves; separate tokenization scope | Vehicle and operator assignments, dealer permissions and instrument initialization |
| Subscription | Cash receipt joined to approved allocation and issuance | Accounting recognition, NAV approval and instruction to the appointed issuance operator | Investor access, agreement approval, order locking and authorized settlement |
| Redemption | Applicable schedule, share cancellation and selected payout route | Redemption accounting, payable recognition and reconciled register instruction | Order phases, approval authority and connection between settlement record and payout |
| Close | Book-entry and token totals agree with the designated register | Cash, units and investor report tie to approved accounting | Order, security token, settlement token and external cash records explain the same event |

### Add a Delayed Payment

Now assume the redemption is approved but the receiving bank rejects the payout because the account has closed. The investor also asks to use a new wallet. Nobody should silently switch destinations or recreate the redemption.

Ask each proposed operator to show the 2,000-share instruction, applicable valuation, any locked or cancelled units, the USD 204,000 gross obligation and the failed payment reference. Fees, withholding and rounding would require their own approved treatment in a real fund. The remaining 8,000-share holding must not erase the unpaid obligation.

Superstate's [redemption instructions](https://docs.superstate.com/investors/tokenized-funds/redeem) distinguish token and book-entry routes, require payout preferences and leave timing to each fund. KAIO's [investor redemption guide](https://docs.kaio.xyz/guide-to-using-kaio/kaio-platform/investor/investor-app-guides/how-to-redeem-from-a-fund-on-kaio.md) distinguishes administrator review from awaiting payout. For SFS, request the proposed operating procedure connecting its accounting and investor-service work to the party releasing payment.

The exercise passes only when the manager can trace both the changed holding and the outstanding cash obligation. This is a proposed acceptance exercise, not a completed test of any provider.

## Where the Operating Model Can Fail

**Publishing NAV is mistaken for calculating it.** A role allowed to enter a value does not establish valuation methodology, price approval or error correction. Require an approved source, timestamp, version and correction path. See the [fund NAV data guide](/blog/how-to-select-pricing-data-tokenized-fund-nav) for that separate purchase.

**Settlement means different things to different teams.** KAIO's [Redemption Book documentation](https://docs.kaio.xyz/guide-to-using-kaio/smart-contracts/order-books/redemption-book.md) describes security-token burning and settlement-token issuance, including partial settlement and later rebalancing. That record must be mapped to the actual payout obligation. A settlement token representing USD is not automatically USDC or credited bank dollars. Ask who funds and completes the external payment.

**Cross-network availability outruns operating readiness.** KAIO's architecture describes Ethereum execution with Gateway access to other ecosystems. FundOS supports selected chains. Neither general description establishes that your chosen custodian, investor controls and redemption route work together on every network. Approve the complete instrument/network combination before expanding.

**Distribution is treated as committed demand.** An investor network, dealer interface or lending integration does not promise subscriptions. Identify the channel's admission requirements, servicing obligations and economics independently of software acceptance.

**The export contains holdings but omits open obligations.** Require pending orders, payment failures, eligibility decisions, wallet mappings and NAV versions alongside balances. A successor needs enough information to finish the delayed-payment example without reconstructing it from support emails. The [redemption operations guide](/blog/tokenized-fund-redemptions-cutoffs-queues-cash) explains why request, valuation and receipt remain separate milestones.

## Compare Quotes Against One Operating Brief

The public pages do not provide a comparable issuer tariff for this scenario. A listed fund's investment minimum or management fee cannot price these infrastructure and service engagements.

Request separate amounts and billing units for setup, recurring software, administration, transfer agency, onboarding, transaction activity, integrations and exit. Include annual minimums, currency, taxes, contract term and excluded third-party charges. Ask whether rejected applications, cancelled orders and manual investigations are billable. Leave missing amounts open instead of filling them with industry estimates.

Then follow this decision sequence:

1. **Freeze the fund brief.** Specify structure, investors, dealing terms, payout assets and retained appointments. Have responsible advisers resolve eligibility and jurisdiction questions.
2. **Choose the purchasing boundary.** Prioritize FundOS discussions for retained-operator tokenization, SFS for administration, and KAIO for coordinated issuance/distribution roles. Invite broader proposals only with separately identified scope.
3. **Obtain entity-specific responsibilities.** Name the administrator, register owner, custody provider, distributor and payment operator. Record who owns each unresolved handoff.
4. **Rehearse the same case.** Run the subscription and delayed redemption above with synthetic records, then request the close packet and usable export.
5. **Approve obligations before price.** Reject a comparison that leaves cash release, register authority or valuation ownership unassigned. Compare complete costs only after the scopes cover the same work.

The next useful step is a one-page brief with existing appointments and open responsibilities. [Submit your fund operating requirements](/submit-requirement) with that brief so providers can price the actual launch and servicing work.

