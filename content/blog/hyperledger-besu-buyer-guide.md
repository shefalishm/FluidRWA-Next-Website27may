---
title: "Hyperledger Besu: Public Ethereum, Private Networks and Production Buyer Checks"
seoTitle: "Hyperledger Besu Buyer Guide: Current Besu Production Checks"
description: "Evaluate Besu for public Ethereum or a private consortium: current naming, QBFT governance, permissioning, privacy limits, key ownership, upgrades, migration and operational acceptance tests."
date: "2026-12-09"
modifiedDate: "2026-12-09"
reviewedDate: "2026-12-09"
reviewedLabel: "December 9, 2026"
reviewedBy: "FluidRWA Research Team"
readerFirst: "true"
readerImage: "true"
imageLocked: "true"
category: "Infrastructure Buyer Guides"
slug: "hyperledger-besu-buyer-guide"
image: "/assets/blog-thumbnails/hyperledger-besu-buyer-guide.webp"
socialImage: "/assets/blog-thumbnails/hyperledger-besu-buyer-guide.webp"
imageAlt: "Hyperledger Besu: Public Ethereum, Private Networks and Production Buyer Checks FluidRWA"
answer: "The project historically called Hyperledger Besu is now Besu, an LF Decentralized Trust project and an open-source Ethereum client. It can serve as a public Ethereum execution client or underpin a private network using configured consensus such as QBFT. Buyers must distinguish membership permissioning from transaction confidentiality and verify current release support, validator governance, keys, upgrade coordination and recovery evidence."
sourceReferences: "https://www.linuxfoundation.org/press/linux-foundation-decentralized-trust-launches-with-17-projects-100-founding-members|https://docs.besu-eth.org/public-networks/concepts/node-clients|https://docs.besu-eth.org/private-networks/how-to/configure/consensus/qbft|https://docs.besu-eth.org/private-networks/how-to/use-local-permissioning|https://raw.githubusercontent.com/besu-eth/besu/main/CHANGELOG.md|https://docs.besu-eth.org/public-networks/concepts/node-keys|https://docs.besu-eth.org/private-networks/how-to/upgrade|https://docs.besu-eth.org/private-networks/how-to/backup|https://docs.besu-eth.org/private-networks/how-to/deploy/cloud|https://docs.besu-eth.org/private-networks/how-to/configure/consensus/migrate-from-ibft-to-qbft"
ctaTitle: "Shortlist Against a Besu Operating Brief"
ctaText: "Share your deployment model, confidentiality boundary, validator governance and acceptance requirements before comparing implementation proposals."
ctaLabel: "Share Your Besu Requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&article=hyperledger-besu-buyer-guide"
faq1q: "Is Hyperledger Besu still the correct project name?"
faq1a: "The current name is Besu, an LF Decentralized Trust project. Hyperledger Besu is the historical name and still appears in older documentation, procurement templates and articles. Use current Besu documentation and release notes when specifying a deployment."
faq2q: "Is Besu only for private blockchains?"
faq2a: "No. Besu can run as an execution client on public Ethereum networks and can also underpin private networks. Public Ethereum proof of stake and private QBFT networks have different consensus and operating responsibilities."
faq3q: "Does a public Ethereum Besu node need a consensus client?"
faq3a: "A full public Ethereum proof-of-stake node pairs an execution client such as Besu with a consensus client. Performing validator duties adds a validator client and its separate key responsibilities. Running Besu alone does not make you a public Ethereum validator."
faq4q: "Does permissioning make Besu transactions confidential?"
faq4a: "No. Permissioning controls access or accepted activity within its configured scope. It does not automatically hide shared ledger data from authorized nodes. Confidentiality requires an explicit data-flow design and testing of every relevant reader."
faq5q: "Does current Besu include the old Tessera privacy workflow?"
faq5a: "Do not assume it does. The official changelog records removal of Tessera privacy and onchain permissioning in 25.6.0, followed by removal of the EEA and PRIV API groups in 25.7.0. Old demonstrations are not evidence of current support."
faq6q: "What happens when a QBFT network loses too many validators?"
faq6a: "Block production can stall when the participating validator set cannot meet the required quorum. Map validator votes to independent organizations and failure domains, then rehearse outages and recovery using the exact proposed version and topology."
faq7q: "Does protecting a Besu node key protect customer assets?"
faq7a: "Not by itself. Node identity, private-network validator authority, transaction signing and public Ethereum validator keys have different roles. A node security module does not automatically provide account custody, withdrawal controls or business approvals."
faq8q: "What should a Besu proof of concept demonstrate?"
faq8a: "It should demonstrate the intended business flow and controlled failures: permission denial, confidentiality boundaries, validator outages, safe retries, coordinated upgrades, backup restoration and provider exit. Agree acceptance evidence before running the tests; a local tutorial is not production acceptance."
---

A consortium's demonstration looks reassuring. Approved participants connect, a contract records a transfer and every dashboard turns green. Then a buyer asks whether another member can read the transfer details. The answer is, "It is a private network." That answers who can join, not necessarily who can see.

**The project historically called Hyperledger Besu is now Besu, an LF Decentralized Trust project.** It is an Ethereum client, not a complete custody service, confidentiality system or consortium operating agreement. A sound purchase starts by specifying which job Besu will perform and who supplies the surrounding controls.

This guide is for teams evaluating a Besu implementation or operating proposal. If you are still choosing among fundamentally different ledger models, use the separate [Besu, Corda and Canton architecture comparison](/blog/besu-vs-corda-vs-canton-private-ledger-architecture). Here, the decision is narrower: what must a Besu-based production proposal demonstrate before you accept it?

## Start With the Current Name and the Actual Deployment

The Linux Foundation's [September 2024 launch announcement](https://www.linuxfoundation.org/press/linux-foundation-decentralized-trust-launches-with-17-projects-100-founding-members) explicitly states that Hyperledger Besu would be named Besu. Old names in a supplier presentation are not proof of a problem, but they are a reason to check whether its technical assumptions are equally old.

Ask for an architecture cover sheet naming the project, repository, client version, deployment target and accountable operator. "Hyperledger stack" is too broad. "Ethereum-compatible" is also insufficient without the proposed network, protocol configuration and integration requirements.

| Proposed use | Besu's role | Additional responsibility to assign |
|---|---|---|
| Public Ethereum access | Execution client processing transactions and state | Consensus client, secure API access and node operations |
| Public Ethereum validation | Execution component of a validator stack | Consensus and validator clients, validator keys and operating safeguards |
| Private consortium ledger | Ethereum execution plus configured private-network consensus | Membership, validator governance and coordinated protocol policy |
| Financial application on a private network | Ledger foundation beneath the application | Asset records, business permissions, custody, confidentiality and reconciliation |

Keep these models separate in the proposal. A company can run Besu on public Ethereum without creating a private chain. A private QBFT network does not inherit public Ethereum's validator economics or security merely because it uses Ethereum tooling.

## Public Ethereum: Execution Is Not Consensus

The official [node-client documentation](https://docs.besu-eth.org/public-networks/concepts/node-clients) explains the split. Besu executes transactions, updates state and serves execution-layer interfaces. A public Ethereum full node also needs a consensus client, connected through the Engine API. A validator client performs attestations and block-proposal duties when validation is intended.

This distinction changes ownership. A service desk that watches only the Besu process can miss a problem in the consensus component or their connection. A buyer should require monitoring for the complete stack rather than a screenshot showing that the execution service is running.

Ask the operator to describe what users see when the consensus client stops, when the execution client falls behind and when the connection between them fails. Require an alert owner and an application response for each case. "The API responds" is not enough if the data is stale.

For public validation, document signing and recovery separately from ordinary transaction submission. Do not let the phrase node key conceal the distinct responsibilities of network identity, validator signing and withdrawal control. A proposal for read access should not quietly include public validation duties that the buyer did not request.

## Private Networks: Define the Consortium Before the Servers

A private network needs an agreement about who may participate and who may change that decision. The agreement should identify organizations, authorized representatives, voting authority, emergency actions and the treatment of a departing member.

Create a membership lifecycle: proposed, assessed, admitted, active, restricted, suspended and exited. For each transition, specify the business approval and the technical change. Admitting an institution might require node connectivity, application accounts, certificates and access to support records. Updating one allowlist does not complete all those tasks.

Separate the roles of member, validator, API user, application administrator and observer. One institution may occupy several roles, but each role carries different powers. A node that can read the ledger does not necessarily need authority to issue assets or change contract rules.

Your consortium charter should also define dispute handling. If members disagree about a mistaken instruction, who can pause the application, authorize a corrective transaction or communicate with affected users? Consensus determines accepted ledger history under the configured rules. It does not decide whether a business correction is appropriate.

## QBFT: Buy a Failure Model, Not a Validator Count

Besu's [QBFT documentation](https://docs.besu-eth.org/private-networks/how-to/configure/consensus/qbft) recommends QBFT for private networks and describes validator signatures, membership changes and the risk of stalled block production when too many validators stop participating.

The familiar Byzantine fault-tolerance planning model uses at least 3f + 1 validators to tolerate f Byzantine faults. Four validators is the conventional minimum configuration for tolerating one such fault. That is a fault-model illustration, not a claim that any four servers form a resilient consortium. Confirm the exact quorum and validator-management behavior for the selected version and configuration.

For a four-validator rehearsal, require evidence that the intended three-validator quorum can continue after one validator is unavailable. Then remove another validator and verify the expected loss of progress. The second case is important: a system that reports every submitted transaction as complete while it cannot commit blocks has failed the application acceptance test.

Map votes to control, not logos. Four validators hosted under one administrator, one access policy and one failure domain can fail together. A member running multiple validators can also have more protocol influence than a membership chart implies.

| Governance question | Evidence to request |
|---|---|
| Who controls each validator? | Organization, operator, key controller and infrastructure owner |
| Which failures can happen together? | Region, network, identity service, signing service and administration map |
| Who adds or removes validators? | Configured mechanism, approvals and recorded change procedure |
| What happens during maintenance? | Quorum calculation before each stop and a halt condition |
| What happens after quorum loss? | Recovery authority, communication plan and application queue behavior |

These are proposed checks, not benchmark results. Keep liveness, the ability to make progress, distinct from safety, the consistency of committed history. Meeting a quorum requirement also does not make an erroneous contract instruction economically correct.

## Permissioning Is Not Transaction Privacy

The current [local-permissioning guide](https://docs.besu-eth.org/private-networks/how-to/use-local-permissioning) describes node and account allowlists. Node rules control permitted peer connections. Account rules operate within their documented local scope. Each node's configuration must be managed; the presence of an allowlist is not evidence that every participant enforces the same policy.

The guide specifically notes that an importing node can add a block containing transactions from accounts absent from its own allowlist. Do not mistake local transaction admission checks for a universal business authorization rule. Require the proposed application restrictions to hold through every supported submission route.

Build three separate requirements: who can connect, who can submit or perform an application action, and who can read the resulting data. Do not label all three simply "private."

For confidentiality, draw a reader map. Include validator and nonvalidator nodes, API users, administrators, backups, logs, monitoring, analytics and support exports. A field hidden in the portal may remain visible through an authorized node or retained operational data.

If a design keeps sensitive documents offchain and records references or commitments, ask what information still leaks through identifiers, amounts, timing and participant relationships. Ask who retains the documents and how access changes after a member exits. Neither encryption nor offchain storage removes those operational questions.

A useful rejection test is concrete: provide a member with only its intended privileges and ask the implementation team to attempt to retrieve another member's protected data through every exposed route. Record each permitted disclosure and each expected denial. This is an acceptance requirement, not a promise that Besu supplies the confidentiality mechanism.

## Old Privacy Tutorials Are a Migration Warning

Do not accept a Tessera demonstration as evidence of current Besu privacy support. The official [changelog](https://raw.githubusercontent.com/besu-eth/besu/main/CHANGELOG.md) records removal of Tessera privacy and onchain permissioning in version 25.6.0. It records removal of the EEA and PRIV privacy API groups in 25.7.0. Its 26.7.0 section says feature sunsetting is complete and describes further proof-of-work removals.

Those historical entries matter more than a tutorial's attractive interface. A design that depends on removed APIs needs a migration decision, not merely a newer container image. A deprecated feature and a removed feature are also different states: one may still run with warnings; the other cannot be assumed available.

Ask for a dependency inventory covering privacy APIs, consensus mode, synchronization settings, command-line options, plugins and monitoring. Mark each as supported, deprecated, removed, replaced or unresolved for the proposed target release. Attach an owner and disposition to every unresolved item.

Avoid specifying "latest Besu" as the only version requirement. The main-branch changelog can contain unreleased changes. Pin a released artifact, verify its origin, review intervening changes and record why it fits the network. No single release number is a permanent buying recommendation.

## Keys, Custody and Administrative Authority

Besu's [node-key documentation](https://docs.besu-eth.org/public-networks/concepts/node-keys) states that its local node private-key file is not encrypted. It also distinguishes hardware-backed node-key operations from public-network account transaction signing and proof-of-stake validator keys. On QBFT and IBFT private networks, node addresses are validator addresses, which makes node-key control especially consequential.

Build a key register organized by authority rather than product name:

- Network identity and, where applicable, private-network validator authority.
- Transaction-signing authority for application accounts.
- Contract administration, upgrades, pausing and recovery.
- Public Ethereum validator duties, if included in scope.
- Backup access, infrastructure administration and emergency credentials.

For each entry, name the controller, storage boundary, approval process, backup method, rotation procedure and revocation consequences. A hardware security module can protect key operations within a particular integration; it does not decide who should be authorized to request them.

Ask the supplier to demonstrate the difference between a lost node and a compromised signer. Restoring a database may help the first case but leave the second case unresolved. A signer incident can require access revocation, contract-role changes and investigation of already authorized instructions.

Likewise, multisignature or policy-based transaction approvals need their own requirements. They are not automatically supplied by distributing validator nodes. For surrounding custody responsibilities, use the [custody, wallet and settlement role guide](/blog/tokenized-asset-custody-wallet-settlement-roles).

## Release and Upgrade Ownership Must Be Contractual

There are at least three change streams: client software, network protocol rules and application contracts. Put them on separate approval tracks even when one maintenance window covers several changes.

The official [private-network upgrade guide](https://docs.besu-eth.org/private-networks/how-to/upgrade) distinguishes node upgrades from protocol upgrades. Private-network participants must coordinate protocol milestones; inconsistent configuration can fork the network. Public-network operators instead need releases compatible with the applicable public-network upgrades.

Before approving a change, request the exact artifact, configuration diff, dependency compatibility, rehearsal evidence, maintenance sequence and abort conditions. Identify who watches quorum while nodes are restarted. A rolling update is safe only within the actual failure budget, not because the deployment tool calls it rolling.

Define rollback carefully. Starting an older binary against a database changed by a newer release may be unsafe. An application rollback also cannot erase a committed external effect merely by restoring yesterday's user interface.

Require the service agreement to name the owner for release monitoring, security notices, emergency patch decisions and coordination with other members. Community software availability is not the same as a purchased response commitment. Specify escalation and evidence delivery without assuming a foundation provides your production service desk.

## Migration Is More Than Changing a Consensus Label

The official [IBFT-to-QBFT migration procedure](https://docs.besu-eth.org/private-networks/how-to/configure/consensus/migrate-from-ibft-to-qbft) describes a future migration block and coordinated configuration updates. Its instructions retain the original IBFT configuration while adding QBFT configuration. This is a defined transition, not permission to casually rewrite a live genesis file.

For an existing deployment, inventory the source version, consensus configuration, validator set, contracts, APIs, history needs and application dependencies. Rehearse on a controlled copy or representative environment, with secrets and confidential data handled appropriately.

Set checkpoints before, at and after the transition. Compare agreed balances, contract state, validator membership, application reads and event processing. Include an operator who deliberately misses the configuration update so the team can demonstrate detection and containment in the rehearsal.

For removed privacy features, there may be a separate data and application migration rather than a consensus transition. Identify how historical confidential records remain accessible to authorized parties and how new transactions will be handled. Do not promise a drop-in replacement unless the exact implementation and migration have been demonstrated.

## Require Recovery Evidence, Not Backup Checkmarks

Besu's [backup and restore guide](https://docs.besu-eth.org/private-networks/how-to/backup) covers genesis configuration, data restoration and protection against accidental downgrade. Replicated ledger data helps availability, but it does not replace recoverable configuration, protected keys or the application records needed to interpret transactions.

Write a restoration scenario in which the original operator is unavailable. The replacement team must identify the correct artifact, configuration, permissions, identity material and trusted network state. The result should include an evidence pack, not just a running process.

Separately test application recovery. An indexer might lag after the ledger has recovered. A message consumer can replay events and create duplicates unless the business workflow handles them safely. The accounting team needs to know whether an instruction committed before a timeout, not merely whether a server restarted.

The [cloud deployment guidance](https://docs.besu-eth.org/private-networks/how-to/deploy/cloud) recommends spreading validators and bootnodes across availability zones and regions. Translate that into a dependency map: shared networking, credentials, storage services and signing systems can still create correlated failures across apparently separate machines.

## The Acceptance Matrix to Attach to a Proposal

The following cases are buyer-designed test requirements. They have not been executed for this article, and no supplier is claimed to have passed them. Use fictional assets in an isolated environment and agree the evidence before testing.

| Test | Expected evidence | Stop condition |
|---|---|---|
| Unapproved peer attempts connection | Denial through the configured membership controls | Undocumented access route remains open |
| Unauthorized application action | Rejection at the required enforcement layer | Portal-only restriction can be bypassed |
| Authorized reader seeks protected data | Documented disclosure boundary across nodes, logs and exports | Confidentiality relies only on hidden screen fields |
| Validator outage within planned tolerance | Continued committed progress and alert ownership | Submission acknowledgments are mistaken for commitment |
| Loss beyond planned quorum tolerance | Detected stall, safe queueing and controlled recovery | Application invents completion or silently loses instructions |
| API timeout after submission | Original transaction resolved before retry | Duplicate asset instruction is created |
| Coordinated release change | Approved versions, configuration agreement and state checks | Unsupported downgrade is the only recovery plan |
| Restore without the original operator | Recovered node and reconciled application evidence | Critical keys or configuration exist only with the supplier |
| Member or supplier exit | Revoked access, retained records and usable handover | Buyer cannot operate or appoint a replacement |

Run performance exercises against the actual workflow, not empty transfers alone. Include representative contract calls, concurrent reads, event consumption and failure recovery. Agree the workload, duration, environment and measurements. Do not accept an unqualified throughput number as evidence that your application will behave the same way.

## Questions That Make Proposals Comparable

Give every bidder the same operating brief. Ask which parts are standard Besu, custom application code, plugins, hosted services or third-party dependencies. Require exclusions as well as inclusions.

Who owns the network configuration? Which organization can change the validator set? What exact data is visible to a member node? Which current-release features enforce each promised boundary? Who controls transaction-signing and administrative keys? What breaks if the supplier disappears?

Then ask for the release policy, incident responsibilities, restoration evidence, migration plan and handover materials. Compare implementation, operations, security review, integration and exit work separately. Open-source software does not eliminate those obligations, and a managed service does not make the buyer's governance decisions disappear.

Use [the vendor due-diligence checklist](/blog/rwa-vendor-due-diligence-checklist) for the broader supplier review. To prepare a shortlist, [share your Besu requirements](/submit-requirement?source=blog-shortlist&article=hyperledger-besu-buyer-guide) with the public or private deployment model, confidentiality boundary and acceptance matrix attached.

The buying decision should survive an awkward question after the demonstration. Besu can be a capable ledger foundation. Production readiness is the documented ability of the complete arrangement to enforce the intended rules, fail predictably, recover and remain operable when people, versions and suppliers change.
