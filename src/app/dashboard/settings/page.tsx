import { prisma } from "@/lib/prisma";
import SettingsClient from "./settings-client";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function SettingsPage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('ghost_session')?.value;

  if (!userId) {
    redirect('/auth/login');
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
        transactions: { take: 3, orderBy: { createdAt: 'desc' } }
    }
  });

  if (!user) {
    // If the session exists but user is not in DB (e.g. DB reset), clear session and redirect
    (await cookies()).delete('ghost_session');
    redirect('/auth/login');
  }

  return <SettingsClient user={user} />;
}
