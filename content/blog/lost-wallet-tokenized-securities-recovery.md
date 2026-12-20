---
title: "What Happens If You Lose the Wallet Holding Tokenized Securities? Investor Recovery and Reissuance"
description: "Learn when lost tokenized securities can be recovered, who can replace them, what happens to stolen or frozen units and what evidence to request before investing."
date: "2026-12-20"
reviewedDate: "2026-12-20"
reviewedLabel: "December 20 2026"
category: "Guides"
ctaTitle: "Find tokenized assets with a recovery route that fits you"
ctaText: "Tell FluidRWA which assets you want to invest in and whether you prefer self-custody or provider-managed accounts. Explore investment opportunities and use their offering documents to check the investor recovery provisions before funding."
ctaLabel: "Share your investment interests"
ctaUrl: "/investors"
ctaSecondaryLabel: "Explore asset evidence"
ctaSecondaryUrl: "/network-explorer"
slug: "lost-wallet-tokenized-securities-recovery"
answer: "Losing wallet access does not necessarily extinguish ownership of a tokenized security. If the issuer or its agent can establish your ownership and has legal and technical authority to replace the inaccessible tokens, it may move the position to a verified new wallet or cancel and reissue the units. A stolen position, an unsupported wrapper or a missing ownership record can require a different process and may not be recoverable."
faq1q: "Can I use the same public address on a replacement device?"
faq1a: "Yes, if your genuine backup or signing arrangement can restore control of that address and you have no reason to suspect compromise. A newly generated key normally creates a different address, which may require issuer approval."
faq2q: "What if my old wallet also held ETH or stablecoins?"
faq2a: "Recovery of a particular security token does not restore the private key or move unrelated assets. Check each asset's rules separately. An issuer's recovery authority generally extends only to the instruments it administers."
faq3q: "Can a family member request recovery after the investor dies?"
faq3a: "The family member should contact the registrar or account provider and establish authority under the applicable estate procedure. Expect requests for succession documents and verification of the recipient. Do not treat possession of a seed phrase as proof of inheritance rights."
faq4q: "Does reissuance reset my original purchase date or cost basis?"
faq4a: "Ask for a statement connecting the replacement units to the original acquisition lots. A replacement intended to preserve the same economic position should not be assumed to be a new subscription, but the legal structure and local tax treatment determine the reporting result."
faq5q: "What if the replacement wallet is in a different country?"
faq5a: "The issuer may need updated residence, eligibility or sanctions information before approving the new address. A new address does not change your personal residence or remove restrictions in the offering."
faq6q: "Can I recover securities directly from a block explorer?"
faq6a: "A block explorer can help identify balances and transactions. It cannot authenticate your legal ownership or grant you a privileged recovery role. Use the issuer's verified servicing channel rather than attempting an administrative contract call yourself."
faq7q: "Does recovery still work if the issuer changes blockchains?"
faq7a: "Ask which register is authoritative after migration, how historical positions map to the new contracts and which agent can handle claims against old addresses. The migration plan should prevent old and new representations of the same units from being counted or redeemed twice."
image: "/assets/blog-thumbnails/lost-wallet-tokenized-securities-recovery-creative-20261220.webp"
imageAlt: "FluidRWA: What Happens If You Lose the Wallet Holding Tokenized Securities? Investor Recovery and Reissuance. Hardware wallet and key in a safety deposit box."
socialImage: "/assets/social/lost-wallet-tokenized-securities-recovery-creative-20261220.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
---

You lose a hardware wallet containing shares in a tokenized fund. There is no usable backup. On a block explorer you can still see 800 shares at the old address, but you cannot sign the transaction needed to sell or redeem them.

**You may still own the shares.** If the fund recognizes you as their owner, its transfer agent may have the authority and tools to restore your ability to use them. That could mean registering a replacement address and transferring the existing units, or cancelling the inaccessible units and issuing replacements. Neither operation needs to recreate your lost private key.

The answer changes if the shares were stolen, pledged to a lender, held through a nominee, or represented by a separate token issued by someone other than the fund. Before paying anyone to recover your wallet, identify the investment, the official record of ownership and the organization authorized to correct that record.

## What exactly have you lost?

A phone, a device, a password and a signing key are different things. Start by working out which one you cannot access. If you can restore the original signing arrangement securely, there may be no need to change the registered address at all.

| Situation | First action | Likely recovery route |
| --- | --- | --- |
| Hardware wallet lost; intact secure backup | Confirm whether the device could be compromised before restoring access using a trusted compatible device | Restore the original address if safe; otherwise request an approved replacement address |
| Fund app password or authenticator lost | Use the provider's verified account recovery channel | Reauthenticate the account; underlying wallet and ownership record may remain unchanged |
| Self-managed signing key permanently lost and units still present | Notify the issuer or designated transfer agent and provide the old public address | Register a new wallet and request authorized transfer or reissuance if supported |
| Seed phrase exposed, device stolen or unfamiliar transfers visible | Report suspected compromise immediately and ask about transaction restrictions | Incident investigation, possible freeze and recovery of verified holdings; additional claims if assets have moved |
| Broker, custodian or exchange account inaccessible | Obtain the latest account statement and contact the entity carrying the account | Account or custody recovery; the issuer may recognize the intermediary rather than you |
| Units deposited into a lending protocol, escrow or bridge | Identify who controls the underlying position and notify the relevant operator or counterparty | Resolve the pledged, pooled or wrapped claim before arranging any replacement |

If you suspect theft, do not wait to complete a wallet restoration attempt before contacting the institution. Ask how to restrict the affected security and whether outgoing redemption requests or changes to payment instructions can also be held. Changing a portal password may not disable a stolen onchain signing key.

## Which record establishes your ownership?

The [SEC staff's January 28, 2026 statement on tokenized securities](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities) describes issuer-sponsored and third-party tokenization models. In the issuer-sponsored model, a blockchain may form part of the official ownership records or facilitate updates to those records. Other structures use intermediaries or separate instruments linked to the underlying securities. The statement expresses staff views; it does not confer an automatic replacement right on token holders.

For recovery, the practical differences are substantial:

| Investment structure | Who should recognize your position? | Recovery evidence to request |
| --- | --- | --- |
| Directly registered tokenized fund share or equity | Issuer or designated registrar | Dated registered-holder statement, recovery clause and wallet replacement procedure |
| Shares held through an omnibus nominee | Nominee or securities intermediary | Your individual account allocation, reconciliation to the pooled holding and servicing agreement |
| Tokenized note or stock-linked certificate | Issuer of the note or certificate | Terms identifying your contractual rights, recognized ownership record and procedure for inaccessible instruments |
| Wrapped fund token or lending receipt | Operator of the wrapper or relevant protocol, depending on the structure | Evidence of underlying holdings, receipt ownership and the operator's authority to replace the claim |

Imagine you hold a token whose value follows a public company's stock. The company's transfer agent may have no record of you. Even if the stock pays a dividend, the token may represent a claim against a separate issuer. Contacting the public company for replacement shares could be pointless. Read the token's own terms.

The same distinction applies to nominee custody. If a custodian is registered for 100,000 fund shares, the fund may be able to confirm that holding without knowing that your account is allocated 800 of them. Your recovery depends on the intermediary's records. See [how custody, wallets and settlement responsibilities are divided](/blog/tokenized-asset-custody-wallet-settlement-roles).

### Does securities law require a replacement?

There is a useful precedent in traditional securities, but its scope matters. [UCC Section 8-405](https://www.law.cornell.edu/ucc/8/8-405) addresses replacement of missing or wrongfully taken security certificates. Under the model provision, replacement depends on timely application, sufficient indemnity and compliance with other reasonable issuer requirements. It also addresses the possibility that a protected purchaser subsequently presents the original certificate.

That provision concerns certificated securities. It is not a blanket mandate to mint new units whenever someone loses a private key. Applicable state law, the form of security, the governing documents and the facts of each loss matter. Where title or an onward transfer is disputed, obtain legal advice before assuming that a smart contract administrator can determine the outcome.

## How does recovery actually work onchain?

There are three materially different approaches. The first repairs access to a wallet. The others use authority over the security itself.

| Method | What happens to the old units? | What the investor should receive |
| --- | --- | --- |
| Wallet restoration or authorized signer replacement | The token balance usually stays at the existing address | Confirmation that the investor can safely authorize transactions again |
| Administrative transfer | Existing units move from the old address to a verified destination without the lost key | Updated registered position and transaction reference |
| Cancellation and reissuance | Old units are destroyed or otherwise invalidated as claims; equivalent replacement units are credited | Evidence linking the cancelled units and replacement units to the same investment position |

The [final ERC-3643 technical standard](https://eips.ethereum.org/EIPS/eip-3643) includes the `recoveryAddress` interface alongside administrative transfer and supply-management functions. Recovery is intended for permissioned tokens linked to verified identities. It does not imply that every ERC-20 token has those powers, nor does it establish the legal rights of investors in a specific deployment.

The [ERC-3643 Association's reference implementation explanation](https://www.erc3643.org/answers-investor-loses-access) describes an authorized agent moving the balance to a new address linked to the same identity, retaining applicable freezes and removing the lost address from the identity registry. Ask whether the actual deployed contract uses that implementation and whether the necessary agent role is still operational. The contract address and version matter more than the protocol name in a presentation.

If your position is restored through a new administrative transaction, the original transaction history remains visible. The institution corrects the position through subsequent entries; it does not erase the blockchain's past. For a deeper look at the scope of these administrative powers, see [designing transfer controls for tokenized securities](/blog/how-to-design-transfer-controls-tokenized-securities).

## What do actual fund and platform documents say?

The following examples illustrate different arrangements. An operational capability, a fund prospectus and a market participant's policy submission are different forms of evidence. None establishes a guaranteed resolution time or compensation for every investor.

### Franklin OnChain U.S. Government Money Fund (FOBXX)

The fund's August 1, 2026 prospectus distinguishes wallets hosted by Franklin Templeton Investor Services from approved investor-managed wallets, the latter available to institutional investors under that prospectus. It describes transfer-agent controls for correcting unauthorized transactions or errors across the networks used for its integrated recordkeeping. It specifically warns that intervention after a key loss can take work and temporarily prevent investors from accessing the affected holdings.

Source: Franklin Templeton Trust, SEC EDGAR, Form 485BPOS, accession 0001655589-26-000970, document c485bpos.htm, prospectus dated August 1, 2026, Fund Details, blockchain wallet and private-key risk disclosures.

An August 12, 2026 [SEC Division of Investment Management staff no-action response](https://www.sec.gov/rules-regulations/no-action-interpretive-exemptive-letters/division-investment-management-staff-no-action-interpretive-letters/franklin-templeton-081226) addresses specified custody arrangements for affiliated registered investment companies investing in the fund. Franklin's accompanying incoming letter, pages 5-6 and 8, describes the ability to restrict a compromised wallet, investigate and arrange migration to a replacement wallet where warranted. This is a limited staff enforcement position based on representations about those arrangements, not approval of recovery policies for all tokenized funds or a retail recovery guarantee.

If buying FOBXX, confirm your own permitted wallet arrangement. Institutional access with a self-managed address and access through a transfer-agent-hosted wallet should not be treated as interchangeable.

### Tokeny T-REX Engine

Tokeny provides issuance and servicing infrastructure. Apex Group announced a majority acquisition in May 2025. Tokeny's T-REX Engine documentation describes an ERC-3643 recovery operation that an authorized token agent can use to associate a replacement wallet and move the investor's position. It also distinguishes the token owner's administrative wallet, whose lost authority cannot simply be restored by that investor recovery function.

Sources: Tokeny, Wallets Management, sections Recovery feature and Owner wallets, docs.tokeny.com/docs/wallets-management; Tokeny, Apex Group Acquires Majority Stake in Tokeny to Catalyze Widespread Industry Tokenization Adoption, May 21, 2025 company announcement.

If an offering uses this infrastructure, ask the issuer to identify the appointed agent, the signers and the investor-facing request channel. Tokeny's documentation establishes available software functionality, not a commitment to serve as the legal registrar or approve your particular recovery claim.

### Securitize

A form of transfer agency agreement filed on EDGAR describes written notices of missing or stolen keys or tokens, investigation, possible restriction of the affected wallet, verification of the claim and potential revocation and authentication of a replacement address. The form also contemplates a best-efforts wire payment for revoked tokens in appropriate circumstances. This is particularly useful evidence for distinguishing restoration of the position from a cash settlement.

Source: BlackRock Funds, Form 485BPOS filed August 28, 2026, SEC EDGAR accession 0001193125-26-374594, Exhibit 8(v), Form of Platform Services, Transfer Agent, and Registrar Agreement, document d128111dex998v.htm, subsection (k), Lost or Stolen Tokens; Appendix B names BlackRock Daily Reinvestment Stablecoin Reserve Vehicle. The exhibit is a form with an unfilled effective date, not evidence that the agreement was executed or that the vehicle is available to a particular investor. It does not establish a universal Securitize investor entitlement or guarantee cash settlement at a particular price.

For a Securitize-serviced investment, request the actual agreement or investor terms applicable to that fund and share class, rather than relying on an example from a different engagement.

### Superstate

Superstate's June 17, 2025 submission to the SEC Crypto Task Force describes a digital transfer agent verifying the loss and the security holder's identity, then invalidating the original tokens and crediting replacements. The submission compares the design to replacing missing traditional certificates. Superstate also maintains its FundOS product offering.

Sources: Superstate Inc., June 17, 2025 letter to the SEC Crypto Task Force, page 9, SEC document ctf-superstate-letter-061725.pdf; Superstate, FundOS product page, superstate.com/fundos.

The letter is the company's description of a proposed servicing approach, not a Commission determination or a binding replacement clause for every Superstate-serviced fund. Request the governing terms and procedure for the specific shares you plan to acquire.

These examples are not four interchangeable recovery providers. An issuer buying technology needs operational controls and delegated authority. An investor seeking recovery needs the entity named in the offering documents. Procuring the software does not by itself assign responsibility for a claim.

## Worked example: replacing 800 shares without creating 800 extra claims

Consider an illustrative fund with 100,000 outstanding shares. Maya is the verified registered holder of 800 shares, all at address A. Her signing key is permanently lost, the wallet balance is intact and 200 of the shares remain subject to an existing transfer restriction. Assume the fund documents permit replacement and its authorized agent approves the claim. The fund uses a hypothetical $1.00 NAV solely to make the example easy to follow.

| Record | Before loss | After accepted administrative transfer | After accepted burn and reissue instead |
| --- | ---: | ---: | ---: |
| Valid units at address A | 800 | 0 | 0 |
| Valid units at new address B | 0 | 800 | 800 |
| Maya's registered shares | 800 | 800 | 800 |
| Units subject to original restriction | 200 | 200 | 200 |
| Fund shares outstanding | 100,000 | 100,000 | 100,000 |

The two after-recovery columns are alternatives, not consecutive operations. In either case Maya's example holding remains worth $800 at the assumed NAV, and the existing restriction still applies to 200 shares. An issuer that merely mints another 800 redeemable units while the originals remain valid would create 100,800 outstanding units or a conflicting claim against the fund. That discrepancy must be prevented or resolved before the new position can be used.

Now suppose a dividend of $0.02 per share has a record date during the outage. If Maya is entitled to all 800 shares at that date, her entitlement is $16. The administrator needs to establish whether the payment was already processed, is owed through a cash account, or was withheld pending verification. Moving the token balance alone would not recover an unrelated payment already sent to a compromised wallet. Ask for a reconciliation of both the shares and any unpaid distributions.

Change one more fact: someone transferred 300 shares from A to another eligible wallet before the agent received the report. The old address now contains 500. The other 300 are a disputed position. Even a well-designed freeze function cannot establish whether the transfer was authorized, whether a buyer has competing rights or whether indemnification is available. Keep the incident open for those 300 shares instead of assuming an 800-share administrative replacement is justified.

For investors using their holdings as collateral, the same principle applies to an encumbrance. Replacement should not make a lender's security interest disappear. Establish the lender's release or control instructions and the terms of the collateral arrangement first.

## What should you do immediately after losing access?

1. **Use a verified contact.** Find the transfer agent, issuer or custodian in your signed documents or official statements. Independently verify the incident-reporting channel before sending identity documents. Ignore unsolicited recovery offers and never disclose your seed phrase or private key.
2. **Report the incident accurately.** Explain when access was last confirmed, whether you believe credentials were exposed and what transactions you have observed. Ask for a case reference and whether the provider can restrict withdrawals, transfers or address changes while it investigates.
3. **Preserve non-secret ownership evidence.** Retain account numbers, share class or security identifier, network, token contract, old public address, transaction references, allotment confirmation and latest holder statement. If transactions are suspicious, capture their destination addresses and times. A blockchain screenshot is supporting evidence, not proof of identity.
4. **Confirm the recognized owner and quantity.** Request the registered holder or your reconciled account allocation, any restrictions and pending corporate actions. An entity investor may need proof of the requester's authority to act for the company, independently of the wallet credentials.
5. **Verify a new wallet only through the approved procedure.** Generate an uncompromised address on a supported network, secure its credentials and demonstrate control of the new address through the provider's authenticated process. Do not sign unfamiliar messages or transactions sent by supposed support personnel.
6. **Obtain the closure record.** Request the new dated holder statement, relevant transaction or internal record references, confirmation of invalidation or restriction of the old position, and details of pending payouts. Check whether transfer, redemption and voting instructions can now be submitted using the recovered account.

If the agent or platform itself is no longer operating, a routine wallet recovery may be impossible until a successor is appointed or an insolvency process establishes authority. See [what happens to investor rights if a tokenization platform goes bankrupt](/blog/tokenization-platform-bankruptcy-investor-rights).

## How long does recovery take and what does it cost?

A successful administrative transaction can be quick once approved. Investigating the loss, proving identity, checking competing claims and arranging signer authorization are separate tasks. A quoted blockchain confirmation time tells you little about the time until you can redeem.

The sources above do not establish a comparable investor recovery tariff or binding completion time across those arrangements. Request a written estimate for your offering covering any servicing charge, identity or document verification, network fees and applicable legal or indemnity requirements. Confirm whether any charge can be deducted from the account, whether an unsuccessful claim incurs a fee, and which party pays if the provider caused the incident. Traditional certificate replacement costs cannot be assumed to apply to digital securities.

Ask for two deadlines: the time to acknowledge and contain a suspected compromise, and the time to review a complete, uncontested recovery request. Then ask how redemption cutoffs are handled during the recovery window. If you need the proceeds for a specific obligation, plan liquidity independently until the provider confirms that redemption is available. See [how tokenized fund redemption cutoffs and queues affect cash delivery](/blog/tokenized-fund-redemptions-cutoffs-queues-cash).

## A buyer's recovery test before committing capital

An investor who needs liquid working capital and one who intends to hold a private investment for five years can tolerate different servicing delays. A self-managed wallet may fit a technically capable treasury with multiple authorized signers and backups. A provider-managed arrangement may be easier for an individual who has no established key recovery process. Consider the additional dependency on the provider, including what happens if its own administrative credentials fail.

Ask the issuer or platform to walk through the case of a lost signing key with an intact security balance. For institutional procurement, request a demonstration against a test deployment matching the production contract and documented permissions. Request the accompanying holder and exception records, not only a successful transaction on a test network.

| Ask the provider to demonstrate | Acceptable evidence | Reason to delay investment or procurement |
| --- | --- | --- |
| Identify the owner without a signature from the lost key | Authenticated identity or authority checks matched to the recognized ownership record | The only supported verification is a signature from the inaccessible wallet |
| Prevent abuse of replacement powers | Separation of request, verification and approval; independently controlled administrative signing; an incident log | One support employee can redirect a position and alter payout instructions |
| Recover a partially restricted holding | Before-and-after balances, retained restrictions and matching outstanding supply | Replacement removes a lockup, lien or freeze without authorization |
| Handle a disputed transfer | Documented escalation, evidence preservation and procedure for conflicting claims | Support promises automatic reversal regardless of the circumstances |
| Continue when the original operator is unavailable | Successor authority, accessible ownership records and a tested administrative key continuity plan | Nobody can identify who can replace the recovery agent or restore its signing capacity |
| Preserve servicing rights during the outage | Sample record-date, distribution and redemption exception reconciliation | The team assumes that token delivery alone closes every claim |

Institutions can use the [tokenized-asset transfer agent RFP](/blog/tokenized-asset-transfer-agent-rfp) to make these responsibilities explicit in their servicing contracts. Individual investors should retain the offering terms, their own holder statements and the verified contact information outside the investment app, while securing wallet secrets separately.

Before your first subscription, ask for the written lost-key procedure applicable to the exact instrument and wallet arrangement you will use. Identify who can act if you cannot sign, what they will need to establish your claim and what happens to the original units. If the answers are missing, do not treat a nominally recoverable token standard as a substitute for an enforceable and operable recovery process.
