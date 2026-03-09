import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { handleBotLifecycle } from '@/app/hosting-engine';
import { prisma } from '@/lib/prisma';

const WEBHOOK_SECRET = process.env.GITHUB_WEBHOOK_SECRET;

export async function POST(req: Request) {
  try {
    const payload = await req.text();
    const signature = req.headers.get('x-hub-signature-256');

    // Verification
    if (WEBHOOK_SECRET) {
      const hmac = crypto.createHmac('sha256', WEBHOOK_SECRET);
      const digest = `sha256=${hmac.update(payload).digest('hex')}`;
      if (signature !== digest) {
        return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
      }
    }

    const data = JSON.parse(payload);
    const repoFullName = data.repository?.full_name;

    if (!repoFullName) return NextResponse.json({ message: 'No repo info' });

    const bot = await prisma.bot.findFirst({
      where: { githubRepo: repoFullName }
    });

    if (bot) {
      console.log(`Auto-deploying: ${bot.name} from ${repoFullName}`);
      // Simple redeploy: Stop then Start
      try {
        await handleBotLifecycle(bot.id, 'STOP');
      } catch { /* might already be stopped */ }
      
      await handleBotLifecycle(bot.id, 'START');

      return NextResponse.json({ message: 'Deployment triggered' });
    }

    return NextResponse.json({ message: 'No matching bot found' }, { status: 200 });
  } catch (error) {
    console.error("Webhook Error:", error);
    return NextResponse.json({ error: 'Internal Error' }, { status: 500 });
  }
}
