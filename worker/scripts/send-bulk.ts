#!/usr/bin/env node

/**
 * send-bulk.ts
 *
 * Sends a bulk email to all subscribers stored in D1.
 * Reads emails via the Worker API (requires AUTH_KEY) or directly via D1.
 *
 * Usage:
 *   export WORKER_URL="https://conversell-notify.<subdomain>.workers.dev"
 *   export AUTH_KEY="your-auth-key"
 *   npx tsx scripts/send-bulk.ts
 */

const WORKER_URL = process.env.WORKER_URL;
const AUTH_KEY = process.env.AUTH_KEY;

if (!WORKER_URL || !AUTH_KEY) {
  console.error('Missing WORKER_URL or AUTH_KEY environment variables');
  process.exit(1);
}

async function main() {
  console.log('Sending bulk emails to all subscribers...\n');

  const res = await fetch(`${WORKER_URL}/api/send-bulk`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${AUTH_KEY}`,
    },
  });

  const data = await res.json() as {
    ok: boolean;
    sent?: number;
    failed?: number;
    total?: number;
    error?: string;
  };

  if (!data.ok) {
    console.error('Failed:', data.error);
    process.exit(1);
  }

  console.log(`Done!`);
  console.log(`  Total subscribers: ${data.total}`);
  console.log(`  Sent:              ${data.sent}`);
  console.log(`  Failed:            ${data.failed}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
