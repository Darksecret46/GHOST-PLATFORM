import { prisma } from '@/lib/prisma';

/**
 * Updated Tiers: 35(50), 40(70), 50(90), 60(120), 110(220)
 * Includes First-Time +10 Bonus Logic.
 */
export async function calculateAndAwardCoins(userId: string, amountPaid: number) {
  // Check if this is the user's first time buying coins
  const previousTransactions = await prisma.transaction.findFirst({
    where: { userId, type: 'DEPOSIT' }
  });

  const isFirstPurchase = !previousTransactions;
  let totalCoins = 0;
  let remaining = amountPaid;

  // FIXED TIERS
  if (amountPaid === 35) totalCoins = 50;
  else if (amountPaid === 40) totalCoins = 70;
  else if (amountPaid === 50) totalCoins = 90;
  else {
    // 110 KES CYCLE (220 coins)
    const cycles110 = Math.floor(remaining / 110);
    totalCoins += cycles110 * 220;
    remaining %= 110;

    // 60 KES CYCLE (120 coins)
    const cycles60 = Math.floor(remaining / 60);
    totalCoins += cycles60 * 120;
    remaining %= 60;

    // LEFTOVER
    if (remaining >= 35) totalCoins += 50;
  }

  // FIRST TIME BONUS (+10 Coins)
  if (isFirstPurchase && totalCoins > 0) {
    totalCoins += 10;
  }

  return { totalCoins, isFirstPurchase };
}

// Legacy support for other parts of the app if needed
export function calculateCoins(amountPaid: number): number {
    // Note: This is now less accurate than calculateAndAwardCoins because it lacks the DB check for first purchase
    if (amountPaid === 35) return 50;
    if (amountPaid === 40) return 70;
    if (amountPaid === 50) return 90;
    
    let totalCoins = 0;
    let remaining = amountPaid;
    const cycles110 = Math.floor(remaining / 110);
    totalCoins += cycles110 * 220;
    remaining %= 110;
    const cycles60 = Math.floor(remaining / 60);
    totalCoins += cycles60 * 120;
    remaining %= 60;
    if (remaining >= 35) totalCoins += 50;
    
    return totalCoins;
}
