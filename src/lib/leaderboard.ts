import { prisma } from '@/lib/prisma';

export async function getLeaderboardData() {
  const users = await prisma.user.findMany({
    take: 10,
    select: {
      id: true,
      email: true,
      _count: {
        select: { bots: { where: { status: 'RUNNING' } } }
      }
    },
    orderBy: {
      bots: { _count: 'desc' }
    }
  });

  return users.map(user => ({
    id: user.id,
    // Masks email for privacy: "ghost@mail.com" -> "gho***"
    displayName: user.email.split('@')[0].slice(0, 3) + "***",
    activeBots: user._count.bots
  }));
}
