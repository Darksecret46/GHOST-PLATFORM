import { prisma } from '@/lib/prisma';

export async function logTransaction(userId: string, data: {
  type: 'DEPOSIT' | 'SPEND',
  amount: number,
  kesAmount?: number,
  description: string
}) {
  return await prisma.transaction.create({
    data: {
      userId,
      type: data.type,
      amount: data.amount,
      kesAmount: data.kesAmount,
      description: data.description,
    }
  });
}
