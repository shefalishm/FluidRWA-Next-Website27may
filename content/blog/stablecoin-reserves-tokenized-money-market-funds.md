---
title: "Can Stablecoin Issuers Hold Tokenized Money Market Funds as Reserves?"
description: "Compare US, EU, Hong Kong and Singapore reserve rules, check tokenized fund eligibility, and model stablecoin redemption liquidity before selecting a reserve vehicle."
date: "2026-12-21"
reviewedDate: "2026-12-21"
reviewedLabel: "December 21 2026"
category: "Guides"
slug: "stablecoin-reserves-tokenized-money-market-funds"
ctaTitle: "Source infrastructure for your stablecoin reserve program"
ctaText: "Tell FluidRWA your issuing jurisdiction, reserve currency, expected circulation and redemption requirements. Identify fund administration, custody and issuance providers to evaluate with your regulatory and treasury teams."
ctaLabel: "Discuss your reserve infrastructure requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&article=stablecoin-reserves-tokenized-money-market-funds"
ctaSecondaryLabel: "Explore tokenized fund and asset evidence"
ctaSecondaryUrl: "/network-explorer"
answer: "Yes, in some jurisdictions and under specific conditions. The US GENIUS Act permits qualifying registered fund securities, including eligible tokenized forms, but requires the funds to invest exclusively in specified reserve assets. The OCC and FDIC final rules are due to take effect January 18, 2027. Other jurisdictions apply different fund, currency and safeguarding requirements. A private Treasury fund, tokenized credit fund or transferable wrapper does not automatically qualify. Verify the exact fund mandate, legal ownership, custody, concentration and cash redemption arrangements before counting it as backing."
faq1q: "Can a US payment stablecoin issuer use a tokenized government money market fund?"
faq1a: "Potentially. Under the GENIUS Act and applicable implementing rules, the fund must meet the registration and exclusive underlying-asset requirements, and its tokenized form must comply with applicable law. The issuer must also meet its own reserve and liquidity obligations."
faq2q: "Does Rule 2a-7 classification alone establish reserve eligibility?"
faq2a: "No. A government money market fund can have a broader investment mandate than the assets allowed under the GENIUS Act. Check individual holdings, permitted investments, maturity limits and repo conditions."
faq3q: "Can BUIDL be counted as a GENIUS Act reserve fund?"
faq3a: "The July 2026 Form D amendment for BlackRock USD Institutional Digital Liquidity Fund identifies a Section 3(c)(7) exemption. That private fund structure does not meet the registered-fund route in the OCC final rule merely because its portfolio holds government instruments."
faq4q: "Is APRIME a stablecoin reserve money market fund?"
faq4a: "No. APRIME is a private structured-credit fund for qualified purchasers in supported jurisdictions. Its investment-grade exposure and tokenized shares do not make it an eligible registered government reserve fund."
faq5q: "Does a 24-hour token transfer mean the stablecoin issuer can redeem its fund position on weekends?"
faq5a: "No. Transfers, fund dealing, cash settlement and bank availability are separate processes. Require evidence of the actual redemption route outside ordinary business hours and maintain liquidity for periods when it is unavailable."
faq6q: "Can issuers pledge a reserve fund token to obtain extra liquidity?"
faq6a: "Do not assume so. Reserve encumbrance is restricted under applicable regimes, including the GENIUS Act, which specifies limited exceptions. A token's technical collateral functionality does not establish permission to pledge it."
faq7q: "Do stablecoin users earn interest from the reserve money market fund?"
faq7a: "Holding a payment stablecoin is different from owning fund shares. The GENIUS Act prohibits covered issuers from paying holders yield solely for holding, using or retaining the payment stablecoin. Fund income and the issuer's redemption obligation are distinct."
image: "/assets/blog-thumbnails/stablecoin-reserves-tokenized-money-market-funds-creative-20261221.webp"
imageAlt: "FluidRWA: Can Stablecoin Issuers Hold Tokenized Money Market Funds as Reserves?. Treasury building, coins and reserve accounting folders."
socialImage: "/assets/social/stablecoin-reserves-tokenized-money-market-funds-creative-20261221.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
---

A stablecoin issuer has $100 million of customer liabilities and wants to move part of its backing from bank deposits into a tokenized fund holding Treasury bills. The fund offers daily valuations and transferable shares. Can the issuer still report those shares as reserves, and will it have enough cash to redeem its coins on a Sunday?

**The answer can be yes to the first question and no to the second.** A payment stablecoin issuer may hold qualifying tokenized money market fund securities where its regulatory framework permits them. Eligibility depends on the legal fund, permitted portfolio, token holder's rights and the issuer's own reserve obligations. Liquidity depends on the ability to turn those holdings into the promised redemption currency when customers need it.

For a US issuer preparing for January 2027, there is now more specific guidance than the original GENIUS Act alone. The Office of the Comptroller of the Currency (OCC) published its final payment stablecoin rule in October 2026. The Federal Deposit Insurance Corporation (FDIC) published its final implementation rule on December 14, 2026. Both are scheduled to take effect on January 18, 2027. The details matter: a registered fund investing exclusively in qualifying reserve instruments has a different regulatory position from a private tokenized Treasury fund with similar economic exposure.

This guide is for treasury, compliance and product teams designing a fiat-backed payment stablecoin. It is not a recommendation to invest in any fund or a determination that a particular issuer has regulatory approval.

## First identify whose obligation you are backing

The stablecoin is an obligation of the issuing entity. A share in a money market fund is an interest in a separate investment vehicle. The fund invests in securities and cash, while the stablecoin issuer has to maintain backing and process redemptions under its own applicable rules. A fund shareholder can face different redemption terms from a payment stablecoin holder.

There are at least four distinct uses of a tokenized cash-management asset. Keeping them separate prevents the most expensive mistake in a reserve design: counting something as available backing when it belongs to a different balance sheet or is subject to another party's claim.

| Intended use | Whose asset or obligation is involved? | Buyer decision |
| --- | --- | --- |
| Statutory stablecoin reserve | Issuer's identifiable backing for outstanding coins | Confirm express asset eligibility and safeguarding before acquisition |
| Corporate treasury investment | Issuer's own surplus resources outside required backing | Apply separate investment policy, capital and permitted-activity rules |
| Customer sweep into a fund | Customer obtains a separate investment interest | Determine investor eligibility, disclosure, custody and securities distribution responsibilities |
| Trading or financing collateral | Asset is subject to a secured party's rights or venue rules | Check whether the pledge is permitted and whether the asset remains available for redemption |

A wallet balance alone cannot distinguish any of these. Even if the same token contract serves all four uses, separate legal accounts and records may be necessary. Ask the entity that recognizes share ownership to confirm the designation of the stablecoin issuer's position and any restrictions on it.

## United States: what the GENIUS Act actually permits

Section 4(a)(1)(A) of the [GENIUS Act, Public Law 119-27](https://www.govinfo.gov/app/details/PLAW-119publ27), codified at 12 USC 5903, lists the instruments that can back payment stablecoins. Its fund provision, clause (vi), provides a route for qualifying investment-company securities. Clause (viii) provides for specified assets to be held in tokenized form subject to applicable law. This is an asset-specific permission, rather than a general exemption for anything marketed as tokenized cash or real-world assets (RWA).

The statutory reserve categories relevant to a fund's investment mandate cover US currency, qualifying deposits, specified short-term Treasury debt and qualifying repo or reverse repo arrangements. They are defined by more than the name of the asset. A Treasury bill's maturity and a repo's collateral, duration and counterparty arrangement can determine whether they fit the applicable category.

The [OCC final rule, 91 FR 67000, October 23, 2026](https://www.govinfo.gov/content/pkg/FR-2026-10-23/html/2026-21706.htm), section 15.11(b)(6), requires registration under the Investment Company Act and an exclusively qualifying underlying portfolio for the fund route. In the discussion of this paragraph, the OCC also rejects a broader reading that would allow unregistered government funds or funds invested in other funds. Section 15.11(b)(8) addresses eligible tokenized forms. These are final provisions for entities within the OCC's jurisdiction, with an effective date still in the future as of December 21.

The [FDIC final rule, 91 FR 82356, December 14, 2026](https://www.govinfo.gov/content/pkg/FR-2026-12-14/html/2026-25361.htm), sections 350.1 and 350.4, covers FDIC-supervised permitted payment stablecoin issuers, including eligible approved subsidiaries of supervised institutions. It defines tokenization by reference to the authoritative distributed-ledger record and equivalent legal rights to the conventional asset. Its fund provision likewise requires the specified registration and underlying investment restrictions. The FDIC expressly declined to establish a product-by-product approval list for tokenized reserve assets in that rule.

Do not treat these two agency rules as one universal rulebook. Identify the issuing entity, its actual supervisor, licensing route and any applicable transition or waiver arrangements. In particular, if you are a state-supervised issuer or pursuing a Federal Reserve or credit union route, obtain the rules that apply to that route. Existing issuers must continue to comply with obligations currently applicable to them. The January 18 effective date does not retroactively grant a license or authorize a December portfolio change.

For legal context, [Gibson Dunn's analysis of the OCC final framework](https://www.gibsondunn.com/the-genius-act-occ-finalizes-its-payment-stablecoin-framework/) separates reserves from capital and operational funding obligations. [The Latham & Watkins regulatory developments tracker](https://www.lw.com/us-crypto-policy-tracker/regulatory-developments) also covers the December FDIC rule and the status of other agency implementation. Both are useful secondary explanations, but the applicable agency text and licensing conditions should govern a reserve policy.

### Why a regular government money market fund needs another check

In the US, a government money market fund operates under SEC Rule 2a-7. The ordinary government fund classification allows an investment universe that can extend beyond GENIUS Act reserve eligibility. For example, the [Franklin OnChain U.S. Government Money Fund's 2026 strategy disclosure](https://www.sec.gov/Archives/edgar/data/1786958/000165558926000970/R5.htm) describes government debt and repurchase arrangements that need to be evaluated against the particular payment stablecoin reserve requirements. A general fund category is too coarse a compliance control.

Review both the binding investment restrictions and a recent portfolio holdings file. A compliant portfolio today can become noncompliant tomorrow if the manager is free to invest in a security outside the permitted categories. Checking a weighted-average maturity is insufficient if an individual instrument has a maturity or security type outside the applicable provisions. Similarly, a report showing Treasury collateral behind a repo does not describe every condition of the repo itself.

| Candidate instrument | US statutory reserve screening question | Procurement outcome |
| --- | --- | --- |
| Direct Treasury bills | Do the securities meet the statutory maturity criteria and applicable ownership requirements? | Consider subject to security-level checks and liquidity design |
| Registered government fund | Is the fund exclusively restricted to qualifying underlying reserve assets? | Require mandate and holdings evidence before approval |
| Tokenized shares of such a registered fund | Do the shares represent the qualifying security with the requisite records and legal rights? | Require token, registrar, custody and redemption documentation |
| Private Treasury fund | Does the actual legal fund satisfy the statutory registration route? | Exclude under that route if relying on a private-fund exemption |
| Fund investing in another fund | Does its portfolio include securities of the underlying fund rather than the specified direct reserve instruments? | OCC expressly rejects this structure under its fund route |
| Prime money market or structured-credit fund | Can it hold corporate credit or other assets outside permitted categories? | Do not count as a qualifying reserve fund on that basis |
| Wrapped share or yield token | Does the wrapper confer a different claim against an intermediary? | Do not infer eligibility from the underlying fund's status |

The OCC's final rule also sets a 5% minimum allocation to immediately withdrawable deposit or specified central bank balances and a 40% single-counterparty limit with stated exceptions in section 15.11(c). These are minimum or maximum regulatory constraints within that rule's scope, not a portfolio recommendation. An issuer with volatile weekend demand may need much more accessible cash than the minimum. The same fund manager, transfer agent, bank or wallet provider can create operational concentration even where a particular regulatory exposure limit has an exception.

## How other jurisdictions differ

For issuers operating internationally, assess the specific issuance and distribution entity in each country. The country of incorporation of a fund, the currency of its portfolio and the location of the blockchain nodes are different facts. A USD token offered abroad does not import the US reserve asset list into another jurisdiction.

| Jurisdiction and scope | Fund eligibility question | Reserve constraints to investigate |
| --- | --- | --- |
| United States, covered payment stablecoins | Registered fund route with an exclusive qualifying asset mandate; eligible tokenized form permitted | Applicable supervisor, segregation, concentration, reserve valuation and redemption |
| European Union, MiCA e-money tokens (EMTs) and asset-referenced tokens (ARTs) | Whether the investment meets Article 38 and the applicable rules for that token category | Same-currency investment for EMTs, deposit allocation, custody and significance-related rules |
| Hong Kong, licensed specified stablecoin issuers | A dedicated reserve investment fund with eligible underlying assets, or another arrangement accepted by HKMA | Appropriate reference asset, approved custody, liquidity and issuer-specific reserve arrangements |
| Singapore, MAS single-currency stablecoin framework | Whether the precise legal interest fits the prescribed reserve categories; no blanket tokenized fund permission in the cited framework | Same-currency backing, eligible short-duration instruments, custody and implementation status |

### European Union: e-money tokens and asset-referenced tokens

The [Markets in Crypto-Assets Regulation, Regulation (EU) 2023/1114](https://eur-lex.europa.eu/eli/reg/2023/1114/oj/eng), distinguishes EMTs referencing a single official currency from ARTs. For ordinary EMT issuance, [Article 54](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-54-investment-funds-received) sets a minimum 30% separate credit-institution deposit allocation for the safeguarded proceeds. The investment portion must meet the required low-risk liquid-asset standard under Article 38(1) and be denominated in the referenced currency. Significant EMTs can face additional obligations under Article 58.

[Article 38(2)](https://www.eba.europa.eu/regulation-and-policy/single-rulebook/interactive-single-rulebook/17835) sets conditions for UCITS units in an ART reserve, including restrictions on investment composition and concentration. The EBA's [draft regulatory technical standards for highly liquid reserve instruments](https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/asset-referenced-and-e-money-tokens-micar/regulatory-technical-standards-specify-highly-liquid-financial-instruments-reserve-assets-under) must be distinguished from adopted Commission measures. In its [2026 response on the MiCA review, page 13](https://eba.europa.eu/sites/default/files/2026-09/12cb4f01-0d51-46bf-a561-165ac486698f/EBA%20response%20to%20EC%20targeted%20consultation%20on%20MiCA%20review.pdf#page=13), the EBA was still advocating adoption of its draft liquidity standards without material amendment. Verify the latest binding measures and supervisory treatment before relying on a particular UCITS or alternative fund structure.

For an EMT treasury manager, the immediate question is whether the specific investment complies with the safeguarding and currency rules that apply to the proceeds. For an ART issuer, examine the reserve regime under Articles 36 to 38, including custody and segregation. Do not apply the 30% EMT deposit rule to every ART or assume every UCITS qualifies. A euro stablecoin cannot simply use a USD fund on the assumption that a currency conversion provider will always be available.

### Hong Kong: dedicated reserve funds

The [HKMA regulatory regime for stablecoin issuers](https://www.hkma.gov.hk/eng/key-functions/international-financial-centre/stablecoin-issuers/) came into effect on August 1, 2025 under the Stablecoins Ordinance. The annex to the HKMA's [August 2025 supervision guideline consultation conclusions](https://www.hkma.gov.hk/media/eng/doc/key-functions/ifc/stablecoin-issuers/Consultation_conclusions_on_the_Guideline_on_Supervision_of_Licensed_Stablecoin_Issuers.pdf), in its eligible asset list, includes funds that invest in the specified eligible deposits, cash, debt or reverse repo assets and are dedicated to managing a licensee's reserve assets. It also provides for other assets acceptable to the HKMA.

This dedicated-fund condition makes an unrestricted pooled fund a different proposition from a bespoke reserve mandate. Have counsel assess the proposed structure and its tokenized ownership arrangements against the licensee's obligations before treating the units as eligible. The [Hong Kong government's June 24, 2026 Legislative Council response](https://www.info.gov.hk/gia/general/202606/24/P2026062400325.htm) discusses the actual licensing regime and eligible high-quality assets, including placement with Hong Kong banks. A product announcement by a fund manager is not evidence that HKMA accepted it for a particular licensee.

### Singapore: distinguish backing from the issuer's solvency buffer

The [MAS August 2023 finalized framework](https://www.mas.gov.sg/news/media-releases/2023/mas-finalises-stablecoin-regulatory-framework) concerns single-currency stablecoins issued in Singapore that reference SGD or a G10 currency. The [consultation response, page 19](https://www.mas.gov.sg/-/media/mas-media-library/publications/consultations/pd/2023/response-to-consultation-on-stablecoins-regulation_15aug2023.pdf#page=19), sets out currency-matched reserves in cash, eligible cash equivalents or specified short-duration debt. It separately discusses liquid assets held for issuer recovery or orderly wind-down. Permission to hold money market funds for a solvency buffer is not by itself permission to include them in the backing pool.

The Singapore government's [MoneySense stablecoin explanation](https://www.moneysense.gov.sg/investments/stablecoins/) published in November 2026 still describes amendments to the Payment Services Act required to introduce the framework. Treat the finalized policy and applicable enacted requirements as distinct. Confirm commencement, licensing conditions and the regulator's view of any proposed tokenized fund rather than assuming that a 2023 policy publication is an operating authorization.

## Compare actual fund structures before requesting proposals

An important precedent is the Circle Reserve Fund. Circle's [September 30, 2026 Form 10-Q, reserve investments discussion](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm) reports approximately 84% of USDC reserves in that fund at quarter end. It describes a BlackRock-managed registered government money market fund reserved for Circle, alongside bank cash and directly held Treasury debt outside the fund. Its [August 2026 SEC Form N-MFP](https://www.sec.gov/Archives/edgar/data/844779/000119312526384920/primary_doc.xml) provides fund-level regulatory reporting. The structure demonstrates actual use of a conventional fund in stablecoin backing; it does not demonstrate a tokenized reserve position or prospective compliance with every January 2027 rule.

There is a particularly relevant new filing. Franklin Templeton submitted a [preliminary prospectus for the Franklin OnChain Stablecoin Reserves Money Market Fund on December 14, 2026](https://www.sec.gov/Archives/edgar/data/1786958/000165558926001575/c485apos.htm). It describes a government money market fund using blockchain-integrated share recordkeeping and an investment design constrained by GENIUS Act requirements. The filing is explicitly subject to completion. It is evidence of a reserve-focused product design, not proof that final terms are effective, subscriptions are open or any stablecoin issuer has approved it.

Compare it with Franklin's existing OnChain U.S. Government Money Fund, often associated with BENJI. The existing fund files [monthly portfolio reports with the SEC, including October 31, 2026](https://www.sec.gov/Archives/edgar/data/1786958/000207169126025490/xslN-MFP3_X01/primary_doc.xml). An operational tokenized fund is not necessarily a compliant reserve-specific fund. Ask which exact series and class the manager proposes, and whether its permitted portfolio meets the narrower reserve mandate.

BlackRock's BUIDL is distinct from the Circle Reserve Fund despite the shared manager name. The [July 27, 2026 SEC Form D amendment for BlackRock USD Institutional Digital Liquidity Fund Ltd.](https://www.sec.gov/Archives/edgar/data/2013810/000201381026000002/0002013810-26-000002-index.htm) identifies reliance on Investment Company Act Section 3(c)(7). A [Securitize Markets financial statement filing, page 9](https://www.sec.gov/Archives/edgar/data/1668629/000166862926000003/securitizepublicaudit.pdf#page=9) classifies its own BUIDL investment as a cash equivalent. Accounting classification and the registered-fund reserve test are separate. Do not substitute BUIDL for a Sec. 15.11(b)(6) fund on the strength of the BlackRock brand, the cash-equivalent label or similar underlying government exposure.

| Fund or asset | What the evidence establishes | Reserve buyer action |
| --- | --- | --- |
| Circle Reserve Fund (USDXX) | Existing dedicated government money market fund used in USDC backing; no tokenized share claim here | Study the dedicated mandate and liquidity relationship; do not assume third-party access |
| Franklin OnChain Stablecoin Reserves Money Market Fund | Preliminary December 2026 reserve-oriented filing | Request effective documents and actual onboarding, custody and dealing status |
| Franklin OnChain U.S. Government Money Fund | Existing fund with SEC money market holdings filings and blockchain recordkeeping | Verify the separate series and portfolio restrictions |
| BlackRock BUIDL | Private fund relying on Section 3(c)(7) | Exclude under the OCC registered-fund route absent a different qualifying legal vehicle |
| USYC | Cayman fund share with non-US investor eligibility and a Treasury mandate extending to six months | Do not count as a qualifying US reserve fund on this evidence |
| Ondo OUSG | Unregistered fund offering exposure to government debt and other funds, for accredited investors who are also qualified purchasers | Exclude under the OCC registered-fund route |
| APRIME | Private structured-credit fund, not a government money market fund | Exclude from the qualifying US reserve-fund category |

Circle's current USYC legal disclosure and product description (circle.com/usyc, accessed December 21, 2026) identify Hashnote International Short Duration Fund Ltd. as the Cayman investment vehicle and Circle International Bermuda Limited as token administrator. They specify non-US investor access and describe a Treasury bill investment horizon of up to six months. USYC and Circle's dedicated reserve fund are separate products. Similarly, Ondo's OUSG disclosure (ondo.finance/ousg, December 18, 2026 portfolio date) identifies Ondo I LP as the unregistered investment vehicle. A June 2026 [Figure investor disclosure concerning OUSG](https://investors.figure.com/node/7156/pdf#page=2) independently identifies the registration and investor restrictions. Neither a stablecoin redemption interface nor investments in other government funds satisfy the OCC's exclusive direct reserve asset fund test.

### APRIME: a useful boundary between investment products and infrastructure

APRIME is the Apollo IG MAPS Fund, launched by Superstate in December 2026. Its December fund fact sheet, pages 1, 4 and 6 (Apollo IG MAPS Fund, assets.superstate.com/documents/funds/managed/60/aprime-aprime-fact-sheet.pdf), describes a Delaware private fund relying on Section 3(c)(7), structured-credit exposure through Apollo's AMAPS program and access restricted to qualified purchasers in supported jurisdictions. Superstate Advisers LLC manages the fund; Apollo Capital Management provides limited non-discretionary sub-advisory services. It is not Apollo's general investment platform, and FundOS is the infrastructure used to support the fund's issuance and recordkeeping, rather than the investment itself.

The [FluidRWA Network Explorer](/network-explorer) records APRIME as a private structured-credit fund and reports $110,438,149 of fund assets under management as of December 17, 2026. That value includes book-entry and tokenized shares; it is not an onchain circulation figure or an independently measured reserve balance. The registry records no verified contract evidence for this profile. The fund's published dealing schedule also does not remove its ability to restrict redemptions under stress.

For reserve procurement, investment-grade ratings are not a substitute for the prescribed eligible asset list. Qualified purchaser status is a condition for access to this particular investment, not regulatory permission for a stablecoin issuer to invest customer backing in it. There may be legitimate reasons for a firm's investment team to evaluate credit exposure separately, subject to permitted activities and its own policies. That is a different decision from reserve eligibility.

The distinction extends to FundOS, Securitize and KAIO, which offer different fund infrastructure and distribution arrangements. Compare those functions in [the tokenized fund infrastructure comparison](/blog/superstate-fundos-vs-securitize-vs-kaio-tokenized-funds). Selecting a platform to tokenize an otherwise qualifying fund does not resolve its registration, investment mandate or permissible custody arrangements.

## Worked example: $100 million of stablecoins on a Friday

Assume a hypothetical OCC-supervised issuer planning for the final rule's effective date. It has $100 million of coins outstanding at $1 each and $101 million of qualifying backing at fair value. Its proposed portfolio includes $25 million in accessible bank deposits, $40 million in direct qualifying Treasury bills and $36 million in a qualifying registered tokenized fund. Assume the instruments, custody and counterparties meet the applicable reserve conditions; the example is not a regulatory determination or a recommended allocation.

The issuer's redemption arrangement promises customers payment in dollars and has a weekend process. It expects no new subscriptions during a two-day period of acute stress. Its fund can accept redemption instructions only during business-day dealing windows, and its Treasury sales do not yield usable cash on weekends. For simplicity, the initial bank balance is fully available through the issuer's payout channels and there are no fees, pending settlement receipts or changes in asset values.

| Event | Accessible cash | Remaining reserve value | Outstanding coins | Cash coverage of next demand |
| --- | ---: | ---: | ---: | ---: |
| Friday opening | $25m | $101m | $100m | $25m available |
| Friday payouts of $8m | $17m | $93m | $92m | $17m available |
| Saturday payouts of $12m | $5m | $81m | $80m | $5m available |
| Sunday requests of $10m, before payout | $5m | $81m | $80m | $5m short of demand |
| Pay $5m on Sunday | $0 | $76m | $75m | $5m requests still unpaid |
| Monday fund redemption settles $15m to bank | $15m | $76m | $75m | $15m available |
| Monday remaining Sunday payouts of $5m | $10m | $71m | $70m | $10m available |

Here coins are removed from circulation only upon completed payment, so the unpaid $5 million remains included in outstanding liabilities until Monday. A different redemption system might retire the tendered coins earlier and record a separate redemption payable; the backing analysis must still include that obligation. The fund redemption on Monday moves value from one reserve asset to another; it does not increase total reserves by $15 million.

The issuer maintained $1 million of excess reserves in the simplified model, even while it could not satisfy Sunday demand immediately. Its weekend liquidity failure would also leave the portfolio below the OCC minimum on-demand balance requirement in this scenario. Every coin can be backed by assets at fair value while the issuer still faces a payout shortfall and a potential compliance problem.

Now suppose the fund is valued at $35.82 million instead of $36 million, a hypothetical 0.5% decline, just before the weekend. Reserve value falls to $100.82 million; the cash available is still $25 million. This is a separate valuation shock. A further decline above $820,000 without replenishment would exhaust the remaining backing cushion. A bank outage that temporarily makes $10 million inaccessible would instead reduce immediately usable cash to $15 million without necessarily reducing its fair value by the same amount.

Model those risks independently. Fair-value backing, the regulatory cash minimum and the ability to pay actual redemption demand are related but separate calculations. A capital injection, sale, borrowing or repo may have different regulatory implications. Never assume a credit line against pledged reserves is available or permissible. Check the GENIUS Act's limits on reserve reuse and its specific exceptions before designing that contingency.

### What a treasury team should model in addition to the base case

An issuer adding a tokenized fund may want to reduce the administrative burden of maintaining a bill ladder or automate transfers between approved custody accounts. Estimate the benefit from documented workflows. A theoretical improvement in fund income is not enough to justify the integration if weekend payouts require costly additional arrangements.

| Stress assumption | Calculation or observation | Decision it informs |
| --- | --- | --- |
| 30% of outstanding coins redeemed over three days | Compare time-bucketed payout demand with confirmed cash arrivals | Size the immediately accessible cash allocation |
| Largest redemption bank unavailable | Exclude balances behind that bank and its payout interfaces | Decide whether another bank must be ready to pay |
| Share transfer agent cannot process orders | Treat fund realizations as unavailable until recovery | Set maximum allocation and alternate redemption route |
| NAV falls by 0.5%, followed by further loss | Revalue reserve inventory and compare with liabilities | Set excess reserve and escalation thresholds |
| Large redemptions by other fund shareholders | Assess available proceeds under the actual fund's liquidity terms | Evaluate dedicated fund versus shared liquidity pool |
| Token wallet becomes restricted | Verify whether the legally recorded shares remain accessible through an approved alternative | Determine whether recovery procedures meet the payout deadline |

The Federal Reserve's September 2026 research note, [New Forms of Money and the U.S. Monetary Aggregates](https://www.federalreserve.gov/econres/notes/feds-notes/new-forms-of-money-and-the-u-s-monetary-aggregates-20260904.html), discusses the difference between tokenized money market fund transferability and the liquidity constraints of underlying assets. The reserve program should tolerate an interruption of liquidity even when the blockchain continues processing transactions normally.

## Get a complete cash conversion procedure, not a token demo

An issuer buys a share, registers its position, values it and later requests redemption. Each event needs a responsible party and a corresponding accounting record. A fund share might be transferable 24 hours a day between approved addresses, but there may be no buyer willing to deliver fiat during a stressed weekend. A facility that swaps fund tokens for stablecoins is another liquidity route, with a different counterparty and a further redemption step before bank cash is available.

Start a meeting with the fund manager and custodian using the following timeline rather than an advertised transfer speed. The objective is to document when proceeds become unconditional and spendable in the precise currency and account used to reimburse coin holders.

| Stage | Evidence to request | Failure owner |
| --- | --- | --- |
| Subscription | Fund acceptance, fiat settlement and legal share allocation record | Manager and transfer agent |
| Custody | Registration or beneficial ownership statement, authorized wallet controls, segregation agreement | Custodian and issuer compliance |
| Redemption submission | Cutoff calendar, order ID, approval and cancellation rules | Transfer agent or distributor |
| Share debit and pricing | Entitlement record, applicable NAV and any fee or restriction | Fund administrator and manager |
| Settlement | Cash payment confirmation or precise settlement token received | Paying agent and settlement provider |
| Final cash availability | Bank credit and usable balance in payout account | Treasury and payout bank |

If the receiving bank is unable to release funds, a successful token burn or transfer can leave a claim in settlement rather than usable money. Determine how the issuer obtains confirmation, how a failed transfer is retried and which record establishes the outstanding receivable. For more detailed questions, use the [fund redemption cutoffs and queues guide](/blog/tokenized-fund-redemptions-cutoffs-queues-cash).

## Safeguarding and token rights: what to verify before funding

The fund token contract must be considered alongside the share register, custody account and signed investment terms. If an issuer holds shares through an omnibus custody arrangement, the register may identify the nominee rather than the issuer. The issuer's beneficial interest must be demonstrable and properly held under applicable reserve rules. A share held through an unauthorized bridge or wrapper may instead represent a claim on an intermediary.

Require a legal and operational description of the following points before onboarding:

- The legally binding record of the precise series and share class, how it corresponds to the token balance and which entity resolves conflicts between records.
- The issuer's ability to demonstrate ownership and withdraw proceeds if a custodian or fund distribution intermediary becomes insolvent.
- The approved token contracts and networks, transfer restrictions, upgrade authority and procedures for network interruption or duplicate representation.
- The formal process to recover registered shares when the controlling key is compromised, including who can authorize replacement and the expected operational steps.
- The prohibition or restriction on pledging assets, setting allowances, depositing reserve shares in lending contracts or granting third parties liens.

For a direct tokenized holding, specify whether treasury signers can transfer assets without compliance and custody approval. For a custodied holding, ask how the custodian establishes control and prevents unilateral transfers by another participant. The FDIC rule's custody provisions in sections 350.103 and 350.104 provide specific reference points within that regulator's scope, including control and commingling requirements.

Do not send test reserve assets to a smart contract just to see whether it accepts them. Use a documented and approved test environment or a separately authorized non-reserve transaction. A successful transfer does not verify segregation or the legal consequence of a wallet compromise.

## Reserve reporting: reconcile fund shares and stablecoin liabilities

Treasury, compliance and finance need a common as-of time. A reserve report assembled from a midnight blockchain snapshot, a previous-day fund NAV and a bank balance without a value date can create misleading coverage figures. Identify the timing of each source and treat material intervening events explicitly.

For example, the issuer may send the $15 million fund redemption instruction in the worked example before the fund debits its shares. Depending on the applicable accounting and reserve rules, it will need to track the pending redemption and any resulting receivable separately. It cannot count the original full fund position plus the expected bank credit. Nor should a representation on Ethereum and an equivalent record on another network be counted as two distinct holdings if they represent the same shares.

| Record | Independent or authoritative reconciliation source | Error to avoid |
| --- | --- | --- |
| Outstanding stablecoins | Issuance ledger, network supply and redemption payable reports | Ignoring burned coins for which payment is still outstanding |
| Bank balance | Bank statement, balance availability and value date | Including money held for other customers or earmarked for another purpose |
| Fund units | Registrar or custodian confirmation at the reporting time | Counting mirrored token balances twice |
| Fund valuation | Applicable administrator NAV times validated shares | Using the token's last traded price as an official NAV without justification |
| Fund underlying holdings | Dated regulatory or administrator holdings report and mandate | Counting portfolio securities again as directly owned issuer assets |
| Encumbrance and pending settlement | Custody and settlement records | Counting cash proceeds before a fund share transfer is completed |

For US registered money market funds, SEC Form N-MFP can help validate the underlying portfolio at the reporting date. It is not a real-time guarantee of compliance or a confirmation of the stablecoin issuer's shareholding. Require ongoing access to holdings data and a procedure for stopping additional issuance or purchasing new backing when eligibility exceptions are discovered. An examiner also needs the evidence that supports the issuer's reserve disclosures, not simply a reference to the fund's financial statements.

The GENIUS Act requires periodic reserve composition disclosure, executive certification and registered public accounting firm examination. For December 2026 implementation detail, consult the specific reporting schedules and tables in the applicable final rule. See [proof of reserve vendor due diligence](/blog/proof-of-reserve-vendor-due-diligence) for questions about liabilities, asset evidence and reporting scope.

## Make the purchase decision in stages

Begin with the reserve manager's proposed legal instrument, rather than a shortlist of tokens by market capitalization. Send a request for information only after the stablecoin issuer has identified the relevant supervisory route and regulatory reserve categories. Require comparable answers from a conventional custody fund, a tokenized fund and a direct securities manager.

| Approval gate | Acceptable evidence | Stop condition |
| --- | --- | --- |
| Legal eligibility | Applicable statutory and supervisory analysis for the exact legal instrument and issuing entity | Registration, mandate or token rights do not meet the applicable rules |
| Portfolio controls | Contractual restrictions, holdings disclosure and documented exception response | Manager can allocate to impermissible assets without an enforceable mitigation |
| Custody and ownership | Executed account documentation, registrar recognition and control procedures | Uncertain ownership, liens or unauthorized intermediary exposure |
| Redemption design | Contractual dealing terms, precise cash arrival route and documented fallback arrangements | Cash cannot reliably reach customers by the required deadline |
| Concentration and stress | Issuer-level analysis of counterparty exposures and time-bucketed liquidity | Dependence on a single provider leaves an unaddressed cash shortfall |
| Reporting and operations | Identifier-level balances, valuation records and daily reconciliation procedures | Inability to substantiate backing without counting assets twice |

Price proposals should separate fund expenses, custody, administration, conversion, bank transfer and technology charges. Ask which costs directly reduce NAV and which are paid from the issuer's operating accounts. A comparison of advertised fund yields is not an all-in cost comparison. The cheapest proposal should not advance through a failed eligibility gate.

If you are evaluating commercially available tokenized assets, use the [Network Explorer](/network-explorer) to identify the legal asset and available source evidence, then request official offering documents. Registry coverage, displayed values and network information are not endorsements or a reserve-eligibility certification. For a team also choosing the underlying issuance service, the [stablecoin-as-a-service buyer guide](/blog/stablecoin-as-a-service-buyer-guide-issuance-reserves-compliance) addresses responsibilities that should be documented between the brand, legal issuer and infrastructure providers.

Before signing a fund subscription, obtain an approved reserve policy, a signed statement of the vehicle's investment constraints, a custody and recordkeeping agreement and a dated redemption liquidity assessment. If the proposed instrument fails any legal requirement, retain it outside the backing calculation and evaluate an alternative. Bring the proposed jurisdiction, currency, size and settlement deadlines to FluidRWA to identify the relevant infrastructure providers and fund structures for formal diligence with your advisers.
