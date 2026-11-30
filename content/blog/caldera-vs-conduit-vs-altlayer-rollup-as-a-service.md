---
title: "Caldera vs Conduit vs AltLayer: Rollup Stack and DA Choices"
description: "Compare Caldera, Conduit and AltLayer on rollup stacks, data availability, finality, bridge controls, failure recovery and chain ownership."
date: "2026-08-26"
reviewedDate: "2026-08-26"
reviewedLabel: "August 26, 2026"
modifiedDate: "2026-11-30"
editorialUpdatedLabel: "November 30, 2026"
category: "Rollup Infrastructure"
slug: "caldera-vs-conduit-vs-altlayer-rollup-as-a-service"
readerFirst: "true"
readerImage: "true"
image: "/assets/blog-thumbnails/blog-caldera-vs-conduit-vs-altlayer-rollup-as-a-service-editorial.webp"
imageAlt: "FluidRWA - Caldera vs Conduit vs AltLayer: Rollup Stack and DA Choices - engineers reviewing a layered blockchain architecture"
answer: "Caldera, Conduit and AltLayer offer managed rollup infrastructure, but the right choice depends on the exact deployment. Caldera pairs its Rollup Engine with Metalayer interoperability; Conduit documents OP Stack, Arbitrum Orbit and Agglayer CDK configurations; AltLayer combines RaaS with optional restaked services. Compare settlement, data availability, bridge authority, operational responsibilities and a rehearsed exit, not a universal speed ranking."
ctaTitle: "Choose a chain your team can operate"
ctaText: "Share your application, settlement requirements and operating constraints to build a focused infrastructure shortlist."
ctaLabel: "Submit Your Requirements"
ctaUrl: "/submit-requirement?source=rollup-comparison&article=caldera-vs-conduit-vs-altlayer-rollup-as-a-service"
ctaSecondaryLabel: "Explore Vendor Categories"
ctaSecondaryUrl: "/web3vendorecosystem"
socialImage: "/assets/social/blog-caldera-vs-conduit-vs-altlayer-rollup-as-a-service-editorial.jpg"
socialTitle: "Caldera vs Conduit vs AltLayer"
faq1q: "What is the main difference between Caldera, Conduit and AltLayer?"
faq1a: "Caldera combines managed rollup deployment with its Metalayer interoperability offering. Conduit documents OP Stack, Orbit and Agglayer CDK configurations and related chain infrastructure. AltLayer offers RaaS and optional restaked services. These product orientations do not establish a winner: compare the exact framework, settlement parent, DA mode, bridge and operating responsibilities proposed for your chain."
faq2q: "Does a transaction receipt mean a rollup withdrawal is ready?"
faq2a: "No. A receipt can show execution before transaction data is published or finalized on the settlement parent. Withdrawal eligibility follows the bridge's own rules and proof or challenge process. Keep transaction finality and bridge withdrawal readiness as separate states in the application."
faq3q: "Is private data availability the same as private execution?"
faq3a: "No. Restricting access to stored batch data does not automatically conceal transactions from sequencers, RPC operators, explorers, counterparties or other services. Define which data must be hidden from which parties and test every access path, rather than treating one private component as a private system."
faq4q: "Can any supported stack use any listed DA option?"
faq4a: "Do not assume that. Support can depend on framework release, settlement parent, deployment mode and enablement process. Conduit's documentation scopes Conduit DA to OP Stack and Agglayer CDK rather than Orbit. Other providers' broad product menus also need configuration-level confirmation, particularly where detailed documentation describes beta or forthcoming integrations."
faq5q: "Does every AltLayer rollup include VITAL, MACH and SQUAD?"
faq5a: "Do not assume that. The modules describe verification, finality and sequencing services respectively, but buyers must establish which services are enabled, their operator and upgrade authorities, and how the chain behaves without them. A service name is not proof of deployment or a replacement for the underlying settlement and bridge rules."
faq6q: "How should teams test rollup performance?"
faq6a: "Use the same application workload and documented configuration across proposals. Measure accepted, included and settled transactions separately, together with latency distributions, RPC errors, batch or proof backlog and recovery after faults. Report the duration and transaction mix; a short peak-throughput demonstration is not a sustained operating result."
faq7q: "What should a RaaS exit plan include?"
faq7a: "Include key and role ownership, contract and software versions, chain configuration, reproducible infrastructure, retrievable history, DA access, RPC and indexer restoration, and bridge obligations. Rehearse an independent node or replacement operator recovery. Distinguish moving the operator from shutting down a chain and settling remaining user claims."
faq8q: "Does a tokenized-asset project need its own rollup?"
faq8a: "Not necessarily. An existing chain can be sufficient when its execution, transaction admission and operating model meet the application's needs. A dedicated rollup adds responsibilities for sequencing, data availability, upgrades, bridges and recovery. Choose it for an explicit requirement that cannot be met adequately by the simpler deployment."
---

## A chain can launch quickly and still be difficult to operate

Your demo chain works. Then the sequencer stops accepting transactions just as a customer needs to withdraw. The explorer still loads, the wallet shows a receipt and the support team says the infrastructure is healthy. Which statement tells you whether the customer can actually recover their assets?

That is the useful starting point for comparing Caldera, Conduit and AltLayer. A managed deployment removes infrastructure work, but it does not remove the need to understand who controls the chain, where its data lives and what happens when a dependency fails. The best proposal is the one your team can explain and test, including on a bad day.

This comparison focuses on framework selection, data availability, finality and operational ownership. For wallet onboarding and gas sponsorship, use the separate [Caldera, Conduit and Gelato appchain comparison](/blog/caldera-vs-conduit-vs-gelato-raas-appchains).

| Buyer priority | What to examine | Evidence to request |
| --- | --- | --- |
| Managed deployment with cross-chain applications | Caldera's Rollup Engine configuration and the particular Metalayer route | Framework version, verifier policy, router contracts and upgrade authority |
| A documented OP, Orbit or Agglayer CDK deployment | Conduit's stack-specific configuration rather than its combined feature menu | DA compatibility, gas-token constraints, operator roles and recovery procedure |
| Optional verification, finality or sequencing services | AltLayer's proposed stack and separately enabled restaked modules | Active contracts, operator assumptions, fallback behavior and service boundaries |
| Production continuity | All three on the same application workload | Failure exercises, settlement backlog, withdrawal status and an independent recovery test |

## First decide whether you need a dedicated chain

A rollup is not the default answer to every application requirement. Start by identifying the constraint that an existing network cannot satisfy: execution customization, transaction admission, application-specific capacity, a required operating boundary or a particular integration. Then ask whether a dedicated chain actually resolves it.

| Approach | What the team retains | Work that does not disappear |
| --- | --- | --- |
| Application on an existing chain | Application contracts, interfaces and integration choices | Contract security, wallet support, monitoring and user recovery |
| Managed rollup | A dedicated deployment with contracted infrastructure operations | Configuration approval, admin authority, bridge exposure and business continuity |
| Self-operated framework or SDK | More direct infrastructure and upgrade responsibility | Sequencing, batching, proving where applicable, DA operations and incident response |

A framework supplies software and protocol components. A RaaS arrangement adds services around operating a particular deployment. Those services can differ even when the underlying framework is identical. A useful proposal therefore names both the software release and the responsibilities the provider accepts.

For a tokenized fund, an existing chain might already satisfy the required transfer restrictions and records workflow. Adding a rollup would introduce new bridge and recovery dependencies without fixing the legal ownership or servicing process. Conversely, an application that genuinely needs customized execution may justify those responsibilities. Write down the reason before choosing a provider.

## Compare one deployment, not three product catalogues

The current documentation describes overlapping capabilities, not an unrestricted set of interchangeable components. Send each provider the same configuration sheet. Treat any unsupported combination as a design decision to resolve, not an empty cell to fill with a marketing label.

| Configuration field | Specify in the proposal |
| --- | --- |
| Framework | Exact stack, release, supported modifications and upgrade process |
| Settlement | Immediate parent chain and the complete path to the intended settlement layer |
| Data availability | Where full batch data goes, who can retrieve it and fallback behavior |
| Sequencing | Operator, admission policy, ordering rules and emergency authority |
| Proof or validation | Applicable mechanism, responsible services and behavior during a backlog |
| Bridging | Deployed contracts, asset representations, verifier and pause or upgrade roles |
| Application services | RPC, archive access, traces, indexers, explorer and wallet dependencies |
| Ownership | Keys, configuration, records and assistance needed to change operator |

Keep an exceptions register beside this sheet. An exception might be a feature requiring manual enablement, a deployment-time-only setting or a migration that is not supported. Assign each exception an owner and a decision deadline. Otherwise a proposal can appear complete while the difficult architectural choices remain unresolved.

Do not compare an Ethereum-settled rollup from one provider with an L3 using a different DA arrangement from another as though only the hosting operator changed. Ask for comparable proposals first; document deliberate differences separately.

## Caldera: connect the deployment choice to the route's trust model

Caldera's Rollup Engine quickstart names Arbitrum Nitro, Optimism Bedrock and ZK Stack. Its testnet flow and mainnet consultation process should not be read as proof that every production combination is available through the same self-service path. Obtain the release and deployment mode for the configuration you intend to operate.

The alternative-DA documentation carries beta and contact requirements, and its broad list is not fully aligned with the narrower current-support wording. Ask for a written stack-by-DA confirmation rather than combining every named option into one matrix.

Metalayer is a separate decision. Its protocol documentation describes an upgradeable Hyperlane deployment operated by Caldera, with distinct message-verification policies and Caldera multisig administration. The Espresso policy is described as reserved for an upcoming integration, not an enabled default. A connected chain is therefore not a complete description of the trust assumptions for every route.

**Buyer exercise:** choose one real cross-chain action, such as receiving an asset and updating an application record. Record the source asset, destination representation, verifier policy, relevant contracts and authorized administrators. Then ask what the interface displays if the message is delayed or one route is paused. Evaluate that complete journey instead of treating interoperability as a single checkbox.

## Conduit: stack-specific details change the operating model

Conduit documents OP Stack, Arbitrum Orbit and Agglayer CDK. The Agglayer CDK description refers to OP Stack architecture with ZK validity proofs and Agglayer connectivity. That is a specific arrangement to evaluate, not permission to assume every product carrying a CDK label has identical architecture.

Conduit DA is described as managed cloud-object storage with publicly retrievable, independently verifiable data, scoped to OP Stack and Agglayer CDK rather than Orbit. Private DA describes encrypted storage and controlled retrieval. Neither description alone establishes confidential execution throughout an application.

Deployment-time constraints matter too. OP Stack gas-token selection is described as fixed after deployment. Orbit custom-gas support is tied to its documented AnyTrust configuration. Agglayer CDK custom-gas configuration needs support involvement before deployment. Confirm the exact current rules for the proposed release before designing wallet onboarding around a token choice.

**Buyer exercise:** ask the provider to annotate a deployment diagram with the selected stack, DA endpoint, gas token, bridge, RPC and archive services. Circle settings that cannot be changed in place. For each one, document the migration consequence and the application work required if the initial choice proves unsuitable. This produces a more useful comparison than a generic customization score.

## AltLayer: separate RaaS from optional restaked services

AltLayer's RaaS page names OP Stack, Orbit and ZK Stack, alongside several modular DA choices. Its detailed onboarding pages are narrower: the Orbit FAQ describes additional DA integrations as forthcoming, while the OP guide has its own supported options and migration limitations. The broad menu does not establish an enabled combination for a particular chain.

AltLayer describes VITAL for verification, MACH for finality and SQUAD for sequencing. Treat those as separate services to confirm, not features automatically attached to every managed rollup. Historical roadmap milestones are not evidence that a module is active in the deployment you are buying.

The persistent-versus-ephemeral distinction also deserves attention. A temporary rollup needs an end-of-life plan: what is settled to its parent, how remaining claims are handled and which records remain accessible after the chain stops operating.

**Buyer exercise:** require a deployment manifest naming every enabled module, contract version and operator dependency. Beside each module, record the failure behavior when it is unavailable. Ask which application decisions may rely on its output and which must still wait for underlying settlement or bridge conditions. This prevents an additional service from being mistaken for a universal security guarantee.

## L2, L3 and proof systems are different questions

An L2 and an L3 have different immediate settlement paths. A chain settling to another L2 depends on that parent's operation as well as the rest of the path. Draw the route from your application through each parent, DA system and bridge. Do not stop at the phrase "Ethereum ecosystem."

Execution compatibility does not identify the proof system. Ask which transactions are executed where, what data is published, what is proven or disputed and which contracts accept the resulting state. Record who can upgrade those contracts. The provider name and an EVM-compatible label cannot answer those questions.

For optimistic configurations, understand the relationship between published data, state claims and the bridge's dispute process. For validity-proof configurations, establish how proving and verification work and what happens when proving falls behind. A proof system does not make RPC, sequencing, DA or bridge administrators irrelevant.

The practical output is a dependency map that a second engineer can follow without the sales presentation. It should identify which failures stop transaction inclusion, which stop settlement progress and which stop withdrawals. Those are different operational incidents and should trigger different customer messages.

## Finality: show customers the stage they have actually reached

A transaction receipt is not a universal "finished" signal. The application should distinguish execution, publication, settlement and withdrawal readiness. The precise state machine depends on the configured framework and bridge; the following is a buyer's model, not a promise that every stack exposes identical labels.

| Stage | Evidence to observe | What it does not establish |
| --- | --- | --- |
| Submitted | Request identifier and submission response | Inclusion or successful execution |
| Included | Receipt and block reference from the chosen node | Publication of the batch to its DA or parent |
| Data published | Relevant batch or DA evidence | Finality of the containing parent block |
| Parent finalized | Finality evidence for that deployment's settlement path | Every bridge claim being immediately executable |
| Bridge claim ready | Applicable proof, validation or challenge conditions satisfied | Completion of the final withdrawal transaction |
| Withdrawn | Destination receipt and reconciled application record | Correct handling of unrelated off-chain obligations |

In standard Ethereum-DA OP Stack terminology, unsafe refers to sequencer inclusion before publication, safe to inclusion of the data on Ethereum and finalized to finality of the containing Ethereum block. The Standard Bridge withdrawal delay is separate from transaction finality. Do not label the entire chain unfinished merely because a withdrawal is waiting on bridge rules.

Agree which state allows an application to release goods, update an investor record or credit an external account. A fast interface can show provisional progress without presenting a reversible observation as irreversible settlement. During an incident, preserve those distinctions rather than replacing every status with "pending."

## Data availability: retrieval is part of the purchase decision

Ask where the full transaction data can be obtained, by whom and for how long. A commitment or certificate is not the same object as the data needed to reconstruct execution. Historical retrieval also needs planning; do not assume an explorer or a live RPC endpoint is a permanent archive.

| DA arrangement | Buyer question | Recovery evidence |
| --- | --- | --- |
| Parent-chain data | Which calldata or blob path is used, and who preserves required history? | Rebuild procedure with retrievable historical inputs |
| AnyTrust committee | Who holds the data, which keyset applies and what assumptions support the certificate? | Actual committee configuration and tested retrieval or fallback |
| External DA network | Which integration and verification path does this stack use? | Deployment-specific availability and recovery evidence |
| Managed object storage | Who operates storage and can another operator retrieve the published inputs? | Independent retrieval and integrity checks |
| Controlled or encrypted storage | Who can decrypt or authorize access, including after termination? | Key custody, access logs and a recovery exercise |

Arbitrum's DA documentation distinguishes full batch data posted to the parent in Rollup mode from DAC-backed storage and a certificate in AnyTrust mode. Its protocol describes fallback to full-data posting when the required committee signatures cannot be obtained. Establish the actual configured behavior rather than treating every committee arrangement as identical.

For every option, rehearse restoring a node from available records. Record the oldest recoverable point, required credentials and dependencies. A successful fresh deployment does not answer whether an independent team can reconstruct last month's application state.

## Privacy and permissioning: name the boundary

"Private" is incomplete unless it identifies the protected data and the party from whom it is protected. A gated RPC can coexist with visible transaction data elsewhere. An encrypted storage service can coexist with a sequencer that sees transaction contents. Application transfer restrictions can coexist with a network accepting unrelated transactions.

Conduit's permissioning guide distinguishes RPC API-key access from a direct contract-creation allowlist. It explicitly limits the latter: factory CREATE/CREATE2, L1-to-L2 forced inclusion and traffic outside the public sequencer RPC require separate consideration. The guide does not present that filter as a security or compliance control.

| Requirement | Check separately |
| --- | --- |
| Restricted application access | Application authorization and revocation behavior |
| Restricted RPC access | Every endpoint, operator and credential lifecycle |
| Controlled transaction admission | Alternate submission and forced-inclusion paths |
| Restricted deployment of contracts | Direct creation, factories and privileged paths |
| Confidential records | Execution, storage, logs, explorer and support access |

For a real-asset application, keep personal identity documents and unnecessary investor details out of public transaction payloads. Have the relevant technical and compliance owners agree the data model. A provider's access feature is not a conclusion about an offering's legal suitability.

## Interoperability: compare the route, asset and authority

A bridge, a messaging protocol, an aggregator and an intent route solve related but different problems. A route can also depend on liquidity or a separate asset issuer. "Native" does not eliminate the need to inspect contracts and administrators.

| Route component | Evidence to collect |
| --- | --- |
| Asset identity | Source contract, destination contract and redemption relationship |
| Verification | What proves or attests the source event and which finality policy applies |
| Delivery | Relayer or executor responsibility and retry behavior |
| Administration | Upgrade, pause, verifier-change and route-change powers |
| Liquidity | Whether completion depends on available counterparties or inventory |
| Recovery | How users establish a claim if the interface or route operator disappears |

Use a single worked journey across each proposal. For example, a customer deposits an asset, an application records an entitlement and the customer later exits. Record what each step trusts. If the route changes between steps, the application must retain enough information to explain the original claim.

Test the difference between a broken interface and a halted protocol. A bridge web page can be unavailable while contracts remain usable; a polished interface can also remain available while a verification or settlement dependency is stalled. The support team needs a way to distinguish those conditions.

## Restaking controls: establish what the additional service secures

For an optional restaked service, create a separate control sheet. Name the service's task, the output consumed by your application, the operator set and the threshold or quorum that matters. Identify who can change that configuration and how your team learns about the change.

Then establish the consequence of bad behavior. Which event can be detected, which evidence proves it and which conditions lead to penalties? Do not assume every kind of outage or incorrect output is covered. Economic incentives are not a substitute for a documented failure model.

Most importantly, specify the fallback. If a fast confirmation service is unavailable, does the application wait for a slower underlying condition, stop the affected action or enter a supervised recovery process? Write the user-facing status for that case before launch. Optional services should improve a defined workflow, not leave the team unsure which guarantees remain when they disappear.

## Run a sustained workload, not a launch-day demonstration

Build the test around your application: simple transfers, contract calls, event-heavy transactions, reads, subscriptions and historical queries. Include realistic state growth and payload sizes. Document versions, topology, DA mode and limits so that another engineer can reproduce the exercise.

Separate warm-up, steady activity, bursts, interruption and recovery. Measure latency distributions rather than only an average. Track accepted requests, included transactions, reverts, retries, settled batches, proof backlog where applicable and the time for dependent indexers to catch up. Record archive, trace and WebSocket behavior if your product depends on them.

An illustrative reconciliation makes the denominator problem clear. Suppose a synthetic test sends 1,000 requests, 950 are accepted, 900 appear in blocks and 850 reach the agreed settlement state before the observation window closes. Those are different outcomes, not one throughput figure. This is a hypothetical example, not a measured result for any provider. Explain the remaining requests individually before declaring the run successful.

Choose acceptance thresholds with the application owner before testing. A result that misses its required settlement or recovery window should not become acceptable because a different metric looks impressive. Preserve the test inputs and incident timeline so a later software upgrade can be compared fairly.

## Twelve acceptance tests before mainnet

Run these in a controlled environment with agreed permissions. They are proposed exercises, not claims that any provider passed or failed them. For every test, name the observer, expected state transition, allowed recovery window and evidence retained.

| Test | Exercise | Passing evidence |
| --- | --- | --- |
| 1. Sequencer interruption | Stop or isolate the test sequencer through an approved procedure | Accurate user status, documented inclusion path and reconciled recovery |
| 2. Batcher delay | Interrupt batch publication without confusing it with RPC failure | Growing backlog detected and later publication matched to affected transactions |
| 3. DA unavailability | Make the configured DA path unavailable | Documented halt or fallback, without claiming unpublished data is settled |
| 4. Proof or validation lag | Delay the relevant service where applicable | Settlement readiness remains distinct from execution and alerts identify the dependency |
| 5. RPC failover | Switch the application to an independently configured endpoint | Consistent chain identity, receipts and supported query behavior |
| 6. Duplicate submission | Retry the same signed transaction and application request | No duplicated business action and a clear final reconciliation |
| 7. Bridge interface outage | Remove the test interface while observing the protocol | A documented alternative for checking or completing eligible claims |
| 8. Upgrade authority | Execute an approved change using the real approval model | Role evidence, notice, monitoring and a tested software recovery procedure |
| 9. Admission boundaries | Exercise permitted alternate paths and revoked credentials | The actual policy boundary matches the application design |
| 10. Independent reconstruction | Restore a node or necessary history outside the managed console | Reproducible inputs and agreed chain-state checks |
| 11. Indexer recovery | Restart downstream indexing after an interruption | No missing or duplicated application events after reconciliation |
| 12. Operator handover | Transfer a test deployment to the designated replacement process | Keys, records, endpoints and operating responsibilities work together |

Do not interpret a software recovery procedure as the ability to reverse finalized transactions. Configuration restoration, application compensation and changes to settled ledger history are different actions. The runbook must say which is actually possible.

## Put service boundaries into the operating agreement

One availability figure cannot describe every dependency. Separate RPC access, transaction inclusion, batch publication, proving or validation, bridge readiness and the application itself. An endpoint returning responses does not establish that new transactions are reaching settlement.

For each service, agree the alert condition, incident owner, escalation path and evidence the customer receives. Define recovery-time and recovery-point objectives for the relevant component. State how planned upgrades are communicated and how third-party incidents are handled. Do not assume support covers a subcontractor merely because its logo appears in a platform marketplace.

Preserve an incident timeline with submitted transaction identifiers, block references, publication observations, alerts and communications. That record lets engineering and customer support explain what happened without inventing a single chain-wide status. It also makes repeated incidents comparable rather than leaving every review dependent on a chat transcript.

## Exit runbook: changing operator is not shutting down the chain

An export is useful only if someone can operate from it. Before launch, inventory contract addresses, framework releases, chain configuration, genesis information, required snapshots, historical inputs, DA credentials and access policies. Record ownership of domains, certificates, monitoring and application service accounts.

Next map every privileged role. Some keys may belong to your organization, others to the provider or a separate bridge administrator. Distinguish transferable roles from dependencies that require a new arrangement. A provider cannot hand over authority it does not control.

Rehearse the handover on a test deployment. Have the replacement team restore the necessary services, verify chain identity and state, reconcile application events and complete an eligible withdrawal. Keep the original service available until the agreed checks pass. Define who can approve the transition and how users will be told about endpoint or support changes.

Shutdown needs a different plan. For an ephemeral chain or a discontinued application, identify remaining user claims, settlement actions, unclaimed assets, accessible withdrawal tools and the records that must outlive the interface. Set responsibilities for unresolved claims rather than assuming an end date makes them disappear.

## A practical decision for each type of buyer

A consumer application should prioritize the complete customer journey: wallet behavior, transaction admission, accurate status and recovery from duplicated or interrupted requests. Test bursts alongside the slower work of settlement and indexing. Smooth onboarding does not compensate for an unexplained exit.

A DeFi or cross-chain application should focus on asset identity, route verification, admin authority and behavior when liquidity or message delivery is interrupted. Make the application's provisional-versus-final state explicit. Avoid designing an irreversible action around an observation that the configured route treats as provisional.

A tokenized-asset team should connect infrastructure to the actual issuance and servicing workflow. Document which records establish investor entitlements, where restrictions are enforced and how off-chain administration reconciles with chain events. A dedicated chain cannot replace those arrangements.

For every buyer, the final shortlist should answer the same question: can another competent team understand, monitor and recover this exact deployment? Choose the provider whose proposal makes that answer concrete. [Share your infrastructure requirements](/submit-requirement?source=rollup-comparison&article=caldera-vs-conduit-vs-altlayer-rollup-as-a-service) or explore the [Web3 vendor categories](/web3vendorecosystem) to build a shortlist around those requirements.
