"use server"
import { handleBotLifecycle } from "@/app/hosting-engine";
import { revalidatePath } from "next/cache";
import { spendCoinsForDeployment } from "./coin-actions";
import { prisma } from "@/lib/prisma";

export async function toggleBot(botId: string, action: 'START' | 'STOP') {
  try {
    const bot = await prisma.bot.findUnique({ where: { id: botId } });
    if (!bot) throw new Error("Bot not found");

    if (action === 'START') {
      // Cost: 10 coins per deployment
      await spendCoinsForDeployment(bot.userId, bot.name);
    }

    await handleBotLifecycle(botId, action);
    revalidatePath('/dashboard');
    revalidatePath('/dashboard/instances');
    revalidatePath(`/dashboard/apps/${botId}`);
    return { success: true };
  } catch (error: unknown) {
    console.error("Action Toggle Bot Failed:", error);
    return { success: false, error: (error as Error).message || "Failed to toggle bot" };
  }
}

export async function createBot(data: {
  name: string;
  userId: string;
  deploymentMethod: string;
  githubRepo?: string;
  sessionId?: string;
}) {
  try {
    const bot = await prisma.bot.create({
      data: {
        name: data.name,
        userId: data.userId,
        deploymentMethod: data.deploymentMethod,
        githubRepo: data.githubRepo,
        sessionId: data.sessionId,
        status: 'OFFLINE',
        envVars: {}
      }
    });

    revalidatePath('/dashboard');
    revalidatePath('/dashboard/instances');
    return { success: true, bot };
  } catch (error: unknown) {
    console.error("Create Bot Failed:", error);
    return { success: false, error: "Failed to create bot instance" };
  }
}
