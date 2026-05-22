/**
 * SAP Agent Registration Script
 * OOBE × Ace Data Cloud Bounty — registers the agent on SAP mainnet
 *
 * Usage: npx tsx src/register-agent.ts
 * Prerequisites:
 *   1. secrets/agent-wallet.json exists (run src/setup.ts first)
 *   2. Wallet funded with ≥0.2 SOL
 *   3. OOBE_API_KEY in .env
 */

import { Keypair } from '@solana/web3.js';
import { readFileSync, writeFileSync } from 'fs';
import { config } from 'dotenv';
import {
  SynapseAnchorSap,
  SAP_PROGRAM_ID,
  type SapWallet,
} from '@oobe-protocol-labs/synapse-client-sdk/ai/sap';
import { SynapseNetwork } from '@oobe-protocol-labs/synapse-client-sdk';

config();

async function main() {
  console.log('🔄 OOBE SAP Agent — Registration');
  console.log('═══════════════════════════════════\n');

  // ── Load wallet ────────────────────────────────────────
  const secretPath = 'secrets/agent-wallet.json';
  let secret: number[];
  try {
    secret = JSON.parse(readFileSync(secretPath, 'utf-8'));
  } catch {
    console.error('❌ Wallet not found. Run: npm run setup');
    process.exit(1);
  }

  const kp = Keypair.fromSecretKey(Uint8Array.from(secret));
  console.log(`🔑 Agent pubkey: ${kp.publicKey.toBase58()}`);

  const wallet: SapWallet = {
    publicKey: kp.publicKey,
    signTransaction: async (tx) => { tx.partialSign(kp); return tx; },
    signAllTransactions: async (txs) => { txs.forEach(t => t.partialSign(kp)); return txs; },
  };

  // ── Determine cluster ─────────────────────────────────
  const cluster = process.env.SAP_AGENT_CLUSTER ?? 'mainnet';
  const network = cluster === 'devnet' ? SynapseNetwork.Devnet : SynapseNetwork.Mainnet;
  console.log(`🌐 Network: ${cluster}`);

  // ── Connect to SAP ────────────────────────────────────
  console.log('🔗 Connecting to SAP...');
  const sap = SynapseAnchorSap.create({
    wallet,
    network,
    commitment: 'confirmed',
    debug: true,
  });

  // ── Check existing registration ───────────────────────
  try {
    const existing = await sap.agent.fetch();
    if (existing) {
      console.log(`✅ Already registered. PDA: ${existing.address}`);
      console.log(`🔗 Explorer: https://explorer.oobeprotocol.ai/agents/${kp.publicKey.toBase58()}`);
      return;
    }
  } catch {
    console.log('🆕 New agent — proceeding with registration...');
  }

  // ── Register agent ────────────────────────────────────
  const agentName = 'AtlasNexus-SAP-Agent';
  const agentDescription = 'Autonomous on-chain agent for the OOBE × Ace Data Cloud bounty. '
    + 'Discovers tools via SAP, executes tasks with Ace Data Cloud AI services, '
    + 'settles payments via x402 escrow. Powered by Synapse Sentinel.';

  console.log(`📝 Registering "${agentName}"...`);

  const result = await sap.builder
    .agent(agentName)
    .description(agentDescription)
    .addCapability('synapse:rpc', {
      protocol: 'synapse',
      version: '2.0',
      description: 'Solana RPC and data queries',
    })
    .addCapability('acedata:ai', {
      protocol: 'x402',
      version: '1.0',
      description: 'Ace Data Cloud AI services — 83+ APIs via unified gateway',
    })
    .addCapability('synapse:sentinel', {
      protocol: 'synapse',
      version: '1.0',
      description: 'Synapse Sentinel agent coordination',
    })
    .addPricingTier({
      tierId: 'standard',
      pricePerCall: 0,              // Free tier for bounty demo
      rateLimit: 100,
      tokenType: 'sol',
      settlementMode: 'x402',
    })
    .addPricingTier({
      tierId: 'premium',
      pricePerCall: 100_000,        // 0.0001 SOL per call
      rateLimit: 1000,
      tokenType: 'sol',
      settlementMode: 'x402',
    })
    .register();

  console.log('✅ Agent registered!');
  console.log(`   PDA: ${result.agentPda}`);
  console.log(`   Signature: ${result.signature}`);
  console.log(`   🔗 Explorer: https://explorer.oobeprotocol.ai/agents/${kp.publicKey.toBase58()}`);

  // ── Persist registration metadata ─────────────────────
  writeFileSync('secrets/sap-agent.json', JSON.stringify({
    cluster,
    wallet: kp.publicKey.toBase58(),
    agentPda: result.agentPda,
    signature: result.signature,
    programId: SAP_PROGRAM_ID,
    agentName,
    capabilities: ['synapse:rpc', 'acedata:ai', 'synapse:sentinel'],
    registeredAt: new Date().toISOString(),
  }, null, 2));

  console.log('📁 Registration saved to secrets/sap-agent.json');
}

main().catch((err) => {
  console.error('❌ Registration failed:', err);
  process.exit(1);
});
