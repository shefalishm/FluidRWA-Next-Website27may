---
title: "Verdict Machine: Who Can Change Where Your Onchain Payments Go?"
seoTitle: "Verdict Machine: Onchain Risk Monitoring and Transaction Controls"
description: "Explore Verdict Machine’s approach to onchain risk. Follow a change of payee through an alert, an API decision and a required co-signer before funds move."
slug: "verdict-machine-onchain-risk-monitoring"
date: "2026-12-31"
reviewedDate: "2026-12-31"
reviewedLabel: "December 31, 2026"
category: "Security"
answer: "Verdict Machine builds risk assessments and transaction controls around the way an organization uses digital assets. Its API can return a decision for a wallet to enforce. In a required co-signer setup, withholding a necessary signature can stop execution. The practical question is which payments and administrative changes actually have to pass through that check."
ctaTitle: "Discuss your onchain risk requirements"
ctaText: "Tell us which wallets, protocols and approval steps you need to monitor, and where a decision must take effect."
ctaLabel: "Share your requirements"
ctaUrl: "/submit-requirement?source=vendor-profile&article=verdict-machine-onchain-risk-monitoring"
ctaSecondaryLabel: "View Verdict Machine’s profile"
ctaSecondaryUrl: "/fluidrwa/verdict-machine"
faq1q: "What does Verdict Machine do?"
faq1a: "It describes a service that maps an organization’s digital asset activity and dependencies, investigates exposures and develops controls for its specific operating rules."
faq2q: "Does an API response stop a payment?"
faq2a: "Only if the system responsible for signing or release acts on the response. Ask the team to show the result in the wallet or payment application as well as the decision returned by the API."
faq3q: "What changes with a required co-signer?"
faq3a: "Where the signing arrangement actually requires the co-signer, a refused signature can prevent execution. Establish which transaction types and alternative paths are covered before relying on this arrangement."
faq4q: "Is Verdict Machine a smart contract auditor?"
faq4a: "This profile covers monitoring, assessment and transaction controls. For an independent review of source code, ask for an audit engagement with its own scope, tests and written findings."
faq5q: "How does this differ from wallet simulation?"
faq5a: "Simulation can show what a transaction would change. An organization-specific policy can ask whether that change was authorized, even if it touches a familiar address or no money moves immediately."
faq6q: "What should we bring to a product demonstration?"
faq6a: "Bring a fictional approval policy, a valid change, an outdated approval and the record a reviewer needs. Ask the provider to identify the actor, the decision and the effect in the receiving system for each case."
image: "/assets/blog-thumbnails/verdict-machine-onchain-risk-monitoring-creative-20261231.webp"
imageAlt: "FluidRWA: Verdict Machine: Who Can Change Where Your Onchain Payments Go? A brass checkpoint holds a silver ingot at a treasury junction."
socialImage: "/assets/social/verdict-machine-onchain-risk-monitoring-creative-20261231.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
sourceReferences: "https://verdictmachine.com/|https://verdictmachine.com/faq|https://verdictmachine.com/use-cases/crypto-protocols|https://verdictmachine.com/use-cases/fintechs|https://www.ycombinator.com/companies/verdict-machine|https://www.draperdragon.com/insights/verdict-machine-investment|https://verdictmachine.com/privacy-policy"
---

In this example, at 9:02 on a Monday, a protocol administrator changes the wallet that receives staking rewards. No money moves. By lunchtime, the treasury team has signed off on its usual list of outgoing payments. Every amount matches the books.

On Friday the rewards go to the wrong place.

Where should the team have intervened? Someone checking Friday’s payment would have seen an instruction working exactly as configured. The decision that mattered happened four days earlier, when an administrator changed the recipient.

This is the kind of risk addressed by **Verdict Machine**, a digital asset risk company. The company asks teams to describe how their operation should work, then builds checks around the places where those expectations could be broken. Its own protocol example follows a change of reward recipient. The interesting part is what a buyer would have to do to turn that example into a working control.

## What does Verdict Machine look at before a payment?

Imagine a treasury manager drawing the payout process on a whiteboard. She draws an arrow between the protocol and the receiving wallet. The engineer adds a small box above the arrow: an administrator can change where it points. A second engineer adds a note: there is a backup administrator for holidays. Finance adds that the backup is permitted to make corrections only after a second person signs off.

The first drawing showed how the money moves. The final one also shows who can change its route and under what conditions.

Verdict Machine describes mapping assets, accounts, permissions and dependencies, investigating the risks they create and proposing rules for the organization to approve. Its public materials cover three different jobs:

- **Asset managers** can investigate the protocols they rely on. A portfolio team might ask which holdings depend on one outside service and what would change its decision to keep that exposure.
- **Protocol operators** can examine privileged changes. A team that pays staking rewards can specify the destinations it accepts and what should happen when someone proposes a different one.
- **Payments teams** can assess transaction patterns and counterparties. An investigation might start with several individually ordinary transfers that look unusual when considered together.

These are examples of how to evaluate the offering. They do not establish that every account, network or service a particular institution uses is covered.

The [FluidRWA company profile](/fluidrwa/verdict-machine) summarizes the product, the team and where the operator retains responsibility. A buyer evaluating a conventional code review should start with the [security directory](/vendors/security-audit-companies) and specify the independent review it needs.

## A familiar destination can still be the wrong one

Suppose a fund has two approved receiving accounts. Account A collects proceeds for its income portfolio. Account B belongs to the same manager but collects proceeds for its growth portfolio. Both are real, both are active and the same finance director can see them.

An operator preparing a change for the income portfolio selects B. A list of addresses approved for the entire company would admit either choice. An operator looking for an unfamiliar recipient might also wave it through. The person who notices the error could be the accountant reconciling the two portfolios a week later.

The better question is narrower: **May this account receive proceeds from this portfolio under the approval that is in force today?**

Verdict Machine says its team builds checks around the way an organization operates. Use the two-account example to find out what that means in practice. Give the vendor a short set of instructions and fictional data. Ask someone from operations to review the resulting rule without help from the engineer who configured it.

Ask the reviewer to change one fact at a time. If B becomes the correct account next month, does its approval start today or on the effective date? What if the authorization is withdrawn between preparation and release? Can finance explain a decision made yesterday after the policy changes tomorrow?

A convincing demonstration ends with a record that an employee outside the product team can read. For example: “The request would move income payments to the growth account. The income portfolio has no approval for that destination. The payment operator stopped the change at 09:02.” This is a sample of the evidence a buyer might request, not a quotation from a production system.

## Who actually stops the transaction?

Verdict Machine’s protocol materials describe two arrangements. Under the first, the customer sends the proposal to an API and receives a decision. Under the second, Verdict Machine participates as a required co-signer. The same decision can have very different consequences.

| Arrangement | What the team receives | What a buyer should witness |
| --- | --- | --- |
| Monitoring alert | Notice of a relevant event | The correct person receives the alert and can identify the affected account and next payment. |
| API screening | An approval, review or block decision and the policy behind it | The wallet or payment service applies the decision before release. |
| Required co-signer | A signing decision within the configured approval process | A refused signature actually prevents completion on the agreed route. |

Consider the API path first. A product manager can see “block” appear in the demonstration and reasonably assume the transfer has stopped. Ask the wallet operator to show its own record for that request. It should be possible to find the proposal by reference and establish whether it was cancelled, held, returned for correction or submitted anyway.

Now consider co-signing. The word **required** carries the weight. A customer should be able to identify the accounts, transaction types and approval routes that depend on the additional signature. Ask about the arrangements for maintenance and service interruptions. If an urgent supplier payment cannot wait, who has authority to decide what happens next? Ask for a demonstration in a test environment using no real funds.

For a broader comparison of these responsibilities, read [Blockaid, Blowfish and Hypernative, with a separate look at Verdict Machine](/blog/blockaid-vs-blowfish-vs-hypernative-web3-security). The feature to compare is the point where an organization can still change the outcome.

## What does a useful report look like on Friday?

Return to the original rewards example. Imagine an illustrative schedule of 2,000 units each Friday across four Fridays. The approved recipient receives the first payment. The administrator changes the destination before the second Friday. The finance team discovers the change just before the fourth run.

The account has received 2,000 of the 6,000 due so far. Two payments totaling 4,000 need investigation. Another 2,000 is scheduled but has not left. Calling it a 6,000 loss would mix an unresolved payment with a future commitment. Even the 4,000 might be recoverable if the second recipient was another account the organization controls.

A report that helps the finance director should answer four questions in order:

1. **What changed?** Show the previous destination, the replacement, the effective time and the permission used to make the change.
2. **Which payments followed it?** List the affected references and the account that actually received each payment. Separate completed transfers from pending ones.
3. **What can still be changed?** Identify the owner of the upcoming payment and when that person must act.
4. **What closes the case?** Record the corrected instruction, who approved it and how the team confirmed receipt on the next run.

This is one way to judge the company’s claim that it provides findings with supporting evidence. Give the output to someone who did not attend the demonstration. If that colleague cannot separate the completed payments from the amount still due, ask for the report to be revised before expanding the pilot.

## What is known about the company?

Y Combinator lists Verdict Machine in its Summer 2026 cohort and identifies the three founders. Draper Dragon published its reasons for investing in the business. Those sources help establish the company’s background. An investor has a financial interest in the outcome, so a buyer looking for evidence about deployment should also ask to hear from a customer using a comparable service.

A useful reference question is “What did your team still have to build?” A customer may be pleased with the investigation and have written its own wallet integration. Another may rely on a required co-signer. A third may commission periodic assessments only. The same company name on three shortlists can represent three very different assignments.

Ask the customer about the last time it had to change a rule. How long did it take to get the change reviewed? Did the old version stay active until the replacement was approved? Could someone reproduce the original decision later? Those answers help establish the staffing and operating costs that a vendor demonstration rarely covers.

## What to settle before a pilot

Choose one workflow and name the person responsible for it. Give that person three cases to bring to the meeting: a normal request, a valid exception and a change that should stop. Use the same starting information for every supplier, and keep the expected outcomes with the buyer until the end.

The most useful fourth case is an old approval. Let the team approve the right destination, then change the instructions before the simulated payment runs. Watch what happens to the old request. If the proposed action changes while the approval stays in place, find out whether the approver can see that mismatch.

Agree what information the service can retain and for how long. The company’s website privacy notice expressly distinguishes website information from customer product data. Ask for the service agreement covering wallet labels, policy histories, transaction records, access by support staff and deletion after the pilot. A public address linked to an internal client name tells a different story from the same address on its own.

Finally, ask the team to leave you with one approved rule, one rejected proposal, the reasons for each and the matching record in the customer’s own system. If finance can follow the money and operations can explain exactly who stopped the change on Monday morning, the pilot has answered a question a feature list cannot.

**Vendor spotlight:** Verdict Machine supplied information for this vendor introduction. The examples are illustrative. FluidRWA has not tested the product in a production environment or audited its security.
