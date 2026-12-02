---
title: "Privy vs Para vs Crossmint: Embedded Wallet Recovery, Export and Control"
seoTitle: "Privy vs Para vs Crossmint: Wallet Recovery, Export and Control"
description: "Compare Privy, Para and Crossmint on embedded wallet recovery, signing authority, key export, delegated actions and practical exit planning."
date: "2026-12-02"
modifiedDate: "2026-12-02"
reviewedDate: "2026-12-02"
reviewedLabel: "December 2, 2026"
editorialUpdatedLabel: "December 2, 2026"
reviewedBy: "FluidRWA Research Team"
readerFirst: "true"
readerImage: "true"
category: "Vendor Comparisons"
slug: "privy-vs-para-vs-crossmint-wallet-recovery-control"
image: "/assets/blog-thumbnails/privy-para-crossmint-wallet-recovery.webp"
socialImage: "/assets/blog-thumbnails/privy-para-crossmint-wallet-recovery.webp"
imageLocked: "true"
imageAlt: "FluidRWA: Privy vs Para vs Crossmint: Embedded Wallet Recovery, Export and Control. A conceptual glass wallet vault with a cobalt frame, yellow recovery dial, turquoise key module and removable access card."
answer: "Evaluate Privy for configurable owner authorization and enclave-enforced wallet policies, Para for distributed MPC wallets with distinct user, project and delegated signing paths, and Crossmint for smart accounts with replaceable operational signers and powerful recovery methods. Compare the exact account configuration, recovery authority and exit procedure rather than relying on a platform-wide control label."
considerationAfterTable: "true"
comparisonItems: "Privy|Para|Crossmint"
sourceReferences: "https://docs.privy.io/wallets/wallets/export|https://docs.privy.io/security/wallet-infrastructure/policy-and-controls|https://docs.privy.io/security/security-faqs|https://www.privy.io/user-help-center|https://docs.getpara.com/v3/concepts/key-management|https://docs.getpara.com/v3/concepts/security|https://help.getpara.com/Securing-Your-Para-Account-1b3b3bc281648166b5b6c5ad795c4a29|https://docs.getpara.com/v3/react/guides/customization/export-private-key|https://docs.getpara.com/v3/react/guides/sessions-transfer|https://docs.getpara.com/v3/rest/overview|https://docs.getpara.com/v3/general/pregen|https://docs.getpara.com/v3/concepts/permissions|https://docs.getpara.com/v3/react/guides/permissions|https://docs.getpara.com/v3/introduction/changelog|https://docs.crossmint.com/wallets/architecture.md|https://docs.crossmint.com/wallets/concepts/custody-models.md|https://docs.crossmint.com/wallets/concepts/recovery|https://docs.crossmint.com/wallets/guides/recovery/wallet-recovery|https://docs.crossmint.com/wallets/guides/recovery/manage-recovery-methods|https://docs.crossmint.com/wallets/guides/signers/remove-signer|https://docs.crossmint.com/wallets/guides/export-private-key|https://docs.crossmint.com/wallets/guides/signers/scopes.md|https://crossmint.zendesk.com/hc/en-us/articles/12336622749837-Can-I-transfer-my-NFT-from-Crossmint-to-a-different-wallet"
ctaTitle: "Find the Right Embedded Wallet Setup"
ctaText: "Share your users, chains, recovery requirements and permitted backend actions to shortlist providers against the control model you need."
ctaLabel: "Share Your Requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&topic=embedded-wallets&article=privy-vs-para-vs-crossmint-wallet-recovery-control"
ctaSecondaryLabel: "Explore Custody and Wallet Providers"
ctaSecondaryUrl: "/vendors/crypto-custody-providers"
faq1q: "Which embedded wallet provider should we evaluate first?"
faq1a: "Start with your required authority model: configurable owner authorization with Privy, distributed MPC and distinct user or project signing paths with Para, or smart accounts with replaceable signers and recovery authorities with Crossmint. Validate the proposed configuration rather than choosing from a platform label."
faq2q: "Can application credentials alone export a user-owned Privy wallet?"
faq2a: "No. Owner authorization is required. Ownerless wallets cannot be exported, and export policies or an owner quorum can restrict access."
faq3q: "Is Privy's current key-share design identical to Para's distributed MPC?"
faq3a: "No. Privy's current security FAQ describes Shamir shares and temporary reconstruction inside a TEE. Para describes distributed MPC signing without reconstructing the full key during the signing ceremony."
faq4q: "Is a Para recovery secret the same as its Backup Kit?"
faq4a: "No. The recovery secret restores access. The Backup Kit contains the Para Share for outage resilience and cannot replace a lost passkey or password."
faq5q: "Can Para guest and unclaimed pregenerated wallets export private keys?"
faq5a: "The current export guide excludes both. Claimed pregenerated wallets can use the embedded-wallet export flow for the supported wallet types."
faq6q: "Does Crossmint recovery remove the lost device signer?"
faq6a: "No. Recovery adds a new signer. Removing the old operational signer is a separate action requiring recovery-method approval."
faq7q: "Does exporting a smart-wallet signer key export the smart account?"
faq7a: "No. The signer key authorizes an account that has its own address and contract or program rules. Confirm compatible tooling, retained permissions and the procedure for operating that account."
faq8q: "Were these providers independently tested for this comparison?"
faq8a: "No. Official documentation was checked December 2, 2026. The article proposes buyer acceptance exercises, not measured API, recovery or outage results. Individual pages were not necessarily updated on that date."
---

Privy, Para and Crossmint can all put a wallet behind a familiar login. The important buying question comes later: a customer loses a phone, your backend still has a scheduled payment to make, and someone asks whether the customer can leave without your cooperation. Those are three different authority problems, not one recovery feature.

Evaluate Privy when configurable ownership and wallet policies are central to your design. Evaluate Para when you want distributed MPC with clearly separated user and project signing paths. Evaluate Crossmint when smart-account continuity through signer changes matters. None of those starting points eliminates the need to inspect the configuration your team will actually ship.

**Official documentation checked December 2, 2026.** No independent API tests, recovery attempts or outage drills were performed for this comparison. The exercises below are proposed buyer acceptance checks. Page revision dates were not explicit on the substantive guides inspected; the review date does not mean every page changed that day. This is an operational comparison, not a legal classification of custody.

## Start With the Authority You Are Buying

| Buyer concern | Privy | Para | Crossmint |
|---|---|---|---|
| Signing design to inspect | Owner authorization, key quorums and enclave policies | Distributed MPC, share storage and session authority | Smart account plus operational signers and recovery methods |
| Recovery decision | Specify the actual authentication and recovery configuration | Separate human recovery from outage backup material | Identify every method that can restore or change authority |
| Export boundary | Owner and policy dependent | Wallet type and claim status dependent | Email or phone signer key, not the account itself |
| Automation decision | Define delegated backend authority | Separate signed-in Requests from away-user delegation | Limit the particular operational signer |
| Exit proof | Operate the right account with authorized material | Obtain usable material for the supported wallet | Replace signers or operate the existing smart account |

Treat this as a map for the demonstration, not a feature score. A buyer who needs payments while users are absent should inspect delegation before polishing login screens. A buyer promising independent exit should investigate export restrictions before writing that promise into onboarding.

## Follow One Customer Beyond Signup

Imagine an investment application that lets customers hold stablecoins and tokenized assets. Maya signs up on her phone. She authorizes a recurring purchase, later replaces the phone, and eventually wants to use a different interface. This is an illustrative product scenario, not a customer deployment reported by any vendor.

The product manager wants the new phone to work immediately. Security wants the missing phone to stop working. Operations wants to know whether the recurring purchase remains authorized. Maya wants to retain her holdings and account history. Engineering cannot satisfy those requests with a single successful login event.

Before evaluating vendors, write down four identities: the person authenticating, the signer authorizing an action, the account holding assets, and the party allowed to change those relationships. Sometimes they align. Sometimes a backend, recovery method or contract administrator occupies one of those roles. Draw the actual relationships rather than putting the word user beside every box.

Give the demonstration a small, disposable balance and a fictional customer identity. Never ask a salesperson to reveal a real customer's secret. Your objective is to understand the authorization boundary, including who can change it, without creating a new secret-handling problem during procurement.

## Privy: Ownership Configuration Comes First

Privy's current security FAQ describes a two-share Shamir Secret Sharing design with temporary key reconstruction inside a trusted execution environment, or TEE. Its default embedded-wallet flow gates signing on user authentication. Optional session or agent signers can allow backend actions within configured policies without approval for every transaction. This is not identical to distributed MPC signing that never reconstructs the key during its signing ceremony.

The policies and controls guide makes authorization programmable. An owner can be a user-linked authorization key, a service key or a quorum. The enclave checks authorization and policies for wallet actions, including export. Transaction simulation or compliance checks may run separately outside that environment; those checks are not themselves enclave policy enforcement.

For the buyer, that means the relevant question is not whether Privy supports control. It is which entity controls this wallet and which actions that entity can authorize. Request a readable inventory of owners, additional signers, policy editors and emergency operators. Include whoever can replace an authorization key, not just the person who presses Send.

Privy's export guide requires owner authorization; application credentials alone are insufficient for user-owned wallets. React supports client export, including server-created wallets owned by a Privy user; mobile integrations have a WebView recipe. Ownerless wallets cannot export. A `DENY` policy can block export, and a user-plus-application two-of-two owner quorum can prevent unilateral user export.

For EVM smart wallets, Privy distinguishes the embedded signer from the contract holding assets. Exporting that signer key does not turn the contract account into an ordinary imported account. Ask the proposed account implementation's operator to demonstrate continued control of the contract address. Do not assume every wallet client understands its modules, authorization or transaction construction.

Privy's user help center sets a firm recovery boundary: if the primary login method is lost, Privy cannot manually recover the account or change or add that primary method. For lost MFA, it directs users to the application's support team. That referral is not a guaranteed override. Ask the vendor to map these cases to your proposed customer journey before promising recovery.

## Para: Separate the Shares From the Session

Para documents two-of-two distributed MPC: both shares participate in signing, and neither alone can sign. Its current key-management page says new users' User Share defaults to a Para hardware-isolated enclave and is released into their authenticated session. Older or specially configured accounts can retain credential-protected device shares, including users signing in through SDKs older than 2.0. A blanket description that one share always remains on the user's phone is therefore inaccurate.

This distinction changes the questions engineering should ask about Maya's replacement phone. Identify her account generation and storage mode before describing what she lost. A lost local credential, an inaccessible sign-in channel and a missing recovery secret may require different actions. A diagram from an older integration should not silently become the recovery specification for new accounts.

Para's security guide describes user-held recovery secrets, optional TOTP, backup devices, a 48-hour recovery delay and a key-share rotation prompt after recovery. The secret restores access; it is not an MPC share. Its help center distinguishes the Backup Kit, containing the Para Share for outage resilience, from human credential recovery. The kit cannot recover or replace a passkey or password.

The outage documentation describes independent operations using both shares and retained backup material. That is a different promise from being able to start an ordinary hosted export flow. A buyer should establish what was delivered during onboarding, where it remains accessible, and what software can use it if Para is unavailable. Do not assume an outage is the moment to obtain missing prerequisites.

Para's embedded private-key export flow requires reauthentication and documents EVM, Cosmos and Solana support. It excludes guest wallets and unclaimed pregenerated wallets; claimed pregenerated wallets become eligible. EVM and Cosmos use a shared key scheme, while Solana uses a different scheme. Verify the selected destination's import format rather than promising universal compatibility.

There is another export that procurement should not confuse with that exit path. Para's session-transfer guide says exported sessions include signer data by default, enabling server signing. `excludeSigners: true` leaves that data out. Passing a session to your backend changes what the backend can do; it does not hand the customer a portable private-key backup.

## Para Before Claim Is a Different Product State

Para's REST lifecycle describes project-controlled wallets that the backend can sign with before claim. After a user claims one, ordinary REST signing stops; continued backend signing requires the appropriate user-granted delegation or a different supported client flow. SDK pregeneration also involves application handling of the User Share. Distinguish those integration surfaces in the proposal.

Ask your team where a customer record becomes a claimed wallet. A balance shown beside an email address is not sufficient evidence of that transition. Track the identifier, claim completion and resulting authority together. Otherwise customer support may promise a personal exit path while engineering is still operating a project-controlled wallet.

Guest access deserves its own launch decision. Ask the implementation team to demonstrate the transition from a temporary guest journey into a registered account on the exact SDK version you intend to deploy. Check the address before and after, identify which credentials survive, and test a closed browser before assuming the customer can return. Para's current private-key export guide excludes guest wallets, so an export button cannot substitute for this account-completion plan.

For an application that invites funding before registration, set a deliberate limit on that exposure. Decide what the interface says before a customer deposits, how support identifies the wallet afterward, and when the product requires account completion. This is a product safeguard to evaluate, not a claim that a vendor automatically enforces your desired limit.

## Crossmint: The Recovery Method Is Powerful

Crossmint separates account infrastructure from its signers. Its architecture describes EVM smart accounts using ERC-4337 and ERC-7579, Solana program-derived addresses, and Stellar Soroban contracts. An operational signer authorizes routine use; the account is a separate onchain object. This makes signer replacement an important continuity path, not merely an administrative convenience.

The recovery concepts describe email, phone, passkey, server, external-wallet, cloud KMS and quorum methods. Several methods do not automatically mean several approvals: an individual method can authorize recovery unless the configured method itself requires a quorum. More importantly, recovery authority can change signers and transact. A company-controlled recovery path is not simply a helpdesk convenience behind a customer-controlled device.

Crossmint's recovery guide describes adding a new device signer without removing the old signer. Recovery restores access, but it does not by itself contain a stolen-device incident. If the only recovery method is also inaccessible, the SDK recovery path is unavailable; a reference to discussing enterprise options with support is not a guaranteed rescue.

The guide also describes a Managed Support Center under an enterprise agreement, with identity checks and agent-facilitated signer enrollment. Establish whether that service is included in your arrangement rather than assuming every account has a human recovery override.

Removing an operational signer is a separate operation requiring recovery-method approval. The management guide also makes recovery-method removal chain-specific on EVM. Creation-time methods may remain active on other chains, including undeployed ones. At least one recovery method must remain, so replacement and removal order matter. A single successful removal transaction is not proof of global revocation.

The practical buying implication is straightforward: recovery authority belongs on the same risk register as ordinary signing. Name the human or system controlling every method. Ask who monitors changes and who acts when a recovery channel is compromised. Do not approve a customer-facing control promise until that inventory is complete.

## Crossmint Export Is Not Account Migration

Crossmint's export guide covers email and phone signer keys through a hosted TEE-backed iframe or mobile WebView. It requires wallet access and an API key with `wallets.export` permission. Other signer types do not expose private keys through this flow. In particular, do not describe passkey export as generally available.

Hosted verification and export still have service dependencies. Direct interaction with an onchain account is a separate continuity path requiring usable authority and transaction tooling; it does not establish that hosted recovery or key export will work during a provider outage.

For Maya's exit, distinguish importing an eligible signer key from using the smart account that key controls. The destination must understand how to operate that account, or your team must arrange an authorized signer or provider replacement. Moving assets to a fresh address is another option, but changes the destination account rather than preserving the old one.

Terminology matters when reading older help. Crossmint's NFT transfer article, updated March 18, 2025, calls moving an NFT to another address an export. That is an asset-transfer instruction, not evidence that every wallet or signer supports private-key export. Match the guide to the product being purchased.

Crossmint's signer scopes document token-and-chain-specific transfer restrictions, amount limits, recipient lists and signer expiry. An unscoped signer has unrestricted token spending. These are useful configuration tools, but this comparison does not establish bypass resistance across every alternative interaction path. Request proof for the intended account, chain and operation instead of extending a transfer example into a universal security guarantee.

## Define What the Backend May Do

Maya's recurring purchase should have a written authorization boundary before it has a schedule. Specify the asset, chain, recipient, maximum exposure, permitted operation and ending condition. Separate who can execute a grant from who can widen it. An automation that cannot spend beyond a cap may still be risky if the same service can quietly change the cap.

Para's user-owned-wallet Requests allow matching actions without repeated prompts after consent. Users can instead choose manual review or revoke standing permission; revoked matching actions return to review, and other accepted Requests can still apply. This is not equivalent to an absolute ban on the transaction.

Para separately documents away-user signing delegation within one Request, with user-selected expiry at most 90 days ahead. The user can revoke the grant, and a new Request version ends it. Eligibility is limited to wallets created under the app's API key whose share Para holds. Its general defaults also matter: no active policy leaves the key unrestricted by Permissions, while app-owned Guardrails narrow otherwise available backend actions.

Put emergency revocation beside ordinary consent in the product specification. Decide how a customer stops the next scheduled purchase, how operators confirm that change, and how an already submitted transaction is treated. A revocation should not be presented as reversal of an action already completed. Give support distinct language for stopped future authority and unresolved past activity.

## Run a Lost-Phone Exercise With Two Endings

Begin with an ordinary replacement: Maya still controls her recovery channels and simply wants a new phone. Have someone outside the integration team follow the proposed instructions. Record every dependency, waiting period and point requiring help. A recovery journey that only its author can complete is not ready for customer support.

Then change the premise: the missing phone may be in an attacker's hands. The exercise now has two success conditions, restoring Maya's legitimate access and containing the old authority. Keep them on separate checklist lines. For Crossmint, inspect the signer list after enrollment and complete the separately authorized removal process. For every provider, ask which existing sessions or grants also need attention.

Use deliberately recognizable test identities so reviewers can distinguish old and new authority without seeing secrets. Retain redacted transaction records, configuration changes and the operator timeline. Never put exported keys, OTPs or serialized signer sessions into a shared procurement document. Evidence should explain the control change without becoming another route to the wallet.

If the recovery channel is unavailable, stop the drill at the documented boundary. Record the escalation and unresolved customer outcome. An employee saying they would contact support is not evidence that funds can be recovered under those conditions.

## Test Revocation Against a Waiting Job

Prepare a scheduled action but hold it before submission. Revoke its authority through the intended customer flow, then release the waiting job. This exposes a more realistic failure mode than merely checking whether the settings screen changed. The desired result depends on the grant: refusal, renewed review or another explicitly authorized path.

Repeat with a service that cached credentials before revocation. Record the actual authorization decision and distinguish it from a local application error. Your engineering reviewer should be able to explain why the old job could not complete under the withdrawn grant. A disabled button in your own interface is insufficient evidence.

For spending controls, vary one dimension at a time: the recipient, token, chain, amount, operation and expiry. Otherwise a rejection tells you little about which boundary worked. Include an allowed control case so a broken integration does not masquerade as successful enforcement. Keep the expected outcome attached to each request before running it.

## Prove Three Different Exit Paths

| Exit exercise | What it establishes | What it does not establish |
|---|---|---|
| Export eligible key material | Authorized material can be obtained and handled | Every destination can operate the original account |
| Transfer a disposable asset balance | An authorized transfer reaches a new address | The customer retained the old account or its history |
| Replace signer or provider | New infrastructure can operate the existing account | Every former authority has been removed |

Assign a different success record to each exercise. For key export, identify the wallet, signer, format and authorization used without retaining the secret in the report. For a transfer, reconcile the sending and receiving addresses. For replacement, show an action performed under the new arrangement and a separate inventory of authority left behind.

Use the actual asset restrictions in the buying brief. A tokenized instrument may have transfer conditions beyond wallet signing. Treat issuer or contract acceptance as a separate dependency to verify, not something a portable key automatically solves. A successful stablecoin transfer does not answer whether the customer's other holdings can follow it.

## Rehearse an Outage Without Creating One

Ask each finalist for a tabletop continuity walkthrough with a clear unavailable component: your frontend, your backend, the wallet provider, or an authentication service. Those failures are not interchangeable. Start by listing which tools and credentials remain usable, then ask the operator to describe the next authorized action.

Where independent operation is claimed, request an approved demonstration using a disposable account and the required materials prepared beforehand. Do not deliberately disrupt production or assume blocking one browser request recreates an infrastructure outage. Keep a fallback for customers until your team has completed the relevant continuity exercise and can operate the documented procedure.

Include the human logistics. Who has permission to retrieve backup material? Can the designated person reach it outside the corporate identity system? Who supplies network fees and an alternative transaction interface? Continuity becomes credible when those responsibilities belong to named roles instead of a sentence saying engineering will handle it.

## Make Versions Part of the Purchase

Keep the SDK version, account type, chain, share-storage mode and enabled policies beside the proposal. Para's current docs resolve to v3, while older help descriptions still discuss device-protected shares. Its changelog explicitly dates v3.26.0 to November 5, 2026 and v3.28.0 to November 13, 2026. Those are release dates, not revision dates for every recovery or export page.

For Crossmint, record contract deployment and recovery configuration on each supported chain. For Privy, identify the account implementation behind any smart-wallet demonstration. Do not combine older device, authentication and cloud-share recovery descriptions with the current TEE two-share explanation into one architecture. Verify the wallet generation and applicable procedure. A vendor's newer onboarding flow should not be assumed to have transformed all existing accounts. Ask whether old customers migrate, remain on earlier behavior or require a separate operation.

Make these differences visible in customer support tooling. A support agent should not have to infer architecture from the month a customer registered. Store the minimum non-secret configuration needed to route the case correctly, and decide who maintains it when integrations change.

## Choose the Configuration You Can Explain

Shortlist Privy when its configurable authorization model fits your product and your team can explain ownership, delegation and export restrictions. Shortlist Para when you can distinguish its MPC architecture from session authority, account recovery and prepared outage materials. Shortlist Crossmint when signer replacement and account continuity fit your needs, and you can govern recovery authority across the relevant chains.

The strongest proposal will tell Maya what happens after the lost phone, what still permits her scheduled purchase, and how she can leave. It will also tell your operator where the promise ends. That clarity matters more than winning a checklist row called self-custody or portability.

Bring your intended chains, customer journey, backend permissions and required exit outcome to [FluidRWA's embedded-wallet shortlist](/submit-requirement?source=blog-shortlist&topic=embedded-wallets&article=privy-vs-para-vs-crossmint-wallet-recovery-control). You can also [explore custody and wallet providers](/vendors/crypto-custody-providers) before requesting a configuration-specific demonstration.
