import { NextResponse } from 'next/server';
import Docker from 'dockerode';
import os from 'os';
import { prisma } from '@/lib/prisma';

const docker = process.platform === 'win32' 
  ? new Docker({ socketPath: '//./pipe/docker_engine' })
  : new Docker({ socketPath: '/var/run/docker.sock' });

export async function GET() {
  try {
    // 1. Check Docker Daemon
    let dockerStatus = "DOWN";
    let runningContainers = 0;
    try {
        const dockerInfo = await docker.info();
        dockerStatus = dockerInfo ? "OPERATIONAL" : "DOWN";
        runningContainers = dockerInfo.ContainersRunning || 0;
    } catch {
        console.error("Docker Check Failed");
    }

    // 2. Check Database (Prisma)
    let dbStatus = "DOWN";
    try {
      await prisma.$queryRaw`SELECT 1`;
      dbStatus = "OPERATIONAL";
    } catch { dbStatus = "DEGRADED"; }

    // 3. Hardware Stats (VPS/Local)
    const freeMem = os.freemem() / 1024 / 1024 / 1024; // GB
    const totalMem = os.totalmem() / 1024 / 1024 / 1024; // GB
    const ramUsage = (((totalMem - freeMem) / totalMem) * 100).toFixed(1);
    
    const cpuLoad = (os.loadavg()[0] * 10).toFixed(1); // Approximate load as %

    return NextResponse.json({
      status: "ONLINE",
      timestamp: new Date().toISOString(),
      systems: {
        docker: { status: dockerStatus, containers: runningContainers },
        database: { status: dbStatus },
        network: { status: "OPERATIONAL" }
      },
      hardware: {
        cpuLoad: `${cpuLoad}%`,
        ramUsage: `${ramUsage}%`,
        uptime: `${(os.uptime() / 3600).toFixed(1)} hours`
      }
    });
  } catch (error) {
    console.error("System Status API Error:", error);
    return NextResponse.json({ status: "CRITICAL_FAILURE" }, { status: 500 });
  }
}
