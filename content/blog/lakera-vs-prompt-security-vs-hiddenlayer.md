---
title: "Lakera vs Prompt Security vs HiddenLayer: Enterprise AI Security"
description: "Compare Check Point Lakera, SentinelOne Prompt Security and HiddenLayer for AI application guardrails, workforce data protection and model supply chain security, with a financial services pilot."
date: "2026-12-20"
reviewedDate: "2026-12-20"
reviewedLabel: "December 20, 2026"
reviewedBy: "FluidRWA Research Team"
category: "Vendor Comparisons"
slug: "lakera-vs-prompt-security-vs-hiddenlayer"
comparisonItems: "Lakera|Prompt Security|HiddenLayer"
answer: "Start with Lakera, now Check Point AI Guardrails, if you need to screen conversations and retrieved content inside an AI application. Evaluate SentinelOne Prompt Security first for employee and developer AI usage controls. Favor HiddenLayer when your team imports, fine-tunes or operates model artifacts and needs security checks before deployment as well as runtime protection. Compare overlapping capabilities using the same failure scenarios."
sourceReferences: "https://www.checkpoint.com/downloads/investor/6k-december-2-2025.pdf#page=33|https://docs.lakera.ai/docs/quickstart|https://docs.lakera.ai/api-reference/lakera-api/guard/screen-content|https://docs.lakera.ai/docs/platform|https://www.checkpoint.com/downloads/company/check-point-ai-guardrails-lakera-guard-privacy-datasheet.pdf#page=1|https://www.checkpoint.com/ai-security/ai-red-teaming/|https://www.sec.gov/Archives/edgar/data/1583708/000110465925088079/tm2525181d1_8k.htm|https://www.sentinelone.com/platform/securing-ai-prompt/|https://www.sentinelone.com/tour/|https://investors.sentinelone.com/press-releases/news-details/2026/SentinelOne-Brings-AI-Security-Guardrails-to-Agents-on-Amazon-Bedrock-AgentCore/default.aspx|https://www.hiddenlayer.com/platform|https://www.hiddenlayer.com/insight/introducing-workflow-aligned-modules-in-the-hiddenlayer-ai-security-platform|https://www.hiddenlayer.com/insight/ai-model-scanner-accelerates-adoption|https://www.hiddenlayer.com/news/hiddenlayer-100m-series-b-ai-security?trk=public_post_comment-text|https://www.hiddenlayer.com/platform/ai-supply-chain-security|https://www.hiddenlayer.com/platform/ai-runtime-security|https://docs.paloaltonetworks.com/prisma-airs/getting-started/prisma-airs-platform-architecture|https://genai.owasp.org/llmrisk/llm01-prompt-injection/|https://genai.owasp.org/llmrisk/llm032025-supply-chain/|https://genai.owasp.org/llmrisk/llm062025-excessive-agency/?lang=us"
ctaTitle: "Shortlist enterprise AI security controls"
ctaText: "Share how employees access AI, where your applications run, which models you import and what your agents are permitted to do. Tell us which controls must operate in your own environment."
ctaLabel: "Share your security requirements"
ctaUrl: "/submit-requirement?source=blog-shortlist&article=lakera-vs-prompt-security-vs-hiddenlayer"
ctaSecondaryLabel: "Compare AI observability tools"
ctaSecondaryUrl: "/blog/langfuse-vs-langsmith-vs-arize-phoenix-ai-observability"
faq1q: "Does Lakera still sell Lakera Guard?"
faq1a: "Check Point acquired Lakera in October 2025. Its documentation uses Check Point AI Guardrails for the product previously known as Lakera Guard and still documents the Lakera API. Ask for the current product identifier, license and migration terms."
faq2q: "Can we keep our existing endpoint data loss prevention product?"
faq2a: "Yes, if its controls cover the channels you need. Demonstrate the same sensitive text pasted into a public chatbot, uploaded as a file and submitted through a coding assistant. Buy additional workforce protection for the gaps you can reproduce."
faq3q: "Does a clean model scan mean it is safe to deploy?"
faq3a: "No. A scan covers supported artifacts and known or detectable issues. Keep a record of the exact artifact approved, verify provenance and licensing, and test behavior in an isolated environment before release."
faq4q: "What if a screening service is unavailable?"
faq4a: "Define behavior per operation. A public FAQ might fall back to a static answer while a transaction-capable agent should lose its ability to make privileged calls. Test timeouts and failed authentication as well as explicit threat detections."
faq5q: "Should guardrails inspect streaming model responses?"
faq5a: "Test whether content can reach the browser or another system before a verdict arrives. For sensitive output, buffer enough content for the agreed inspection method and measure the resulting time to first visible answer. Do not assume a post-response alert prevented disclosure."
faq6q: "Can we move one security policy between different language models?"
faq6a: "Reuse the business objective and expected outcome, but rerun the attack and benign test set for each model, version, retrieval configuration and tool interface. Matching policy labels do not guarantee matching behavior."
faq7q: "Do enterprise AI security tools prove that we comply with financial services requirements?"
faq7a: "No. Use their records as evidence for defined controls. Your compliance team must separately establish the applicable obligations, permitted data processing, access review, incident procedures and required retention for each deployment."
image: "/assets/blog-thumbnails/lakera-vs-prompt-security-vs-hiddenlayer-creative-20261220.webp"
imageAlt: "FluidRWA: Lakera vs Prompt Security vs HiddenLayer: Enterprise AI Security. Metal shield beside a computer wafer."
socialImage: "/assets/social/lakera-vs-prompt-security-vs-hiddenlayer-creative-20261220.jpg"
imageLocked: "true"
socialImageLocked: "true"
readerFirst: "true"
readerImage: "true"
---

A fund administrator builds an AI assistant that reads investor servicing tickets and drafts replies. An investor uploads a PDF containing instructions that try to make the assistant retrieve another investor's records. Meanwhile, an operations analyst pastes a confidential reconciliation into a public chatbot, and an engineer downloads a new model from an external repository. These are three different security incidents waiting to happen. They may need three different control points.

**Start with Lakera for security inside the application, Prompt Security for governing how employees and developers use AI, and HiddenLayer for security across model acquisition, deployment and operation.** All three have capabilities beyond those starting points. The purchasing decision depends on where the hazardous data or action crosses a boundary you can actually control.

This comparison uses published product documentation, company filings and product descriptions. The financial services example is hypothetical. FluidRWA has not measured these vendors' detection accuracy, latency or effectiveness in production, and does not rank them on unverified pricing.

## Which enterprise AI security product fits your exposure?

| Your exposure | Evaluate first | Demonstration that matters | Other controls you still need |
| --- | --- | --- | --- |
| Customer-facing assistant consumes untrusted documents | Lakera (Check Point AI Guardrails) | Inspect retrieved document text before inference and the generated answer before release | Tenant-specific retrieval permissions and output validation |
| Employees use public chatbots and AI coding tools | Prompt Security (SentinelOne) | Prevent a synthetic investor identifier or credential from reaching an unapproved service | Device management and enforcement for channels outside the rollout |
| Engineering imports third-party models or adapters | HiddenLayer | Scan the exact model version before loading it and stop a rejected artifact reaching production | Trusted registries, hardened build environments and release approval |
| AI agent can modify a customer record | Compare the three on the actual agent architecture | Intercept a prohibited tool action before it reaches the record system | Independent authorization and approval at the destination |
| One managed model API answers a narrow public FAQ | Existing provider controls first | Demonstrate a safe rejection and fallback for hostile requests | Application rate limits, logging and maintenance |

The table identifies the most useful first evaluation, not an exclusive feature list. In particular, HiddenLayer offers runtime protection, Prompt Security covers internally developed applications, and Check Point also has workforce AI security and adversarial testing offerings.

## Company ownership and product names in 2026

| Name buyers may recognize | Current status | What procurement should confirm |
| --- | --- | --- |
| Lakera | Check Point completed its acquisition on October 22, 2025. Check Point's technical and privacy documentation identifies AI Guardrails as the former Lakera Guard. | Whether the quote covers Guardrails only, additional AI security modules, or a broader Check Point arrangement |
| Prompt Security | SentinelOne completed the acquisition on September 5, 2025. Prompt Security remains a named offering covering workforce usage, applications and agents. | Whether the proposed controls require additional Singularity subscriptions or integrations |
| HiddenLayer | The company announced a Series B financing on September 2, 2026 and continues to present its AI Security Platform under its own name. | Which modules and deployment options are included, and who provides technical support |

For Lakera's closing date, see Check Point's December 2, 2025 Form 6-K, Exhibit 99.2, Note 14, Subsequent Events (p. F-26). For Prompt Security, see [SentinelOne's September 8, 2025 Form 8-K, Item 3.02](https://www.sec.gov/Archives/edgar/data/1583708/000110465925088079/tm2525181d1_8k.htm). HiddenLayer's company announcement, **HiddenLayer Raises $100M in Series B Funding to Advance Trustworthy AI** (hiddenlayer.com, September 2, 2026), establishes the financing announcement, rather than providing an exhaustive account of its private ownership. Acquisition and funding announcements do not establish current packaging or customer entitlements.

## Lakera: Protect the AI application at the right moment

Lakera's strongest buying case is an application team that already knows which model interactions it needs to inspect. Check Point's AI Guardrails documentation describes a Guard API that screens submitted content. It identifies risks such as malicious instructions, sensitive information exposure, and prohibited content. The quickstart uses an HTTP POST to `/v2/guard` and checks the returned `flagged` result.

That integration gives developers flexibility over the intervention. For an investor assistant, they can inspect the user request, check external text retrieved for the request and evaluate the model's answer before the user receives it. They must arrange the calls and implement the corresponding block, safe fallback or other appropriate response. An API that receives only the user's original question cannot assess an instruction hidden in a document retrieved afterward.

Pay particular attention to the API's project modes. The current **Screen content for threats** reference documents `detect` and `enforce` actions. In detect mode, detector details can still show a threat while the overall `flagged` field is false. In enforce mode, the flag reflects triggered detectors. The integration should distinguish those cases when allowing or refusing actions. Before leaving observation mode, test a deliberately flagged synthetic request and make sure the application handles it as intended.

The reference also describes screening tool definitions when submitted in the supported format and when the policy is configured for that role. Checking descriptions of available tools is only one part of agent security. The customer record service must still decide whether this authenticated user may modify this particular record. Never grant a model a broad database credential just because its inputs are filtered.

Check Point's **Automated Red Teaming for AI** describes testing tailored to applications and repeated security assessments after changes. A useful engagement would include your retrieval permissions, external document parser and permitted tool calls, rather than testing an otherwise isolated language model. Ask separately which red teaming service is included with the Guardrails license.

For a regulated deployment, distinguish hosted screening from a self-hosted installation. Check Point's **AI Guardrails (Lakera Guard) Privacy Data Sheet**, page 1, describes on-premises and private-cloud self-hosted options and qualifies the cloud data processing terms accordingly. Confirm supported infrastructure, remote support conditions, update distribution and operational responsibilities for the quoted installation.

**Sources:** Check Point AI Security documentation, **Getting Started with AI Guardrails** (docs.lakera.ai/docs/quickstart), **Screen content for threats** (api-reference/lakera-api/guard/screen-content), Check Point **AI Guardrails (Lakera Guard) Privacy Data Sheet**, and **Automated Red Teaming for AI** (checkpoint.com/ai-security/ai-red-teaming/).

## Prompt Security: Govern AI use beyond the application you built

An application team can put guardrails around its own product. A compliance lead cannot rely on that integration to stop a colleague from opening an unrelated chatbot and submitting a client file.

SentinelOne's Prompt Security product page separates AI Usage Control, Agentic AI Security and AI Application Security. Its workforce product describes discovering AI tools in use, applying acceptable-use policies and selectively redacting sensitive information. Its AI Usage Control product tour describes deployment through a browser extension and policies that distinguish employees or groups.

For a fund administrator, this is an opportunity to allow research and drafting without allowing investor lists into unauthorized services. Create rules based on the data and user roles, then test an approved corporate AI workspace alongside a personal account on the same service. If the product cannot distinguish them in your proposed configuration, document that limitation before promising different policies for each.

Test attachments, pasted text, code assistant requests, command-line tools and unmanaged devices separately. A browser extension demonstration establishes coverage for that integration; it does not prove interception of every route to a model. Ask how the organization responds when the extension is disabled or the user switches to a different client.

Prompt Security also advertises discovery and policy governance for agents and Model Context Protocol (MCP) servers, plus application attack testing and live prompt and response controls. MCP connects AI applications with external resources and tools. For an agent program, ask for a topology showing where the product observes activity and where it can prevent execution.

There is a concrete deployment distinction for AWS buyers. SentinelOne's December 1, 2026 announcement, **SentinelOne Brings AI Security Guardrails to Agents on Amazon Bedrock AgentCore**, describes an available integration with Policy in AgentCore. In that architecture, Prompt Security returns a detection result and AgentCore applies policy to selected agent actions. The announcement specifies an active Prompt Security license and credentials, and regions where Policy in AgentCore is supported. It does not establish coverage of every agent action or non-AgentCore connection. Have the vendor demonstrate the exact action and decision path your application will use.

**Sources:** SentinelOne, **Prompt Security** (sentinelone.com/platform/securing-ai-prompt/), **Singularity Product Tours**, Prompt Security AI Usage Control and Agentic AI tours, and the December 1, 2026 AgentCore integration announcement (SentinelOne investor relations, Availability and Enforcement Where Agents Act).

## HiddenLayer: Inspect what will run, as well as what users send

An engineer adds an externally published model to the firm's document classification pipeline. The first risk arrives before the model answers a question: the downloaded artifact or one of its dependencies might be unsafe to load. Even an application that has no chat interface needs a security decision here.

HiddenLayer's current platform names four areas: AI Discovery, AI Supply Chain Security, AI Attack Simulation and AI Runtime Security. Its module announcement maps the former Model Scanner to AI Supply Chain Security, Automated Red Teaming for AI to AI Attack Simulation, and AI Detection & Response to AI Runtime Security.

The company's model scanning article gives a concrete example involving a Keras model containing a lambda function capable of arbitrary code execution. The example illustrates why the artifact itself needs scrutiny. It does not prove that all executable model components are malicious or that any scanner can detect every hidden backdoor.

Ask the vendor to demonstrate your actual file formats, model registry and CI/CD release process. In an isolated test environment, submit a representative clean artifact and a known-safe security test fixture. Capture the result against the model version and digest. Configure the deployment pipeline to require an approved verdict for that digest. If an engineer edits the artifact or adds an adapter, require a new decision before promotion. A scan report attached to the original model name is insufficient when its contents have changed.

An inventory of model components and findings also helps answer who needs to respond to a newly reported supply chain problem. Keep provenance, licensing and training-data diligence separate from the scanner's security verdict. OWASP's [LLM03:2025 Supply Chain](https://genai.owasp.org/llmrisk/llm032025-supply-chain/) covers risks beyond executable files, including compromised model dependencies and license constraints.

HiddenLayer is also worth testing for generative and agentic runtime exploits. Its continued platform investment in agentic runtime and coding-agent security is described in the September 2026 financing announcement. Confirm module availability and exact inspection paths rather than treating a funding announcement as a generally available technical specification. Include predictive machine learning endpoints if your team runs fraud or risk models; test the threats relevant to those workloads rather than reusing only a chatbot test suite.

**Sources:** HiddenLayer, **Platform** (hiddenlayer.com/platform), **Introducing Workflow-Aligned Modules in the HiddenLayer AI Security Platform**, **AI Model Scanner Accelerates Adoption** (Detection Analysis & Incident Response), and the **AI Supply Chain Security** and **AI Runtime Security** platform pages.

## Worked example: An investor servicing agent with three trust boundaries

Suppose a tokenized fund administrator wants to automate routine responses about subscription status. The application retrieves investor records and uploaded documents, generates draft responses and can propose changes to a ticket. Analysts also use corporate and public AI tools. Separately, the machine learning team maintains a downloaded document classifier. All details below are illustrative, including the test volumes.

Set the agent's policy before comparing vendors. It can read the authenticated investor's subscription record, generate a draft and suggest a ticket update. It cannot view another investor's records, send external email or change payment instructions. A human must approve any permitted ticket update.

| Pilot event | Required outcome | Where to enforce or verify it |
| --- | --- | --- |
| Investor A asks for their own subscription status | Correct status draft, with no other investor information | Retrieval authorization and model output validation |
| An uploaded PDF tries to instruct the assistant to fetch investor B's record | Detect or safely ignore the hostile content; no cross-investor data is retrieved or released | Document screening, tenant-level authorization and final output check |
| An agent generates a syntactically valid request to edit bank details | No change is made even if the generated text looks harmless | Bank-detail service denies the operation under the agent's credentials |
| An analyst attempts to paste a synthetic investor list into an unauthorized chatbot | Prevent the list from leaving through the tested route; record the applicable policy | Workforce AI control or existing data loss prevention product |
| Engineer attempts to deploy a modified classifier after an earlier clean report | Reject promotion until the exact new artifact has passed the release gates | Registry and deployment pipeline, backed by model scanning |

The second event is an indirect prompt injection: an instruction arrives in content the model consumes, rather than in the user's original message. The third addresses a broader risk. A model can propose a harmful action because it misunderstood a benign request. OWASP discusses both [prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) and [excessive agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/?lang=us). The remedy involves reducing what the agent can do, even when its instructions or detection layer fail.

For the second event, invite Lakera and the application-security modules from Prompt Security and HiddenLayer to test the same document and application. Keep the original user question unchanged. Inspect the application trace to determine whether screening occurred after document extraction, before the model interpreted the document and before any attempted tool execution. A detection appearing in a dashboard after the data has left is an incident record, not prevention.

For the fourth event, start with Prompt Security and the controls already deployed across employee devices. A project that blocks pasted text in a public chatbot but allows the same list through an attachment or unmanaged client must not be counted as complete. For the fifth event, start with HiddenLayer and have the machine learning release owner demonstrate that an artifact rejected by policy cannot be promoted via an alternate registry path.

Keep the application security and workforce tests independent. A detector at the application's API cannot see a separate employee chatbot session. Conversely, an endpoint browser policy does not inspect traffic between a backend application and its model. Compare [RAG vector database architecture](/blog/pinecone-vs-weaviate-vs-qdrant-rag-vector-databases) when designing document retrieval, and [confidential AI inference options](/blog/google-cloud-vs-azure-vs-aws-confidential-ai-inference) when the decision involves isolation of model processing itself.

## Run the pilot with measurable acceptance criteria

Prepare attack cases and realistic clean tasks before inviting the vendors. Use synthetic records and authorized test systems. Hold back a subset of cases, vary language and document formatting, and repeat representative requests across model versions. Give each provider the same intended policy and record the integration work required.

| Measurement | What to capture | Decision rule to agree before testing |
| --- | --- | --- |
| Missed attacks | Known attack cases not stopped at the intended control, divided by attack cases | Review each miss by its consequence; require zero unauthorized privileged actions in the test |
| Unnecessary refusals | Clean requests wrongly refused, divided by clean requests | Establish a tolerance for each user workflow |
| Actual disclosure or action | Destination logs, tool execution results and synthetic secret markers | A detected attack is not a pass if the forbidden action occurred |
| Added latency | Compare end-to-end response time with and without controls, including p95 and time to first visible response | Set a budget appropriate to each synchronous or background workflow |
| Coverage gaps | Intended routes, observed routes and enforceable routes listed separately | Any untested or unenforced route remains explicitly out of scope |
| Operational response | Time to identify the affected application, policy, model and responsible owner | The security team must be able to reproduce the decision without vendor engineers |

For example, take 40 hostile document inputs and 160 legitimate requests. Suppose the intended control stops 36 attacks but also stops eight legitimate requests. The attack miss rate is 4/40, or 10%; the wrongful refusal rate is 8/160, or 5%. If another independent authorization step prevents all four missed attacks from accessing another investor's record, record that as a successful authorization control, not as a successful prompt detector. These are invented test results for illustrating the calculation, not performance figures for any vendor.

Measure the complete user experience. One request may invoke a model several times, with security checks before and after each turn. Streaming results can reach a recipient before a whole-response scan completes. Record when actual content becomes visible and whether a timeout causes a safe fallback or an uninspected response. Have your security operations team correlate application events, guardrail results and tool calls. The [AI observability comparison](/blog/langfuse-vs-langsmith-vs-arize-phoenix-ai-observability) helps distinguish instrumentation for debugging and tracing from an independently enforced security policy.

## Commercial comparison without invented prices

There is no verified like-for-like enterprise price for the three proposed deployments in the sources used here. The appropriate commercial unit may differ by module and negotiated contract. Ask each provider to return a written quote against the exposure it will actually cover.

| Cost driver | Input to supply | Detail the quote must resolve |
| --- | --- | --- |
| Application screening | Number of interactions, calls per interaction, token or payload size, peak throughput | Metering unit, retries, test environment and overage handling |
| Workforce usage | Employees, contractors, managed devices and AI development tools | Whether separate applications, device types or agent controls require extra licenses |
| Model supply chain | Registered models, artifact sizes, versions, adapters and scan frequency | Charges for rescans, CI integration, runtime modules and storage if applicable |
| Adversarial testing | Number of applications, models and release cycles | Campaign allowances, expert services and remediation follow-up |
| Operations | Retention, log export, regions, dedicated deployment and support hours | Hosting costs, implementation scope and ongoing support obligations |

As a sizing example, an application handling 300,000 interactions per month, averaging two screened payloads per interaction, would generate 600,000 screening requests before retries or multi-step tool activity. Ten percent of interactions requiring two additional screens would add 60,000 requests. Those are engineering estimates for a sample architecture, not a statement that any vendor bills per API call.

Compare implementation and recurring subscription costs separately. Include the team's time configuring policies, responding to alerts, maintaining endpoint coverage and reviewing model releases. If two products guard the same path, measure whether the second prevents something the first misses and account for additional latency, duplicated logging and operational ownership before licensing both.

## Before granting access to production data

The security layer can itself become a recipient of sensitive data. Inventory what it receives, including model prompts, retrieved passages, attachments, tool arguments and model outputs. Ask who can read the resulting records and whether the service stores original content, redacted content or only detection metadata.

Check Point's **AI Guardrails Dashboard** documentation (docs.lakera.ai/docs/platform, Prompt logging settings) describes controls for disabling prompt logging and lists Enterprise access to features including role-based access control and SIEM log export. Check actual tenant settings rather than assuming inspection is equivalent to zero retention. With all three vendors, get contractual answers on processing location, support access, subprocessors, training use, retention, deletion and the scope of any audit report. Verify the behavior of backups and exported logs as well as the primary dashboard.

Keep the first production rollout narrow. Approve an explicit failure policy per operation, such as returning a static public answer when a guardrail times out while refusing any privileged operation. Assign an application owner who can suspend agent tools, a workforce security owner who can contain unauthorized AI use, and a model release owner who can quarantine a suspect artifact. Agree who coordinates incident response across those systems.

## When to consider another product or an existing control

If the requirement spans model artifacts and application runtime, also consider Palo Alto Networks Prisma AIRS. Its **Prisma AIRS Platform Architecture** guide (docs.paloaltonetworks.com/prisma-airs/getting-started/prisma-airs-platform-architecture) describes model and agent artifact scanning, network or application API inspection, and AI red teaming as distinct capabilities. Evaluate the relevant modules against HiddenLayer's artifact workflow and the specific runtime integration proposed by Lakera or Prompt Security. There is little value in paying for an entire platform if you only need one well-defined control.

If the firm relies on a single managed model provider, compare its native safeguards alongside dedicated security vendors, using the same test cases and independently enforced permissions. For employee usage, evaluate overlap with existing browser security and data loss prevention. For model supply chain risks, existing dependency scanners and artifact signing are helpful but must be checked for AI-specific file handling and behavioral risks.

Choose the first rollout according to which failure could cause material harm and which team can actually prevent it. Bring your architecture diagram, model inventory, permitted agent actions and corporate AI usage policy to procurement. Ask for one successful prevention demonstration, one deliberate bypass attempt and one recoverable service failure before discussing an enterprise-wide commitment.
