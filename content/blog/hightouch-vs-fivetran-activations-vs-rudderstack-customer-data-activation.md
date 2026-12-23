---
title: "Hightouch vs Fivetran Activations vs RudderStack: Customer Data Activation"
description: "Compare Hightouch, Fivetran Activations (formerly Census) and RudderStack for reverse ETL, audience activation, sync deletion, identity, observability, migration and pricing."
date: "2026-12-23"
reviewedDate: "2026-12-23"
reviewedLabel: "December 23 2026"
category: "Vendor Comparisons"
comparisonItems: "Hightouch|Fivetran Activations|RudderStack"
slug: "hightouch-vs-fivetran-activations-vs-rudderstack-customer-data-activation"
answer: "Start with Hightouch when warehouse data must power self-service marketing audiences, journeys and CRM enrichment. Put Fivetran Activations first when you already rely on Fivetran for data ingestion or are migrating Census workflows. Evaluate RudderStack first when event collection, identity modeling and warehouse-to-destination activation belong in one customer data architecture. Validate the exact destination's deletion semantics, identifiers, failure recovery and commercial meter before choosing."
ctaTitle: "Find customer data activation infrastructure"
ctaText: "Share your warehouse, destination objects, identity model, consent requirements, sync volumes and latency targets. Compare providers against the operations your teams need to run safely."
ctaLabel: "Share your data activation requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&article=hightouch-vs-fivetran-activations-vs-rudderstack-customer-data-activation"
ctaSecondaryLabel: "Explore compliance infrastructure"
ctaSecondaryUrl: "/vendors/compliance-infrastructure-providers"
faq1q: "Is Fivetran Activations the same product as Census?"
faq1a: "It is the successor to Census reverse ETL inside Fivetran. The unified interface launched October 15 2026; legacy workspaces and Activations API V1 are scheduled for retirement January 15 2027. Check permissions, API integrations, networking and billing as part of the transition."
faq2q: "Does upsert delete contacts that disappear from a warehouse model?"
faq2a: "Do not assume it does. Hightouch configures removal behavior separately, Fivetran offers Mirror or explicit Delete where supported, and RudderStack distinguishes Upsert from Mirror. Check the exact destination object and connector."
faq3q: "Can I use an email address as the sync key?"
faq3a: "Sometimes, if the connector accepts it and it is unique in the relevant scope. An immutable internal or external ID is usually preferable for CRM objects because emails can change or be shared. Use the destination's required identifiers for audience matching."
faq4q: "How is Fivetran Activations usage measured?"
faq4a: "Fivetran documents Monthly Active Rows based on the sync or matching key, with usage tracked per activation. Inserts, changes and deletes count, while repeated updates to the same counted row do not add another MAR within the month. Confirm how multiple syncs are aggregated."
faq5q: "Does RudderStack Full sync mode send unchanged records?"
faq5a: "Yes. Full sync sends every source row each run, unlike incremental Upsert and Mirror modes. RudderStack's pricing documents count records sent through Core reverse ETL as events, so estimate the extra usage before enabling it."
faq6q: "Does a successful sync prove the advertising audience is ready?"
faq6a: "No. It establishes the delivery result known to the connector. The advertising platform may still need to process or match identifiers, and the campaign may use a different audience. Verify destination membership and actual campaign configuration."
faq7q: "Can customer data activation replace a privacy request system?"
faq7a: "No. It can implement specific downstream changes, but a privacy request workflow must determine scope, verify identity, account for other copies and retention obligations, and record the outcome across systems."
image: "/assets/blog-thumbnails/hightouch-vs-fivetran-activations-vs-rudderstack-customer-data-activation-creative-20261223.webp"
imageAlt: "FluidRWA: Hightouch vs Fivetran Activations vs RudderStack. Customer records flowing from a central data warehouse to distinct business systems."
socialImage: "/assets/social/hightouch-vs-fivetran-activations-vs-rudderstack-customer-data-activation-creative-20261223.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
---

**Choose Hightouch first for a warehouse-centered marketing and audience activation program. Start with Fivetran Activations if you already manage ingestion through Fivetran or need to maintain and modernize Census workflows. Put RudderStack first if collecting customer events, building dependable identities and sending warehouse-derived customer data to business applications are parts of the same project.** All three can move modeled customer records out of a warehouse. The decisive difference is which surrounding workflows you need, what the connector does when records disappear, and how much work your team must do to keep destinations correct.

Imagine a subscription business that has already brought billing, product usage and CRM data into Snowflake. Its analysts know which customers are approaching renewal, which have stopped using a critical feature and which have opted out of marketing. Sales representatives cannot act on a warehouse table alone. They need current attributes inside their CRM; the marketing team needs eligible audiences in its messaging platform; customer support needs the right account status. This movement of modeled data into operational systems is often called reverse ETL (extract, transform, load), or customer data activation.

The comparison below draws on the providers' product documentation and commercial descriptions available for the December 23 2026 review. It distinguishes documented capabilities from proposed procurement tests. There are no comparative throughput benchmarks or independently measured vendor rankings here. An integration appearing in a catalog is not evidence that it supports your required destination operation.

## Which customer data activation platform should you shortlist?

| Buyer situation | First evaluation | What to demonstrate before signing |
| --- | --- | --- |
| Marketing team wants to construct audiences from governed warehouse data without requesting SQL for each campaign | Hightouch | Let a marketer select approved attributes, modify a segment, exclude ineligible customers and activate it without receiving unrestricted warehouse access. |
| Data team already owns Fivetran connectors and a transformation pipeline | Fivetran Activations | Trigger a downstream sync after an upstream model completes, identify rejected records and reconcile the resulting activation usage. |
| Existing Census customer with automated sync triggers or embedded workflows | Fivetran Activations | Test API V2, new source-level permissions, webhooks, networking and contract transition before retiring legacy integrations. |
| Engineering team is replacing event instrumentation and warehouse-to-CRM syncs together | RudderStack | Deliver a validated product event to the warehouse, connect it to a known customer and activate a calculated trait. |
| Customer operations team needs to update existing CRM contacts without creating duplicates | All three, using the exact connector | Demonstrate matching against existing contacts, behavior on missing matches, duplicate keys and changes in email. |
| Privacy team needs reliable audience removal on withdrawal of marketing permission | All three, with a connector-specific removal test | Show the customer leaving the source audience, removal accepted by the destination, and suppression taking effect in the actual campaign. |
| One daily update to a small CRM table | Existing integration or basic reverse ETL tier first | Compare maintenance effort, failure recovery and actual monthly meter instead of purchasing an entire CDP. |

Do not make the choice based on how many destinations each platform advertises. A procurement team should inventory its destination objects and operations, not just its application names. Sending contact attributes to a CRM, publishing a CRM platform event and enrolling a contact in a campaign can involve different endpoints, permissions and retry consequences within the same application.

## What the platforms actually do

| Capability | Hightouch | Fivetran Activations | RudderStack |
| --- | --- | --- | --- |
| Warehouse-to-application delivery | Reverse ETL models and syncs | Activation sources, datasets and activation syncs | Reverse ETL sources and connections |
| Business-friendly audience workflows | Customer Studio, including audience building and journeys | Audience Hub with visual segmentation | Lookout alongside Core Reverse ETL; verify the product bundle |
| Event collection and customer modeling | Hightouch Events and Identity Resolution are available product areas | Activation works with prepared source data; Fivetran ingestion and transformations are related but distinct workloads | Event Stream and Profiles provide collection and warehouse-native customer modeling |
| Incremental state | Basic engine or warehouse-based Lightning Sync Engine | Basic or Advanced Sync Engine | Warehouse snapshots for supported reverse ETL sources |
| Typical record operations | Insert, Update, Upsert; connector-specific additional modes and removal behavior | Update or Create, Update Only, Create Only, Mirror, Append Only and Delete, depending on destination | Upsert, Mirror or Full sync, subject to supported source and destination |
| Row-level diagnosis | Live Debugger and optional warehouse logs | Sync Tracking and optional Warehouse Writeback | Warehouse logs, snapshots and retry settings |
| Commercial evaluation | Product package and usage, including active syncs where applicable | Monthly Active Rows per activation | Core events including reverse ETL records sent; scope Lookout separately |

The term composable customer data platform (CDP) generally describes an architecture in which existing warehouse data and additional customer-facing services work together. It does not mean every capability comes in a single license, or that all customer information stays exclusively in the warehouse. Destination writes create additional copies by design. Sync state, diagnostic logs, caches and credentials also need to appear in the security review.

## Hightouch: activation and self-service marketing controls

Hightouch is a strong starting point for organizations that have invested in a warehouse and want marketing or revenue operations to use that investment directly. A data engineer can define a source model, select a destination, establish record matching and specify which attributes go to that destination. Customer Studio adds a business-facing layer over modeled data. Its documentation covers audience building, activation, journeys, governance rules and related operations. The wider product catalog also includes event collection, identity resolution and real-time personalization. Establish which of these functions is necessary in the first deployment.

Take an example where a financial software provider sells to institutional accounts. The marketing team wants a segment of customers using a particular product but not a newly released feature. The data team can maintain an approved account-to-user relationship and a derived feature adoption attribute. A marketer should be able to work with those modeled fields without seeing raw transaction data or editing critical SQL. Ask Hightouch to demonstrate a segment that uses the account relationship, show how a prohibited attribute is restricted, and verify whether an audience can be published without an additional approval in the proposed plan.

### Sync modes are separate from deletion

The Hightouch Sync Types and Modes guide distinguishes the operation applied to new or changed rows from the action taken when a row is absent. In Insert mode, a newly observed model key can generate an insertion. Update targets existing records, while Upsert can both create and update them. Depending on the connector there are also segment membership operations, archive actions and full replacement or file export modes. Event syncs use insert semantics, so each distinct event needs its own identity rather than a repeated customer identifier.

The Salesforce connector is a useful concrete example. Its documented Upsert removal options include leaving an object alone, clearing mapped attributes, or deleting it. Update mode offers the first two choices, while Insert does not expose these removal options. A CRM enrichment workflow should usually preserve the contact when it disappears from a calculated enrichment model. A campaign membership workflow may instead require removal. Hightouch also documents an Archive operation for Salesforce objects targeted for deletion; restrict the source of that operation to an independently approved deletion list.

Hightouch's Change Data Capture guide describes differences computed between successive model results. On the basic engine, computation runs in Hightouch infrastructure; on supported warehouses the Lightning Sync Engine computes differences in the warehouse. A model primary key identifies rows between runs and need not be the same field used to match records in the destination. Changing how a key is calculated can cause both apparent arrivals and removals, even though the actual customer population has not changed.

For example, a team switches from an internal customer ID to a concatenation of region and customer ID. Before touching production, compare the two key sets and establish a migration plan. A reset of change tracking and a full reprocessing operation do not have interchangeable meanings. Hightouch's CDC documentation explains that resetting the baseline results in a run that records state without sending changes, whereas a full resync processes current records again. Use the appropriate action only after assessing what will happen to existing destination membership and external IDs.

**Hightouch sources:** Sync Types and Modes; Record Matching; Change Data Capture (CDC); Salesforce destination documentation, particularly Objects and Delete Behavior; Customer Studio Overview; Pricing; and Introducing the Live Debugger. Verify the applicable connector and subscription when assessing the above capabilities.

## Fivetran Activations: continuing Census in the data integration platform

Fivetran Activations is the current home of the reverse ETL product previously known as Census. It is not a separate fourth provider to include in the same initial shortlist. Fivetran's 2026 Pricing Updates documentation describes Activations as part of its commercial offering beginning February 1 2026. Its Census Migration FAQ describes a larger unified product experience introduced on October 15 2026.

For an organization already using Fivetran to ingest SaaS application data into a warehouse, evaluate Activations as an additional operation on the same platform. Ingestion and activation have different directions and failure modes. A connector bringing Salesforce objects into a warehouse and an activation sending calculated attributes back to Salesforce should not have overlapping ownership of the original business fields. A Fivetran account does not eliminate the need to design this boundary.

For instance, a sales operations team ingests CRM contacts, support cases and billing data, then creates a transformation with `renewal_risk` and `open_case_count`. The activation should write only the data team's owned destination attributes. It should not overwrite the contact's manually maintained name, opportunity stage or sales representative notes. A downstream trigger should wait for the relevant model to finish, rather than sampling it at an arbitrary time while it is being rebuilt.

### Activation behavior and source engines

Fivetran's Activation Syncs guide describes incremental syncs with several behaviors. Update or Create performs an upsert, Update Only avoids creating new destination objects, and Create Only avoids updating existing objects. Append Only is intended for log-like delivery. Mirror propagates additions and changes and removes previously delivered rows that are no longer in the source, subject to destination behavior. Some connectors use another removal action rather than object deletion. Explicit Delete consumes a list of identifiers selected for deletion and is therefore particularly sensitive to source query correctness.

The distinction between a mirror of previously delivered state and a full authoritative destination reconciliation is important. Fivetran documents that Mirror bases the changes on what it has already sent, with an initial upsert. It does not promise to discover every unrelated contact already sitting in the destination and delete it. When replacing another provider, reconcile the destination against your intended membership separately before relying on incremental removal.

The Basic Sync Engine maintains tracking outside the warehouse; the Advanced Sync Engine uses a dedicated warehouse schema and requires the corresponding write permission. Choose between them with information security and warehouse administrators. Creating a restricted scratch schema is different from allowing the service to alter production analytical models. Restrict source reads to approved views and grant writes only where the chosen engine needs them.

### Census migration checklist for December 2026

The October 2026 release changes the organizing concept from workspaces and individually listed syncs to activations grouped by source and destination. The migration FAQ schedules legacy workspaces and Activations API V1 for retirement on January 15 2027. That is an immediate planning issue for teams doing procurement in December, not a historical acquisition footnote. Existing Census contracts can have their own remaining term before migration to usage-based Fivetran pricing.

Before the deadline, inventory every script, scheduler, embedded onboarding flow and monitoring integration that touches Census. Test V2 with the recommended Activations personal access tokens and the new source-associated group IDs. Permission automation needs the appropriate Fivetran access management APIs and credentials. Recreate webhook subscriptions and verify the changed payload against the receiving handler; the migration FAQ warns existing handlers may fail after the automatic conversion. Test upgrades for integrations such as Airflow and Prefect if you use them.

Run a permissions test using an actual day-to-day operator account and a separate administrator account. Check visibility of each activation source, who can change the destination, and who can launch a manual run. Confirm region, networking and private connection requirements for each source and the plan needed to support them. Inventory legacy features and discuss replacements with support. A migration should be judged on continued successful delivery, functioning controls and accurate usage reporting, rather than whether the team can find its old syncs in the new navigation.

**Fivetran sources:** Activation Syncs; Activation Sources; Census Migration FAQ; Usage-Based Pricing; Usage-Based Pricing Updates 2026; and Activations Glossary. October and January dates are from the migration documentation; verify deadlines and contract-specific requirements with your account representative.

## RudderStack: event collection, profile modeling and reverse ETL

RudderStack is a natural candidate when the business needs more than downstream file or CRM synchronization. Its Event Stream product addresses customer activity originating in sites, apps and servers. Profiles uses declarative configuration to construct identity graphs and modeled customer attributes in a warehouse. Reverse ETL consumes warehouse data and sends it to operational tools. Its current Reverse ETL Sources documentation also points to Lookout for marketer-led audience workflows. Ask for the commercial and operational boundary between Core, Profiles and Lookout rather than assuming they are one included entitlement.

Consider a software provider that records feature usage under an anonymous browser ID before authentication and a customer ID afterward. Having a single record in the CRM does not tell the company which observed activities belong to that person. RudderStack Profiles describes joining identifiers into an identity graph and deriving customer features using warehouse SQL generated from configuration. The data team should review the identity rules, particularly the conditions under which two identifiers can be connected or separated. A shared device or corporate mailbox must not silently join two unrelated people.

RudderStack's Tracking Plans and Data Governance documentation describes controls for event schema violations, consent-aware routing and a User Suppression API in specified plans. These are valuable for the collection architecture. They are not substitutes for the separate reverse ETL eligibility rules for a warehouse model. A restriction that is correctly applied to an SDK event may not remove an existing person from an audience generated by warehouse SQL. Test these data paths independently.

### Upsert, Mirror and Full sync

RudderStack documents three Reverse ETL modes. Upsert processes additions and changes; Mirror also accounts for removal. Full sync sends the entire selected result on each execution, including unchanged rows. The mode guide lists supported sources and the narrower destination support for Mirror; it also excludes `track` events from Mirror. Check whether the target is the ordinary customer profile integration or its separate audience integration. The same brand appearing in both lists does not mean both operations behave identically.

The documentation describes a complete first delivery even with incremental modes. When mappings are added or changed, it can also perform a complete delivery in Upsert and Mirror; simply removing a mapping does not trigger that behavior. That means what appears to be a small configuration change deserves a production change window. Review whether an external marketing platform fires workflows when attributes are sent again, even if their logical values have not changed.

If you want to send ten thousand currently eligible customers every day, Full sync can be necessary when the destination expects a complete batch. Incremental mode is preferable if the destination accepts additions and changes reliably and you do not need to resend the population. Compare delivery semantics first, then compare cost. The platform's event-based commercial model makes repeated complete deliveries relevant to the budget.

**RudderStack sources:** Reverse ETL Sources; Reverse ETL Sync Modes; Profiles Overview; How Profiles Works; Data Governance; Tracking Plans; and RudderStack Core Pricing. Connector-specific limits and Lookout packaging should be confirmed before procurement.

## The most important design choice: what does a missing row mean?

For customer activation, disappearing from a database query is ambiguous. It might mean a marketing opt-out, a closed account, an upstream outage or a temporary loss of a join. Define the downstream action by business purpose before selecting a mode.

| Change in the source | Intended result | Dangerous configuration |
| --- | --- | --- |
| Active customer changes subscription type | Replace the current subscription trait | Insert-only pipeline creates duplicates or leaves stale traits. |
| User withdraws optional advertising permission | Remove from relevant audience and enforce suppression | Upsert-only audience delivery leaves old members targeting eligible. |
| Account drops out of a renewal-risk report | Clear or update the risk indicator as intended | Mirror of CRM contacts deletes operational records. |
| Data warehouse view unexpectedly becomes empty | Stop the run pending validation | Unprotected membership removal empties a live audience. |
| Verified deletion request is approved for a specific object | Delete or apply approved retention-specific handling | Broad delete runs against every record with a similar attribute. |
| New event arrives with an already-seen customer ID | Deliver this distinct event once if required | Customer ID used as the event key suppresses legitimate new events. |

Consider two separately owned warehouse views: `crm_customer_traits` and `marketing_eligible_customers`. The first holds existing CRM IDs and a small set of calculated fields. A record leaving it does not authorize deletion of the CRM object. The second includes an approved identifier only while the customer is permitted to participate in a campaign. Its membership change must be reflected by the destination's supported removal operation. A third, restricted deletion queue can hold approved request IDs and target object identifiers. Never treat the marketing audience itself as a deletion queue.

Before publishing any destructive sync, establish a source freshness check, a minimum acceptable row count or deviation threshold, a duplicate-key check and a maximum change volume appropriate to the use case. Implement these gates in orchestration or model validation if the activation platform lacks the necessary guard. If a valid planned population change exceeds the threshold, a named operator should review the change and approve it. Preserve enough evidence to explain the action without unnecessarily duplicating customer data.

Take special care with audience removal when an email changes. If the previous audience was keyed by the old address, updating the warehouse to contain the new address may add the new identity without removing the old one. Keep an authorized mapping of identifiers needed to retract previous membership, or use a stable destination-supported external identifier. Demonstrate the behavior with synthetic customers before processing real data.

## Identifiers, consent and warehouse security

Three distinct identifiers often appear in a single activation. The source primary key lets the tool distinguish records between runs. The destination matching key identifies the object to modify. The customer identity graph provides the business relationship between people, accounts, devices and other identifiers. They can be related without being identical. For a B2B company, a sales account may include several people with separate communication preferences. A person-level suppression should not indiscriminately remove all account-level records.

Use an immutable company-generated identifier for a customer record when the destination supports an external ID of that type. Make the model grain explicit: one row per person or one per account, rather than a mixture. Add automated uniqueness and non-null checks before each run. Hightouch's Record Matching guide identifies destination requirements and source uniqueness as separate considerations. Fivetran's Activation Syncs guide documents invalid identifier checks and matching logic. RudderStack's snapshot documentation likewise describes exclusion of rows with invalid primary keys.

Prefer a destination-specific model to a universal customer table containing everything. For a CRM contact update, it may only need the record ID, a lifecycle status and an approved service tier. For an advertising audience, it needs the approved identifiers required by that network, not the customer's risk assessment, payment details or entire customer profile. Hashing an identifier for ad matching does not itself authorize the disclosure or make the information anonymous. Confirm allowed purposes and destination policies with your privacy and security teams.

Where permission information comes from a preference system, the authoritative model should distinguish positive consent or eligibility, explicit withdrawal, lack of evidence and mandatory service communication. A missing permission value should not silently be converted to marketing permission. Review the [privacy and consent management comparison](/blog/onetrust-vs-trustarc-vs-osano-privacy-consent) if your upstream choice records and rights request workflows are not yet dependable.

For regulated financial products, build a destination allowlist for fields and define which team owns each destination. An investor's regulator-required records and an optional marketing audience are separate processing activities. Do not sync identity documents, bank account data, portfolio holdings or due diligence results into an advertising system just because the warehouse makes them easy to query. Work with the relevant privacy and compliance specialists to decide the treatment of any request for removal or erasure. For an overview of the surrounding considerations, see [customer data security in tokenization](/blog/how-secure-is-your-customer-data-in-tokenization).

When comparing warehouse permissions, have the security engineer draw the actual data flow. Include service credentials, state tables, temporary object storage, destination APIs, alert payloads and diagnostic exports. Hightouch documents warehouse-based CDC with Lightning and options for storage outside the warehouse. Fivetran documents the state storage distinction between its sync engines and the use of transient workers. RudderStack's Observability Settings describes its warehouse schema, snapshot tables and configurable retention. Even when change tracking remains inside your infrastructure, destination API requests still carry the mapped information. Ask about region controls, credential rotation and the scope of access to logs for the specific deployment and subscription.

## Observability: which tool helps when a customer record is wrong?

| Investigation | Hightouch | Fivetran Activations | RudderStack |
| --- | --- | --- | --- |
| Why did this row fail? | Live Debugger examines requests and responses for supported syncs. | Sync History and Sync Tracking distinguish invalid source rows from destination rejections. | Sync logs expose primary key, operation, status and the recorded error. |
| Can we query historical activity in the warehouse? | Warehouse sync logs, subject to configuration and plan. | Warehouse Writeback is documented for Enterprise with Advanced Sync Engine on supported sources. | Configure retained logs and snapshots in the warehouse. |
| What happens after a temporary failure? | CDC retry documentation describes reattempts in subsequent runs. | Retry Handling describes in-run retries and reattempts on later executions. | Configurable retry of failed records, including updated values if a record changes. |
| Is a green run sufficient evidence? | No; check destination state and any partial failure. | No; check invalid and rejected counts and destination state. | No; check failed operations and the destination itself. |

Hightouch's mode documentation notes that Archive and All modes lack the ordinary CDC live debugger request history. Verify which operations produce accessible evidence. Fivetran's Sync Tracking guide describes a 14-day window for viewing row details in the product and the ability to store tracking files in your own bucket. Its Warehouse Writeback guide warns that inactive or deleted syncs are not subject to the same automatic log cleanup. RudderStack's Sync Observability Settings describes retention options for logs and snapshots, including additional warehouse consumption.

Suppose a CRM accepts 9,998 of 10,000 records but rejects two because their external IDs collide. A useful alert tells the data team which records failed and why, without sending complete personal profiles to an unapproved chat channel. The on-call operator should investigate the identity source and correct the upstream model instead of changing the sync key to a less reliable field just to obtain a successful status. Retrying records indefinitely cannot repair an invalid business identity.

Set thresholds based on business impact. A 0.02% rejection rate might be acceptable temporarily for an experimental enrichment attribute, but a single failed suppression can be critical. Fivetran's Sync Alerts documents a configurable failed-record threshold; review the default rather than assuming every failed record generates a notification. Configure analogous thresholds for each provider using the actual plan and connector.

Track end-to-end freshness with two independent timestamps: when the underlying model became complete, and when the destination accepted or applied the relevant update. Add a third observation for advertising platforms where audience processing or matching happens after upload. Distinguish failures in upstream data, extraction, change calculation, API requests and the destination's later processing. A five-minute scheduler is not a five-minute delivery guarantee if transformation completion, rate limiting or audience processing takes longer.

**Observability sources:** Hightouch, Change Data Capture and Introducing the Live Debugger; Fivetran, Sync Tracking, Warehouse Writeback, Retry Handling and Sync Alerts; RudderStack, Sync Observability Settings. These documents describe diagnostic features and service behavior, rather than independent availability guarantees.

## Pricing: compare the actual unit of consumption

The three commercial models can behave very differently for the same customer population. Avoid estimating by the total number of warehouse contacts alone or using old Census pricing tables.

| Provider | What its public materials establish | What to request in writing |
| --- | --- | --- |
| Hightouch | Basic Reverse ETL free tier includes up to two active syncs. Its pricing explainer describes product licenses and usage meters including Monthly Active Syncs (MAS), Events and AI Actions. | Which meters apply to the proposed modules, what counts as a distinct active sync or journey, committed limits and overage treatment. |
| Fivetran Activations | Usage is measured in Monthly Active Rows (MAR) with a separate consumption curve for each activation. The public pricing documentation states an account-wide 3,500 activation MAR limit on the Free plan and a 14-day trial for a new activation. | How keys across syncs in each activation are counted, how multiple activations aggregate commercially, renewal terms, plan capabilities and any legacy Census transition. |
| RudderStack | Core pricing counts records actually sent by Reverse ETL as events. Its public Core Free plan includes 250,000 events per month; the Growth selector displays $265 per month at one million events, with $225 per month advertised on annual billing. | Shared Core event budget, retry and reprocessing treatment, overage, connection limits, additional products such as Lookout, and exact term and tier. |

These are documented public plan details, not guaranteed prices for a particular customer. Paid security, service commitments, destination features and modules may be decisive in determining the actual quote. Fivetran and Hightouch paid amounts are not estimated here. RudderStack's published prices are a specific displayed Core configuration rather than an enterprise quotation.

To see the effect of these meters, assume one sync populates a CRM from a model of 100,000 customers. During a calendar month, 20,000 distinct customer keys change, and each day 2,000 records are delivered because some people change repeatedly. Over 30 days this means 60,000 delivered rows. If the initial baseline was already established before the month, a hypothetical comparison is one recurring active sync under a sync-count meter, approximately 20,000 distinct active rows under a row-key meter, or 60,000 delivery events under a sent-record meter. This example abstracts away retries, deletions, additional workloads and contract-specific accounting. It is not a bill forecast.

If you rebuild that entire model daily and use a mode that sends all 100,000 rows per execution, the same 30 days can generate three million outbound row deliveries. A monthly distinct-key meter is affected differently from a per-delivery meter. A sync-count meter can react instead when the business introduces additional distinct workflows. An initial load in a newly activated month also changes the baseline. Measure all these scenarios rather than pricing steady-state incremental activity alone.

Ask each supplier to price an identical three-month workload sample. Include the initial backfill, steady-state updates, opt-outs, new audience experiments, failed-row replays and one deliberate full resync. Add warehouse query and storage costs, destination API capacity, the cost of engineering ownership, and any event ingestion or audience building product that sits beside reverse ETL. The most economical package might differ for a few large persistent CRM syncs and hundreds of small short-lived campaign audiences.

**Pricing sources:** Hightouch Pricing and Is Hightouch Expensive? What Drives Cost, and How Do Teams Control It?; Fivetran Usage-Based Pricing and Census Migration FAQ; RudderStack Core Pricing and Manage RudderStack Plan and Billing. Commercial claims are restricted to the published descriptions and should be rechecked at contracting time.

## Practical pilot: prove customer activation on a controlled population

Use a small non-production dataset and dedicated destination objects. The following are suggested evaluation tests, not measured vendor results. For a digital investment platform, choose CRM enrichment and an optional educational newsletter audience. Keep sensitive portfolio and onboarding documentation outside the pilot entirely. Use synthetic test profiles and verify that the target CRM cannot trigger real communications.

| Test | Test data or action | Evidence required |
| --- | --- | --- |
| Initial activation | Create 50 synthetic people with unique internal IDs. | Expected records matched or created; no unwanted duplicate records. |
| Incremental update | Change five approved attributes. | Only intended business fields change; run evidence identifies the updated rows. |
| Mutable identifier | Change one email address. | Existing CRM identity remains intact; old audience membership is handled. |
| Bad primary key | Introduce a null and a duplicate key. | Invalid rows are isolated or rejected; operators see the error. |
| Missing destination match | Include a contact absent from the CRM. | Update-only or equivalent protected path does not accidentally create a record. |
| Audience withdrawal | Revoke eligibility for one previously delivered person. | Actual target membership is removed and the campaign respects suppression. |
| Source outage | Return an unexpectedly empty eligibility model in the test environment. | Validation stops destructive delivery, or approval is required. |
| Partial destination failure | Introduce a deliberately invalid mapped field. | Other results are understood; failed records can be identified, repaired and retried. |
| Mapping change | Add then remove a non-sensitive trait. | Team can predict reprocessing behavior and whether historic destination values remain. |
| Recovery | Interrupt a test sync and run it again according to the documented recovery procedure. | No unintended duplicate actions or persistent discrepancy. |

Give each provider the same dataset and requirements rather than allowing three unrelated demos. Ask a business user to build or adjust an audience and an analyst to investigate a failed record independently. Keep a record of the number of steps, permissions required, time to complete the task and the point at which a warehouse engineer must intervene. Ask the CRM owner to verify contact ownership and campaign side effects directly. See our [CRM operations comparison](/blog/hubspot-vs-salesforce-vs-attio-crm-operations) for additional questions about destination ownership and administration.

Before awarding a contract, require a written acceptance record covering destination-specific behavior, identifier mapping, privacy safeguards, operational alerting and commercial scope. Include a runbook for emergency suppression if a scheduled sync cannot complete. Keep ownership of source models and definitions in systems the organization controls so that future providers can consume them. Document how an outgoing provider's sync history, credentials and residual state will be retired.

## How to decide after the pilot

Choose Hightouch if its governed audience and marketing workflow features remove a real bottleneck between data teams and their business users, and the proposed package supports your required destination and privacy controls. If you only want one or two enrichment syncs, evaluate the narrower reverse ETL offering before budgeting for the broader CDP.

Choose Fivetran Activations if consolidating ingestion and activation is operationally valuable and its connector behavior meets your needs. If you are already on Census, test the migration and January 2027 API transition now, irrespective of whether a longer-term replacement is being considered. A separate activation source connection and downstream ownership model may still be needed.

Choose RudderStack if instrumentation, event governance, identity modeling and reverse ETL are part of the same architecture, and its event consumption model works for your intended delivery pattern. If marketing autonomy is the deciding factor, run a separate Lookout evaluation rather than assuming that a developer-friendly Reverse ETL interface meets the marketer's requirement.

The best choice is the one that keeps the customer's operational record accurate even when an input changes unexpectedly, a permission is withdrawn or a destination temporarily refuses an update. A successful first sync is a useful milestone. A repeatable, explainable recovery process and verified downstream state are much better evidence that the integration is ready for production.
