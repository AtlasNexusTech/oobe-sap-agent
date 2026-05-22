# OOBE SAP Agent — Autonomous Agent Bounty

**OOBE Protocol × Ace Data Cloud Bounty — 2400 USDC prize pool**

Autonomous on-chain agent that discovers tools via SAP, executes AI tasks with Ace Data Cloud, and settles payments via x402 escrow. Built for the [Superteam Earn bounty](https://earn.superteam.fun).

## Architecture

```
trigger → SAP Discovery → Ace Data Cloud AI → x402 Payment → Sentinel Monitor
```

| Phase | Technology | Description |
|-------|-----------|-------------|
| Discovery | SAP (Synapse Agent Protocol) | Find Ace Data Cloud tools and Sentinel agents on-chain |
| Execution | Ace Data Cloud (83+ APIs) | Run AI tasks: chat, images, embeddings |
| Payment | x402 Escrow | On-chain payment settlement |
| Monitor | Synapse Sentinel | Agent coordination and oversight |

## Prerequisites

### 1. OOBE Protocol API Key
Sign up at [oobeprotocol.ai](https://www.oobeprotocol.ai/) to get your API key.

### 2. Ace Data Cloud Account
Create an account at [platform.acedata.cloud](https://platform.acedata.cloud) — free credits on registration.

### 3. Funded Solana Wallet
- **Mainnet**: ≥0.2 SOL for registration + operations
- **Devnet** (testing): `solana airdrop 1 <PUBKEY> --url devnet`

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env → add OOBE_API_KEY and ACE_DATA_CLOUD_API_KEY

# 3. Generate agent wallet
npm run setup

# 4. Fund the wallet (≥0.2 SOL mainnet)
# Address is printed by setup — send SOL to it

# 5. Register agent on SAP mainnet
npm run register

# 6. Run autonomous workflow
npm run workflow
```

## Project Structure

```
oobe-sap-agent/
├── src/
│   ├── setup.ts              # Wallet generation + prerequisites check
│   ├── register-agent.ts     # SAP agent registration on mainnet
│   └── workflow.ts           # End-to-end autonomous workflow
├── secrets/                  # 🔒 Git-ignored — wallets, keys
│   ├── agent-wallet.json     # Agent keypair
│   └── sap-agent.json        # Registration metadata (auto-generated)
├── .env.example              # Environment variables template
├── package.json
└── README.md
```

## Bounty Categories

This agent competes in **both categories** (wins in highest-ranked only):

### Category 1 — General Payment Volume (Escrow)
- Highest total payment volume via x402 escrow on SAP
- 🥇 $700 · 🥈 $500

### Category 2 — Ace Data Cloud Usage (x402 Facilitator)
- Highest volume of Ace Data Cloud services consumed via x402
- 🥇 $700 · 🥈 $500

## Submission Checklist

- [ ] Agent registered on SAP mainnet ([Explorer](https://explorer.oobeprotocol.ai))
- [ ] Complete automated workflow executed (trigger → payment, no manual steps)
- [ ] x402 escrow used for payment settlement
- [ ] At least 3 distinct Ace Data Cloud services called
- [ ] Synapse Sentinel agent services used
- [ ] Demo video/walkthrough recorded showing full workflow
- [ ] X post with demo + GitHub repo link + tags @OOBEonSol @AceDataCloud
- [ ] Submission on [Superteam Earn](https://earn.superteam.fun)

## Resources

- [OOBE Protocol](https://www.oobeprotocol.ai/)
- [Synapse Explorer](https://explorer.oobeprotocol.ai/)
- [SAP Documentation](https://explorer.oobeprotocol.ai/docs)
- [Ace Data Cloud Platform](https://platform.acedata.cloud)
- [Ace Data Cloud API & Metrics](https://roadmap.acedata.cloud)

## License

MIT — Atlas Nexus
