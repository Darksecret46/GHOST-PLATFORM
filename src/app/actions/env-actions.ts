"use server"
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function updateBotEnv(botId: string, envVars: Record<string, string>) {
  // In a real app, you would encrypt these values here before saving
  await prisma.bot.update({
    where: { id: botId },
    data: { envVars: envVars }
  });
  
  revalidatePath(`/dashboard/bot/${botId}`);
  revalidatePath(`/dashboard`);
  return { success: true };
}
