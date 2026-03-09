"use server"
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { calculateAndAwardCoins } from '@/lib/coin-logic';
import { logTransaction } from '@/lib/transaction-service';

/**
 * Update balance when M-Pesa payment is confirmed
 */
export async function creditUserAccount(phone: string, amount: number) {
  const user = await prisma.user.findUnique({ where: { phoneNumber: phone } });
  if (!user) throw new Error("User not found for phone: " + phone);

  return await processMpesaDeposit(user.id, amount);
}

/**
 * Atomic transaction for depositing coins
 */
export async function processMpesaDeposit(userId: string, amount: number) {
  const { totalCoins, isFirstPurchase } = await calculateAndAwardCoins(userId, amount);

  await prisma.$transaction([
    // 1. Update Balance
    prisma.user.update({
      where: { id: userId },
      data: { coins: { increment: totalCoins } }
    }),
    // 2. Log History
    prisma.transaction.create({
      data: {
        userId,
        type: 'DEPOSIT',
        amount: totalCoins,
        description: isFirstPurchase ? "First Purchase Bonus Applied" : "Coin Top-up",
        kesAmount: amount
      }
    })
  ]);

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/billing');
  return { success: true, coinsAwarded: totalCoins };
}

/**
 * Deduct coins when a bot is deployed (Cost: 10 coins)
 */
export async function spendCoinsForDeployment(userId: string, botName: string) {
  const DEPLOY_COST = 10;
  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user || user.coins < DEPLOY_COST) {
    throw new Error("Insufficient coins. Please top up your account.");
  }

  await prisma.user.update({
    where: { id: userId },
    data: { coins: { decrement: DEPLOY_COST } }
  });

  // Log the spend
  await logTransaction(userId, {
    type: 'SPEND',
    amount: DEPLOY_COST,
    description: `Deploying Bot: ${botName}`
  });

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/billing');
  return { success: true };
}
