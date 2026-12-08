---
title: "How to Create Your Own ERC-20 Token"
seoTitle: "How to Create Your Own ERC-20 Token: Sepolia Guide"
description: "Build a fixed-supply ERC-20 with OpenZeppelin and Remix. Understand decimals, test permissions, practice on Sepolia and verify the right contract."
date: "2026-12-08"
modifiedDate: "2026-12-08"
reviewedDate: "2026-12-08"
reviewedLabel: "December 8, 2026"
editorialUpdatedLabel: "December 8, 2026"
reviewedBy: "FluidRWA Research Team"
readerFirst: "true"
readerImage: "true"
imageLocked: "true"
category: "Smart Contracts"
slug: "how-to-create-your-own-erc-20-token"
image: "/assets/blog-thumbnails/how-to-create-your-own-erc-20-token.webp"
socialImage: "/assets/blog-thumbnails/how-to-create-your-own-erc-20-token.webp"
imageAlt: "FluidRWA: How to Create Your Own ERC-20 Token. A fixed-supply token contract beside a smallest-unit worksheet, a Sepolia practice network and a contract-address verification checklist."
answer: "Create an ERC-20 token by extending a pinned OpenZeppelin ERC20 implementation, choosing the recipient and supply in smallest units, compiling with recorded settings, testing in Remix VM, then practicing deployment and source verification on Sepolia. A basic token creates transferable balances, not a regulated asset claim, a market or guaranteed liquidity."
sourceReferences: "https://eips.ethereum.org/EIPS/eip-20|https://docs.openzeppelin.com/contracts/5.x/erc20|https://docs.openzeppelin.com/contracts/5.x/api/token/erc20|https://github.com/OpenZeppelin/openzeppelin-contracts/releases/tag/v5.7.0|https://raw.githubusercontent.com/OpenZeppelin/openzeppelin-contracts/v5.7.0/contracts/token/ERC20/ERC20.sol|https://github.com/argotorg/solidity/releases/tag/v0.8.39|https://docs.soliditylang.org/en/v0.8.39/using-the-compiler.html|https://docs.soliditylang.org/en/latest/bugs.html|https://raw.githubusercontent.com/argotorg/solidity/develop/docs/bugs_by_version.json|https://raw.githubusercontent.com/argotorg/solidity/develop/docs/bugs.json|https://remix-ide.readthedocs.io/en/latest/import.html|https://remix-ide.readthedocs.io/en/latest/compile.html|https://remix-ide.readthedocs.io/en/latest/run.html|https://remix-ide.readthedocs.io/en/latest/contract_verification.html|https://ethereum.org/developers/docs/networks/|https://raw.githubusercontent.com/eth-clients/sepolia/main/metadata/genesis.json|https://ethereum.org/developers/docs/smart-contracts/verifying/|https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities"
ctaTitle: "Turn the Token Prototype Into a Defined Project"
ctaText: "Share your supply policy, intended rights, target users and integration requirements to scope development and independent security review before a public launch."
ctaLabel: "Submit Your Token Project Brief"
ctaUrl: "/submit-requirement?category=Smart%20Contract%20Development%20Companies&source=blog-shortlist&article=how-to-create-your-own-erc-20-token"
ctaSecondaryLabel: "Compare Smart Contract Developers"
ctaSecondaryUrl: "/vendors/smart-contract-development-companies/"
faq1q: "Can I create an ERC-20 token without writing the entire contract?"
faq1a: "Yes. OpenZeppelin supplies the standard implementation, and Remix can compile a short contract that inherits it. A generator can also assemble code, but you still need to understand the supply, recipient, permissions and compiler settings before approving deployment."
faq2q: "What supply number should I enter for 1,000 tokens?"
faq2a: "For this example's 18 decimals and initialSupplySmallestUnits parameter, enter 1000000000000000000000. The constructor does not multiply the input. Other tutorials may accept whole tokens and multiply internally, so read the parameter and code rather than reusing a number blindly."
faq3q: "Does this fixed-supply token need an owner address?"
faq3a: "It needs an initialRecipient address to receive the supply, but it has no Ownable administrator. The recipient can transfer its balance, not mint more, pause transfers or upgrade the contract. The deploying account only pays deployment gas unless it is also the recipient."
faq4q: "Should I use Sepolia or Hoodi for this tutorial?"
faq4a: "Use Remix VM first, then Sepolia for application and contract practice. Ethereum's network documentation recommends Sepolia for application development; Hoodi is intended for validator and protocol testing. Recheck supported networks before starting a later project."
faq5q: "Why does the token not appear in my wallet after deployment?"
faq5a: "Check the network, contract address and initial recipient. You may need to import the token manually by its contract address. A missing logo or price does not mean the deployment failed; confirm balanceOf on the intended contract and network."
faq6q: "Does approve send my tokens to the spender?"
faq6a: "No. It sets a spending allowance. The spender can then call transferFrom, subject to allowance and available balance. For practice, use a small allowance and a separate test account, and confirm revocation with allowance after setting it to zero."
faq7q: "Does source verification mean the token is audited?"
faq7a: "No. Source verification checks correspondence between published source and deployed bytecode. It does not establish safe permissions, correct business rules, legal rights, economic value or security of every integration. Independent review and testing remain separate."
faq8q: "Can I change the name or add minting after deploying this contract?"
faq8a: "This non-upgradeable example has no name setter or external mint function. Editing the source does not change the deployed instance. A revised contract needs a new deployment and, where relevant, a planned migration rather than silently replacing the published address."
---

The deployment succeeds, the wallet shows a balance, and then someone asks: "Can you create more of these?" If you cannot answer from the code, you have finished the easiest part too early.

**To create your own ERC-20 token, inherit a standard implementation, define its supply and permissions, test it locally, then rehearse deployment and source verification on Sepolia.** This walkthrough uses a fixed supply with no minting administrator, transfer tax, blacklist or upgrade mechanism. It ends with a working practice token, not a token sale or a trading market.

You do not need to run a new blockchain. You do need to understand which account receives the supply, how amounts are represented, and what another account can do after an approval.

## What You Are Creating

ERC-20 is an interface for fungible tokens: units of the same token are interchangeable. Its core operations cover supply, balances, transfers and spending allowances. Name, symbol and decimals are optional metadata in the specification, although this implementation provides them. The authoritative baseline is the [ERC-20 specification](https://eips.ethereum.org/EIPS/eip-20).

| This tutorial creates | It does not create |
|---|---|
| A contract that records balances | A new native blockchain coin |
| One initial supply assigned to a chosen address | An automatic buyer, price or liquidity pool |
| Transfers and delegated spending | An exchange listing or universal integration support |
| A public technical record on a practice network | Legal title to a building, company or fund |
| A source-verifiable implementation | A security audit, license or regulatory approval |

The distinction matters for FluidRWA readers exploring asset tokenization. A freely transferable demonstration token has no investor eligibility checks, redemption process or ownership-register reconciliation. Before representing an asset, read the [restricted-asset token standards comparison](/blog/erc-3643-vs-erc-1400-vs-erc-20-restricted-assets) and define the actual rights separately.

## Decide the Token Specification Before Coding

Use a short specification that another person can check without guessing. For this exercise:

| Setting | Example decision | Why it matters |
|---|---|---|
| Name | Practice Token | Human-readable label, not unique identity |
| Symbol | PRACT | Display shorthand that other tokens can reuse |
| Decimals | 18 | Controls display precision, not economic value |
| Initial displayed supply | 1,000 PRACT | Small enough to reason through manually |
| Initial recipient | A test address you control | Receives all tokens, even if another account deploys |
| Later minting or burning | None exposed | Keeps supply constant in this implementation |
| Administrative powers | None | No owner, pauser, upgrader or forced-transfer operator |
| Practice environments | Remix VM, then Sepolia | Separates experimentation from real funds |

Create separate test accounts for A, the initial recipient; B, a recipient and approved spender; and C, a final recipient. Do not reuse a wallet holding valuable assets. Never put a recovery phrase, private key, investor identity document or production API secret in a Solidity file, faucet form or browser editor.

## Get Smallest Units Right

Contracts operate on integers. With 18 decimals, one displayed token corresponds to `10^18` smallest units. Wallet software divides the stored number for display; `decimals()` does not multiply a constructor input for you.

Our constructor accepts **smallest units directly**. It performs no conversion. These are example token quantities, not prices:

| Displayed quantity | Integer passed to the contract |
|---|---|
| 1,000 PRACT initial supply | `1000000000000000000000` |
| 10 PRACT transfer | `10000000000000000000` |
| 7 PRACT allowance | `7000000000000000000` |
| 3 PRACT delegated transfer | `3000000000000000000` |
| 0.5 PRACT | `500000000000000000` |
| Smallest possible fraction | `1` |

Entering `1000` into this constructor creates 1,000 smallest units, not 1,000 displayed tokens. Conversely, multiplying an already converted value again creates an unintended supply. Do the conversion exactly once, at a clearly named boundary.

For applications, use an integer-aware units utility and keep amounts as integer strings or big integers. Ordinary JavaScript floating-point numbers cannot safely represent many token amounts. Reject input with more than 18 fractional places rather than silently rounding a payment. A token with a different decimals value requires a different conversion; do not hard-code 18 across every asset an application handles.

## A Minimal Fixed-Supply Contract

Create `PracticeToken.sol` in Remix. The import pins OpenZeppelin Contracts **5.7.0**. The compiler pin is **Solidity 0.8.39**, a released version listed as stable when reviewed on December 8, 2026. The imported ERC20 source uses `^0.8.20`, compatible with this selection. Do not substitute a nightly compiler or a release candidate.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity 0.8.39;

import {ERC20} from "@openzeppelin/contracts@5.7.0/token/ERC20/ERC20.sol";

contract PracticeToken is ERC20 {
    error ZeroInitialSupply();

    constructor(address initialRecipient, uint256 initialSupplySmallestUnits)
        ERC20("Practice Token", "PRACT")
    {
        if (initialSupplySmallestUnits == 0) revert ZeroInitialSupply();
        _mint(initialRecipient, initialSupplySmallestUnits);
    }
}
```

The constructor runs once during creation. `_mint` assigns the supply to `initialRecipient`; the inherited implementation rejects the zero address. The explicit zero-supply check is an exercise design choice, not a universal ERC-20 requirement.

There is no public `mint` or `burn` function. Although the library includes internal building blocks for both, external users cannot call those internal functions. There is also no `Ownable`, proxy or permission-granting module. The recipient is a balance holder, not an administrator.

That simplicity has consequences. Nobody can pause a suspicious transfer, recover a lost key or repair this deployed contract through an upgrade. Avoid adding emergency powers casually, but also avoid presenting their absence as sufficient for a production asset product. The control design must fit the use case.

For later work, review the [Solidity known-bug guidance](https://docs.soliditylang.org/en/latest/bugs.html), dependency advisories and target-chain compatibility before choosing production compiler settings. Pinning makes a build reproducible; it does not make a version permanently appropriate.

## Compile and Practice in Remix VM

Remix is a browser-based development environment. Use the official Remix IDE entry point reached through its documentation, and avoid sponsored lookalike sites or unsolicited token-creation links.

1. Create a blank workspace and the Solidity file above. Keep a local backup of your source and settings; browser storage is not a release archive.
2. Open Solidity Compiler and select version `0.8.39`. Set optimization on with `200` runs, EVM target `paris`, and `viaIR` off. Paris is an explicit conservative bytecode target for this example, not a description of Sepolia's current fork.
3. Compile `PracticeToken.sol`. Read every diagnostic. A successful build says the compiler accepted the code, not that every business rule is correct.
4. Open Deploy & Run. Select Remix VM and choose `PracticeToken`, rather than the imported abstract ERC20 contract.
5. Copy test account A's address into `initialRecipient`. Enter `1000000000000000000000` for `initialSupplySmallestUnits`. Keep transaction Value at `0`; the constructor is not payable.
6. Deploy to the VM. Read `name`, `symbol`, `decimals`, `totalSupply` and `balanceOf(A)` from the deployed instance before transferring anything.

Record the settings before moving on. Remix supports [versioned dependency imports](https://remix-ide.readthedocs.io/en/latest/import.html), and its [compiler documentation](https://remix-ide.readthedocs.io/en/latest/compile.html) explains contract selection and compilation details.

Prefer a local development environment once you need repeatable automated tests. In a separate project, install exact versions of `@openzeppelin/contracts` and `solc`, commit the dependency lockfile, and use the ordinary installed-package import `@openzeppelin/contracts/token/ERC20/ERC20.sol`. The `@5.7.0` segment above is Remix's package-resolution syntax; it is not the usual local filesystem import path. Keep the same contract logic and compiler settings, and automate the acceptance cases below before adding features.

## Acceptance Tests That Catch Real Mistakes

Run these exercises in Remix VM before a public testnet rehearsal. They are expected outcomes for this exact example, not a substitute for automated coverage or an independent audit. Start each row from a fresh instance with 1,000 PRACT at A and zero at B and C, except where a row explicitly gives a sequence. Inspect receipt status, balances and logs, not just a wallet notification.

| Case | Action | Expected result |
|---|---|---|
| Metadata and supply | Read the five values listed above | Practice Token, PRACT, 18 decimals; supply and A balance both `1000000000000000000000` |
| Explicit recipient | Deploy from B, naming A as recipient | A receives the supply; B receives none |
| Bad recipient | Construct with the all-zero address and positive supply | Deployment reverts |
| Empty supply | Construct with A and supply `0` | Deployment reverts with `ZeroInitialSupply` |
| Exact transfer | From A, transfer 10 PRACT to B | A has 990; B has 10; supply stays 1,000; a Transfer event records the raw amount |
| Too much | From A, transfer 1,001 PRACT | Revert; balances and supply unchanged |
| Zero quantity | From A, transfer `0` to B | Success and Transfer event; balances unchanged |
| Invalid destination | Transfer one smallest unit to the all-zero address | Revert; it does not burn a token |
| No permission | From B, try transferFrom(A,C,one PRACT) | Revert for insufficient allowance |
| Delegation sequence | A approves B for 7; B transfers 3 from A to C | C has 3; A has 997; allowance(A,B) is 4; approval alone did not move a balance |
| Revocation sequence | A approves B for 7, then approves B for 0; B tries to spend 1 | Revert after revocation; allowance remains zero |
| Failed delegated spend | A approves B for 7; B tries to transfer 8 from A to C | Revert; the allowance remains 7 and balances do not change |
| Supply and privilege surface | Inspect the ABI and available functions after all transfers | No external mint, burn, pause, upgrade or ownership-setting function; totalSupply unchanged |

For a separate boundary test, A can approve 1,001 PRACT while holding 1,000. Approval is a spending ceiling, not a reservation or a balance check. B still cannot transfer 1,001 because the balance is insufficient. This catches applications that mistakenly treat allowance as money already available.

Do not rely on an Approval event after every delegated spend: this OpenZeppelin implementation reduces a finite allowance without emitting another Approval event. Read `allowance(A,B)` to confirm the current value.

## Rehearse on Sepolia, Not Mainnet

Once the VM checks pass, use Sepolia for the public-network exercise. Ethereum's [network documentation](https://ethereum.org/developers/docs/networks/) recommends Sepolia for application development and distinguishes it from Hoodi's validator-testing role.

1. Use your dedicated practice wallet and select Ethereum Sepolia. Its chain ID is `11155111`. Do not confuse it with an L2 network that also includes Sepolia in its name.
2. Obtain test ETH through a faucet listed by a trusted documentation source. Faucet availability and eligibility change. Do not buy funds or expose a recovery phrase to complete this exercise.
3. In Deploy & Run, choose **Browser Extension** and the practice wallet. Older Remix versions and tutorials may call this **Injected Provider**. Confirm the actual chain and sender in both places.
4. Recompile with the recorded settings, select `PracticeToken`, and enter the intended test recipient and raw supply again. Check the recipient independently of the sender.
5. Keep Value at zero and read the wallet's transaction details. Stop if it shows Ethereum mainnet, an unexpected recipient or an unrelated contract interaction.
6. After confirmation, record the creation transaction hash, contract address and chain ID. Re-read supply and recipient balance from that Sepolia contract before importing it into the wallet.

The [Remix deployment reference](https://remix-ide.readthedocs.io/en/latest/run.html) describes the environment and constructor controls. A pending transaction is not a confirmed deployment. Test ETH pays practice-network gas; the newly created PRACT balance does not pay it.

## Verify the Source and the Token's Identity

Source verification lets others compare published source with deployed bytecode. It is different from a security audit or proof that a token represents a legitimate asset. See Ethereum's [source-verification explanation](https://ethereum.org/developers/docs/smart-contracts/verifying/).

Use Remix's Contract Verification plugin or the appropriate explorer verification flow. Preserve these inputs:

| Verification input | What to retain |
|---|---|
| Chain and address | Sepolia chain ID and the actual deployed contract address |
| Source bundle | Your file and all resolved dependency files, with exact paths |
| Compiler | Full 0.8.39 compiler build identifier |
| Settings | Optimizer enabled, 200 runs, Paris EVM target, viaIR disabled |
| Constructor | Exact initialRecipient and initialSupplySmallestUnits values |
| Build output | ABI, metadata and compiler input/output for reproduction |

Prefer the original multi-file compiler input over manually flattening and editing imports. A mismatch should trigger a comparison of source, dependencies, settings and arguments, not repeated random changes. The [Remix verification reference](https://remix-ide.readthedocs.io/en/latest/contract_verification.html) lists the matching inputs required.

A token's practical identity is **chain ID plus contract address**. Its name, symbol, logo and displayed price are insufficient. Another person can deploy a token called PRACT, and the same address on another chain is a different network context. A deployment transaction hash is also not the token's contract address.

When importing into a wallet, use the recorded contract address on the correct network, check the detected decimals and confirm `balanceOf` for the intended recipient. Importing a token changes the wallet's display; it does not mint supply, transfer custody, verify legitimacy or create a market price.

## Allowances and Integrations Need Their Own Review

`approve(B, amount)` authorizes B to spend from the caller's balance. It does not send tokens to B or reserve that quantity. B can then call `transferFrom(A, C, amount)` while both the allowance and A's balance permit it.

For practice, use a finite allowance. In this implementation, the maximum uint256 allowance behaves as an unlimited approval and is not reduced when spent. Revoking permission means setting the spender's allowance to zero and confirming that transaction, not merely disconnecting a website from the wallet.

When changing an existing nonzero allowance, follow the ERC-20 guidance to set it to zero before setting a new value, and account for pending transactions. A spender can still act before a revocation confirms. Setting a new allowance overwrites the old amount; it is not an increment.

Application integrations need additional checks. A smart-contract consumer handling arbitrary tokens should account for false or missing return values through an appropriate compatibility wrapper such as SafeERC20. Fee-on-transfer and rebasing tokens need separate accounting assumptions. This PRACT example has neither feature, but its simplicity does not prove another asset behaves identically.

Ordinary ERC-20 transfers also do not require a recipient contract to acknowledge receipt. Tokens sent to a contract without a withdrawal path can become inaccessible. Never test that behavior with valuable assets, and do not assume sending PRACT to its own token address creates a recoverable treasury deposit.

## Troubleshooting and the Production Boundary

| Symptom | Likely check before retrying |
|---|---|
| Import or compiler error | Confirm the exact dependency version, compiler pin and source path |
| Tiny displayed supply | Compare the constructor integer with the units worksheet |
| Recipient balance is zero | Check the supplied recipient, selected chain and contract instance |
| transferFrom reverts | Check the caller as spender, allowance, sender balance and destination |
| Verification fails | Compare compiler build, optimizer, EVM target, dependencies and constructor arguments |
| No logo or displayed price | Read contract balances; wallet presentation is separate from token state |
| Wrong supply after deployment | Create a corrected practice instance; editing the file cannot alter this instance |

For an asset-linked project, stop before public distribution and write down the issuer, governing documents, holder rights, authoritative register, transfer restrictions, custody, redemption and incident responsibilities. The U.S. SEC staff's [Statement on Tokenized Securities](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities) explains that a security's format does not remove the application of federal securities laws. It is staff guidance, not a global legal determination or approval of your project.

Use the [smart contract development guide](/blog/eth-smart-contract-development-guide) to scope the engineering work and [developer-vetting checklist](/blog/how-to-vet-a-smart-contract-development-company) to assess delivery evidence. Public or valuable deployments need a broader threat model, automated testing, independent review and operational ownership. Compare [security audit firms](/vendors/security-audit-companies/) separately from the development team.

Your next useful deliverable is a small handover package: specification, pinned source, compiler settings, constructor worksheet, test results and the intended chain-and-address record. For a real project, [submit that brief to FluidRWA](/submit-requirement?category=Smart%20Contract%20Development%20Companies&source=blog-shortlist&article=how-to-create-your-own-erc-20-token) to scope suitable development and security support. You do not need a liquidity pool, a sale or promises about returns to finish learning how the token works.
