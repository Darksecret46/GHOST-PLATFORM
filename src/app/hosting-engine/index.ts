import Docker from 'dockerode';
import { prisma } from '@/lib/prisma';

const docker = process.platform === 'win32' 
  ? new Docker({ socketPath: '//./pipe/docker_engine' })
  : new Docker({ socketPath: '/var/run/docker.sock' });

export async function handleBotLifecycle(botId: string, action: 'START' | 'STOP') {
  const bot = await prisma.bot.findUnique({ where: { id: botId } });
  if (!bot) throw new Error("Bot not found");

  try {
    if (action === 'START') {
      const envVars = bot.envVars as Record<string, string>;
      const formattedEnv = Object.entries(envVars || {}).map(([k, v]) => `${k}=${v}`);

      const container = await docker.createContainer({
        Image: 'node:18-alpine',
        Cmd: ['node', '-e', 'console.log("Bot starting..."); setInterval(() => { console.log("Heartbeat " + new Date().toISOString()); }, 5000);'],
        Env: formattedEnv,
        HostConfig: { 
          Memory: 512 * 1024 * 1024,
          RestartPolicy: { Name: 'always' } // Ensure bot restarts on crash or system reboot
        }
      });
      
      await container.start();
      
      await prisma.bot.update({
        where: { id: botId },
        data: { containerId: container.id, status: "RUNNING" }
      });
    } else {
      if (bot.containerId) {
        try {
          const container = docker.getContainer(bot.containerId);
          await container.stop();
          await container.remove();
        } catch (e) {
          console.error("Error stopping container:", e);
        }
      }
      
      await prisma.bot.update({
        where: { id: botId },
        data: { containerId: null, status: "OFFLINE" }
      });
    }
  } catch (error) {
    console.error(`Bot Lifecycle Error (${action}):`, error);
    await prisma.bot.update({
      where: { id: botId },
      data: { status: "CRASHED" }
    });
    throw error;
  }
}
