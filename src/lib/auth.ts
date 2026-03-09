import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';

export async function getSession() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('ghost_session')?.value;
  return userId || null;
}

export async function getCurrentUser() {
  const userId = await getSession();
  
  if (!userId) return null;

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        bots: true,
        transactions: { orderBy: { createdAt: 'desc' }, take: 10 }
      }
    });
    return user;
  } catch (error) {
    console.error("Auth Error:", error);
    return null;
  }
}

export async function auth() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/auth/login');
  }
  return user;
}
