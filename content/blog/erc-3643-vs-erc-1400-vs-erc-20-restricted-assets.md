---
title: "ERC-3643 vs ERC-1400 vs ERC-20: Choosing a Token Standard for Restricted Assets"
seoTitle: "ERC-3643 vs ERC-1400 vs ERC-20 for Restricted Assets"
description: "Choose a restricted-asset token model using standard status, identity controls, partitions, admin powers, privacy, custody support and migration evidence."
date: "2026-12-06"
modifiedDate: "2026-12-06"
reviewedDate: "2026-12-06"
reviewedLabel: "December 6, 2026"
editorialUpdatedLabel: "December 6, 2026"
reviewedBy: "FluidRWA Research Team"
readerFirst: "true"
readerImage: "true"
category: "Vendor Comparisons"
slug: "erc-3643-vs-erc-1400-vs-erc-20-restricted-assets"
image: "/assets/blog-thumbnails/erc3643-erc1400-erc20-restricted-assets.webp"
socialImage: "/assets/blog-thumbnails/erc3643-erc1400-erc20-restricted-assets.webp"
imageLocked: "true"
imageAlt: "FluidRWA: ERC-3643 vs ERC-1400 vs ERC-20: Choosing a Token Standard for Restricted Assets. Glass token tiles approach an open cobalt gate, partitioned lanes and a yellow identity-card checkpoint, with an unmatched tile on a side tray."
answer: "Evaluate ERC-3643 for a standardized identity-and-compliance architecture, an ERC-1400-family implementation when partitioned balances are essential, and an ERC-20-compatible custom design when you can specify and audit the added restrictions. ERC-20 and ERC-3643 are Final; ERC-1400 is an umbrella proposal with Draft component interfaces. Choose the deployed implementation and operating model, not a regulatory promise attached to a standard name."
considerationAfterTable: "true"
comparisonItems: "ERC-3643|ERC-1400 family|ERC-20 baseline"
sourceReferences: "https://eips.ethereum.org/EIPS/eip-20|https://eips.ethereum.org/EIPS/eip-3643|https://github.com/ethereum/EIPs/issues/1411|https://github.com/ethereum/EIPs/issues/1410|https://github.com/ethereum/EIPs/issues/1594|https://github.com/ethereum/EIPs/issues/1643|https://github.com/ethereum/EIPs/issues/1644|https://docs.erc3643.org/erc-3643/smart-contracts-library/onchain-identities|https://docs.erc3643.org/erc-3643/smart-contracts-library/permissioned-tokens|https://github.com/ERC-3643/ERC-3643|https://github.com/ERC-3643/ERC-3643/blob/debd47113b50f0441977d168c7e116e5ccf27978/contracts/token/Token.sol|https://github.com/TokenySolutions/T-REX"
ctaTitle: "Choose the Restricted-Asset Architecture Before the Platform"
ctaText: "Share your asset rights, investor restrictions, custody model and target venues to build an evidence-led tokenization shortlist."
ctaLabel: "Share Your Issuer Requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&topic=tokenization-platforms&article=erc-3643-vs-erc-1400-vs-erc-20-restricted-assets"
ctaSecondaryLabel: "Explore Tokenization Platforms"
ctaSecondaryUrl: "/vendors/tokenization-platforms/"
faq1q: "Is ERC-1400 a Final Ethereum standard?"
faq1a: "No. The ERC-1400 umbrella proposal is recorded in Ethereum EIPs issue 1411 with status Draft. Its ERC-1410, ERC-1594, ERC-1643 and ERC-1644 component proposals also display Draft. Ask suppliers which interfaces and implementation versions they actually support."
faq2q: "Does ERC-3643 mean the offering has regulatory approval?"
faq2a: "No. Final describes its Ethereum standards-process status. It is not approval of an offering, issuer, venue or legal structure. Counsel and accountable operators must establish the applicable rights, permissions and operating rules separately."
faq3q: "Can an ERC-20-compatible token have transfer restrictions?"
faq3a: "Yes. ERC-20 defines the baseline token interface, not a complete restriction system. Implementations can add controls while retaining that interface. Those added controls need separate specification, security review and integration testing."
faq4q: "Do ERC-3643 administrative actions use ordinary transfer checks?"
faq4a: "Not uniformly. The Final specification describes mint and forced transfer as requiring a verified receiver while bypassing compliance rules, and burn as bypassing eligibility checks. The reference Token.sol read for this guide additionally checks compliance on mint. Review the exact deployed release rather than assuming all operations behave alike."
faq5q: "Does ERC-3643 publish investor passports onchain?"
faq5a: "It does not require passport scans onchain. ONCHAINID documentation describes sensitive identity evidence held offchain by claim issuers. Wallet links, claims, country records, events and document references still need a deployment-specific privacy assessment."
faq6q: "Will any ERC-20 wallet or exchange fully support a restricted token?"
faq6a: "Do not assume so. Reading a balance is different from onboarding an eligible holder, presenting a blocked transfer, supporting partitions or reconciling recovery. Verify the intended wallet, custodian and venue against the exact chain, contract and configuration."
faq7q: "Does wallet recovery also migrate an issuer to another platform?"
faq7a: "No. Wallet recovery addresses access to an investor's token balance. Platform migration must also preserve ownership records, restrictions, identities, documents, history, integrations and operating authority, with a controlled supply reconciliation."
faq8q: "Did FluidRWA test these contracts in production?"
faq8a: "No. This is a documentation comparison checked December 6, 2026, not a hands-on contract, wallet, custody or exchange test. The acceptance exercises are proposed buyer tests, not reported results."
---

The first investor transfer is often easy to demonstrate. The harder moment comes later: an investor loses a signing key, a buyer's eligibility changes, or the issuer needs to move a frozen balance under an authorized instruction. At that point, the standard's name matters less than which checks still run and who can override them.

For a new restricted-asset project, start with **ERC-3643 when identity-linked eligibility is central**, consider an **ERC-1400-family implementation when partitioned balances solve a real instrument requirement**, and consider an **ERC-20-compatible custom design only with an explicit control specification**. These are architecture starting points, not a ranking of regulatory acceptability.

**Documentation checked December 6, 2026.** This is a documentation comparison, not a hands-on test. The scenarios and acceptance checks below are proposed buyer exercises, not observed performance results.

## At a Glance: What You Are Actually Buying

| Decision | ERC-3643 | ERC-1400 family | ERC-20 baseline |
|---|---|---|---|
| Standards status | Final ERC | Umbrella proposal and Draft component interfaces, not Final | Final ERC |
| Core model | Token with identity, registry and compliance interfaces | Suite covering partitions, transfer checks, documents and controller operations | Balances, transfers, allowances and events |
| Identity | Defined identity-linked verification architecture | Identity policy and implementation must be specified | Not defined by baseline |
| Restricted transfers | Identity verification plus offering-rule checks on ordinary transfers | Implemented rules behind component interfaces | Added implementation logic required |
| Partitions | Not a core partition interface | ERC-1410 organizes balances into partitions | Not defined by baseline |
| Issuer intervention | Recovery, freeze, pause and privileged operations | ERC-1644 controller operations; other controls depend on implementation | Not defined by baseline |
| Best evaluation question | Can we operate and govern the identity system? | Do we need partitions, and can counterparties support them? | Can we own and audit every added restriction? |
| Evidence before purchase | Role map, registry policy and operation-by-operation checks | Component list, partition rules and maintained release | Complete custom control specification and integrations |

Compare proposals at the same level. A standard describes interfaces and behavior; a codebase implements them; a deployment adds configuration, privileged keys and integrations. An operating service adds people, procedures and contractual responsibilities. Buying any one of these does not establish the quality of the others.

## Resolve the Status Distinction First

The official ERC-20 and ERC-3643 pages display **Final**. The ERC-1400 record is different: Ethereum EIPs issue 1411 describes a library of security-token interfaces and retains **Draft** in its proposal text. Its component records also retain Draft. Do not describe these as three equally finalized standards.

The ERC-1400 family divides the work as follows:

| Component proposal | Useful capability | What the buyer still has to decide |
|---|---|---|
| ERC-1410 | Partition-level balances and operations | Meaning of each partition, permitted movements and aggregate accounting |
| ERC-1594 | Transfer prechecks, reason codes, data-bearing operations and issuance/redemption interfaces | Actual restriction logic and any signed authorization policy |
| ERC-1643 | Document references, hashes and update events | Authoritative documents, hosting, access and investor acknowledgement |
| ERC-1644 | Controller transfer and redemption operations | Controller authorization and restrictions that still apply |

A Draft interface can be implemented in production. That does not turn it into a Final standard, and Final does not certify a deployment as secure. Ask for an interface-by-interface conformance statement, including omissions and extensions, instead of accepting an “ERC-1400 compliant” slide.

## ERC-3643: Choose the Identity Operating Model Too

The ERC-3643 ecosystem separates the investor's identity from a wallet address. Its official suite describes identity contracts holding keys and claims, an Identity Registry linking wallets to identities, required claim topics and trusted claim issuers. ONCHAINID is the identity system described in the implementation documentation. This is an eligibility architecture, not an automatic discovery of who an investor really is.

The buying decision therefore includes an ongoing service. Name the organization that checks evidence, issues claims, handles changed circumstances and resolves mistakes. Ask what happens when that organization leaves, its signing key is compromised or another issuer declines to trust its claims. Reusing an identity does not require a second offering to accept the same evidence or eligibility decision.

For an ordinary transfer, the reference token checks the receiver's verification and the configured compliance decision, alongside pause, freeze and available-balance checks. The verification gate and offering-rule gate answer different questions. A verified investor may still be unable to receive a particular transfer.

Do not assume the receiver gate independently rechecks the sender's current eligibility. Specify what must happen to an existing holder whose status changes: block receipt, block disposal, freeze a balance, require review or allow a controlled exit. Require the implementation team to map that policy to actual checks and permissions.

Nor does the word “compliance” prove that your offering's rules are configured. Request an approved rule inventory with its data inputs, update process and failure behavior. If a limit counts people rather than wallets, make the supplier demonstrate how multiple wallets and nominee accounts affect that limit.

## ERC-1400: Use Partitions Only When They Earn Their Complexity

ERC-1410 can associate different portions of a holder's balance with distinct partition identifiers. That can be useful when units need different lockup histories or when an instrument requires tranche-level operations. It does not, by itself, create enforceable seniority, a distribution waterfall or different legal rights.

Before requesting partitions, write the lifecycle of each class. Can units move between partitions? What happens on redemption, reclassification or a controller transfer? Must a distribution use current holdings or an earlier record date? Then ask whether separate token contracts would be clearer for your counterparties. Partitions are a design option, not a mandatory feature of every multi-class offering.

ERC-1594 supplies a way to precheck a transfer and return a reason, and allows data to accompany operations. If the chosen implementation uses signed approvals, require binding to the intended chain, contract, parties and amount, with an expiry and replay-prevention design. These are proposed security requirements, not guarantees supplied by the family name.

Document references under ERC-1643 are useful for identifying a version. They are not proof that the investor received or accepted it. Preserve that evidence separately. For controller operations, review ERC-1644's interface and the actual implementation together: authorization and the remaining transfer restrictions need to be explicit.

## ERC-20: A Baseline, Not a Promise of Unrestricted Transfers

ERC-20 standardizes balances, transfers, delegated spending and events. It does not define an identity registry, freeze, recovery system or partition model. That absence is not a prohibition on adding such controls while retaining ERC-20 compatibility.

A supplier offering “permissioned ERC-20” should identify exactly where restrictions are enforced. Require evidence that direct calls, delegated transfers and every alternative movement path cannot evade the approved policy. A portal that refuses an ineligible buyer is not enough if the deployed token still lets the same buyer receive units through another route.

This option can be worth evaluating when a tightly scoped custom design fits the appointed operators and intended integrations. But fewer named standards do not establish lower lifecycle cost. Ask who will maintain the control logic, explain it to a replacement custodian and commission a new review when rules change. Do not treat custom engineering as a saving until those obligations are priced and assigned.

## Administrative Powers Need Their Own Acceptance Review

ERC-3643's Final specification explicitly distinguishes ordinary transfers from privileged operations: it describes mint and forced transfer as bypassing compliance rules while still requiring a verified receiver, and burn as bypassing eligibility checks. Its audit discussion also notes that the referenced audits primarily concerned Tokeny's implementation.

There is a concrete version distinction to inspect. In the Association's reference Token.sol read for this guide, `mint` additionally calls `canTransfer` from the zero address; `forcedTransfer` does not use that same precheck. That is why a statement about the Final specification must not substitute for a review of the deployed release. The reference recovery routine also carries frozen amounts and wallet-freeze state to the replacement wallet. Recovery is not a way to erase a restriction or reconstruct a lost private key.

Put the following questions into every proposal, including ERC-1400-family and custom ERC-20 designs:

- Who can mint, burn, force-transfer, freeze, recover or replace the rule system?
- Which checks apply to each operation, including while ordinary transfers are paused?
- Who can appoint an agent or controller, change trusted issuers, change identity records or upgrade contracts?
- Which approvals are enforced by the signing system or contracts, and which exist only in a written procedure?
- How are interventions logged, reconciled to the ownership register and communicated to affected parties?

Require separation between requesting an intervention and approving it where your policy calls for it. An administrator's power to bypass a rule can be intentional and necessary, but it should never be an undisclosed feature discovered during an incident.

## Privacy and Legal Rights Stay Separate From the Token Label

ONCHAINID documentation describes sensitive evidence, such as identity documents and photos, being held offchain by the claim issuer. That is not a guarantee that the resulting deployment reveals no personal information. Review wallet-to-identity links, claim content, country records, transaction history, events and any document locations for exposure and correlation risk.

Ask for a field-level data map: what is public, what is held offchain, who can read it, who can correct it and how each copy is retained. Do not place confidential evidence into a public transaction just because the interface accepts arbitrary data. Have the responsible privacy reviewer assess the design before real investor onboarding.

Separately, require counsel and the appointed recordkeeper to define what the token represents: direct registered ownership, an interest in an entity, a contractual claim or another right. Identify the authoritative ownership record, the rule for resolving discrepancies and the legal effect of a transfer, burn, recovery or migration. A document hash establishes neither title nor performance of the issuer's obligations.

None of these standards is regulatory approval. None supplies asset custody, an enforceable redemption promise, a cash settlement mechanism or a complete corporate-action service merely by being selected. These remain separate workstreams with named owners and evidence.

## Wallet Compatibility Is Not Venue Acceptance

A wallet displaying a balance proves much less than an institution being able to service the instrument. Ask the intended custodian and venue to confirm the exact chain, contract release, custody arrangement and supported operations, not just “ERC-20 support.”

Use a proposed end-to-end demonstration: onboard an eligible recipient, deposit, reconcile the position, submit a permitted movement, reject an ineligible destination and complete an authorized withdrawal. For partitions, require class-level balances rather than only an aggregate number. For recovery, require downstream records to recognize the new wallet without duplicating the investor's entitlement.

Include the cash leg and failure handling if settlement is part of the purchase. A precheck is a view of current conditions, not a reservation that guarantees later execution. An exchange listing, permissionless pool, lending market or bridge should be evaluated separately for eligibility and control preservation. Interface compatibility promises neither admission nor liquidity.

## Three Situations That Change the Shortlist

**A single-class private fund with changing investor eligibility.** Start the ERC-3643 evaluation with the onboarding and claims operator, not the token demo. Compare that architecture with a fully specified permissioned ERC-20 implementation if the existing recordkeeper already owns the relevant controls. The deciding evidence is how a changed status reaches the transfer decision and how a mistaken restriction is resolved.

**A debt program with materially different transfer treatment across balances.** Evaluate ERC-1410 partitions against separate class contracts. Require an illustration of issuance, transfer, class change and redemption with each affected balance reconciled. Reject a partition-heavy proposal if the intended custodian only sees an aggregate position that cannot support the program's operations.

**An existing restricted-token deployment considering a new platform.** Do not migrate solely because another standard has a newer number. First identify the unmet requirement: unsupported venue, unmaintained code, inadequate rule control or inability to export records. Compare remediation with migration using the same acceptance cases. Each scenario is illustrative, not a reported customer outcome.

## Procurement and Test Checklist

Ask each finalist to complete this evidence pack against the proposed production configuration. Synthetic identities and authorized test records should be used before production investor data.

| Proposed acceptance case | Evidence to retain | Approval gate |
|---|---|---|
| Eligible and ineligible recipients | Inputs, claim/rule state and transaction outcomes | Expected allow or reject across direct and delegated paths |
| Revoked claim or removed trusted issuer | Before/after verification and movement attempts | Changed status has the approved effect, without treating a snapshot as permanent eligibility |
| Multiple wallets or nominee custody | Identity mapping and position reconciliation | Limits and records follow the agreed investor model |
| Full freeze, partial freeze and pause | Available balance and attempts through each operation | No ordinary escape route; privileged exceptions are documented |
| Authorized recovery | Approval record, old/new wallet states and downstream reconciliation | No duplicated entitlement or silently lost restriction |
| Mint, burn and forced transfer | Permission map and positive/negative attempts | Unauthorized actors rejected; permitted overrides match policy |
| Partition movement, if used | Per-partition and total balances, event history | Supply and holder accounting reconcile after reclassification and redemption |
| Signed transfer approval, if used | Signed payload, expiry and replay attempts | Approval cannot be reused or redirected outside its intended scope |
| Wallet, custodian and venue handoff | Counterparty confirmation and complete workflow evidence | Required operations work on the proposed configuration |
| Rule change or service interruption | Approval trail, retry behavior and exception records | Defined failure behavior and a staffed resolution route |

Also require the exact repository, release or commit, deployed addresses, proxy and upgrade design, module list, compiler/build details and independently reviewed deployment configuration. Request audit reports tied to that code, unresolved findings, remediation evidence and a clear account of code added after the review. A standard's audit history is not an audit of your extensions, claim issuers, integrations or operating keys.

Check maintenance and licensing rather than assuming a familiar repository is current. The old TokenySolutions T-REX repository is marked deprecated and points to the Association's ERC-3643 repository. That is a repository transition, not evidence that the Final standard is obsolete. Require every supplier to identify its maintained source and patch responsibility.

Ask for a workload-based quote covering onboarding, claims maintenance, custody, infrastructure, transaction submission, audits, integration changes, incident support and exit assistance. Do not infer a universal gas or operating-cost winner from the standard name. Any cost comparison should use the same lifecycle actions and service boundaries.

## Plan the Exit Before Issuance

Wallet recovery, changing a compliance contract and replacing a platform are different projects. Neither an ERC label nor a recovery function is a complete migration plan.

Request an independently readable export of investor mappings, claims and their status where transferable, restrictions, balances, partitions, document versions, approvals and transaction history. A replacement operator may need fresh evidence or new attestations rather than simply importing old trust decisions. Establish access rights and responsibilities for data held by third parties before the first subscription.

For a proposed reissue, wrapper or burn-and-mint migration, define which contract is authoritative at each step, how old units stop circulating and how entitlements reconcile. Rehearse interruption after a partial move, pending transfers at cutover and failed onboarding to the destination. Retain the old history and an exception process; a new token balance is not the whole ownership record.

Choose the design whose control evidence your issuer, recordkeeper, custodian and intended venue can all accept. If any party cannot explain an override or reconcile a movement, keep that as an unresolved purchase condition rather than letting the standard's reputation close the issue.

## Continue the Buying Decision

Use the [transfer-control design guide](/blog/how-to-design-transfer-controls-tokenized-securities) to specify policy, the [tokenized-asset transfer-agent RFP](/blog/tokenized-asset-transfer-agent-rfp) to assign operating duties, and the [wallet API comparison](/blog/wallet-apis-asset-tokenization-platforms) to assess integrations. For an existing issuance, continue with [migrating a tokenization platform and investor records](/blog/how-to-migrate-tokenization-platform-investor-records).

Once those requirements are clear, use the [tokenization platform shortlist](/blog/top-tokenization-companies-2026) and [platform RFP](/blog/rwa-tokenization-platform-rfp-template). [Share your issuer requirements with FluidRWA](/submit-requirement?source=blog-shortlist&topic=tokenization-platforms&article=erc-3643-vs-erc-1400-vs-erc-20-restricted-assets) with your required rights, restrictions, counterparties and exit conditions so the shortlist reflects the asset you need to operate.
