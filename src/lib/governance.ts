import Docker from 'dockerode';
import { prisma } from '@/lib/prisma';
import { logTransaction } from '@/lib/transaction-service';

// Connect to Docker (Windows pipe or Linux socket)
const docker = process.platform === 'win32' 
  ? new Docker({ socketPath: '//./pipe/docker_engine' })
  : new Docker({ socketPath: '/var/run/docker.sock' });

const MAX_RAM_MB = 256;
const COINS_PER_BOT_PER_24H = 5;
const HOURLY_COST = COINS_PER_BOT_PER_24H / 24; // ~0.2083 coins/hour

/**
 * 1. MEMORY WATCHDOG
 * Checks all active containers. If usage > 256MB, restart them.
 */
export async function runMemoryWatchdog() {
  console.log("👻 GHOST.GOVERNANCE: Running Memory Watchdog...");
  
  const bots = await prisma.bot.findMany({
    where: { status: 'RUNNING', containerId: { not: null } }
  });

  for (const bot of bots) {
    try {
      if (!bot.containerId) continue;
      const container = docker.getContainer(bot.containerId);
      const stats = await container.stats({ stream: false }) as { memory_stats: { usage: number } };
      
      const memoryUsageMB = stats.memory_stats.usage / 1024 / 1024;

      if (memoryUsageMB > MAX_RAM_MB) {
        console.log(`⚠️  [${bot.name}] High Memory (${memoryUsageMB.toFixed(1)}MB). Restarting...`);
        await container.restart();
        console.log(`✅ [${bot.name}] Restarted successfully.`);
      }
    } catch (error) {
      console.error(`❌ [${bot.name}] Error checking memory:`, error);
      // If container is gone, update DB
      await prisma.bot.update({
        where: { id: bot.id },
        data: { status: 'OFFLINE', containerId: null }
      });
    }
  }
}

/**
 * 2. BILLING ENGINE
 * Runs hourly. Deducts coins for currently active bots.
 * Stops bots if coins are insufficient.
 */
export async function runBillingCycle() {
  console.log("💰 GHOST.GOVERNANCE: Running Hourly Billing...");

  const users = await prisma.user.findMany({
    include: { bots: { where: { status: 'RUNNING' } } }
  });

  for (const user of users) {
    const activeBotCount = user.bots.length;
    if (activeBotCount === 0) continue;

    const costForHour = activeBotCount * HOURLY_COST;

    if (user.coins < costForHour) {
      // INSUFFICIENT FUNDS: STOP ALL BOTS
      console.log(`⛔ [${user.email}] Insufficient funds. Stopping ${activeBotCount} bots.`);
      for (const bot of user.bots) {
        if (bot.containerId) {
          try {
            const container = docker.getContainer(bot.containerId);
            await container.stop();
          } catch { /* ignore docker errors */ }
        }
        await prisma.bot.update({
          where: { id: bot.id },
          data: { status: 'OFFLINE', containerId: null }
        });
      }
      
      await logTransaction(user.id, {
        type: 'SPEND',
        amount: 0,
        description: `SYSTEM: Stopped ${activeBotCount} bots due to low balance.`
      });

    } else {
      // DEDUCT COINS
      await prisma.user.update({
        where: { id: user.id },
        data: { coins: { decrement: costForHour } }
      });

      // Optional: Log every hour? Or just silently deduct to avoid spamming logs?
      // Let's log it for now so you can see it working.
      console.log(`💸 [${user.email}] Deducted ${costForHour.toFixed(4)} coins for ${activeBotCount} active bots.`);
    }
  }
}
