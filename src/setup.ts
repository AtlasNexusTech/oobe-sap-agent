/**
 * Setup script — generates agent wallet and checks prerequisites
 * 
 * Usage: npx tsx src/setup.ts
 */

import { Keypair } from '@solana/web3.js';
import { writeFileSync, existsSync, mkdirSync } from 'fs';

function main() {
  console.log('🛠  OOBE SAP Agent — Setup');
  console.log('════════════════════════════════\n');

  // ── Create secrets directory ──────────────────────────
  if (!existsSync('secrets')) {
    mkdirSync('secrets', { recursive: true });
    console.log('📁 Created secrets/ directory');
  }

  // ── Generate agent wallet ─────────────────────────────
  const walletPath = 'secrets/agent-wallet.json';
  if (existsSync(walletPath)) {
    console.log('⚠️  Wallet already exists at secrets/agent-wallet.json');
    console.log('   Delete it first if you want a new one.');
  } else {
    const kp = Keypair.generate();
    writeFileSync(walletPath, JSON.stringify(Array.from(kp.secretKey)));
    console.log('🔑 Agent wallet generated!');
    console.log(`   Pubkey: ${kp.publicKey.toBase58()}`);
    console.log(`   Saved: ${walletPath}`);
  }

  // ── Check .env ────────────────────────────────────────
  if (!existsSync('.env')) {
    console.log('\n⚠️  No .env file found. Copy .env.example → .env and fill in:');
    console.log('   - OOBE_API_KEY (from oobeprotocol.ai)');
    console.log('   - ACE_DATA_CLOUD_API_KEY (from platform.acedata.cloud)');
  }

  // ── Instructions ──────────────────────────────────────
  console.log('\n📋 Next steps:');
  console.log('   1. Fund the wallet with ≥0.2 SOL on mainnet');
  console.log('   2. Set OOBE_API_KEY in .env');
  console.log('   3. Run: npm run register');
  console.log('   4. Run: npm run workflow');
}

main();
