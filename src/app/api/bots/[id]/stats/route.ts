import Docker from 'dockerode';
import { NextResponse } from 'next/server';

const docker = process.platform === 'win32' 
  ? new Docker({ socketPath: '//./pipe/docker_engine' })
  : new Docker({ socketPath: '/var/run/docker.sock' });

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const container = docker.getContainer(id);

  try {
    const stats = await container.stats({ stream: false });
    
    // Simple CPU calculation
    const cpuDelta = stats.cpu_stats.cpu_usage.total_usage - stats.precpu_stats.cpu_usage.total_usage;
    const systemDelta = stats.cpu_stats.system_cpu_usage - stats.precpu_stats.system_cpu_usage;
    const cpuUsage = systemDelta > 0 ? ((cpuDelta / systemDelta) * stats.cpu_stats.online_cpus * 100).toFixed(1) : "0.0";

    // Memory calculation
    const memUsage = stats.memory_stats.usage / 1024 / 1024; // MB
    const memLimit = stats.memory_stats.limit / 1024 / 1024; // MB

    return NextResponse.json({
      cpu: `${cpuUsage}%`,
      ram: `${memUsage.toFixed(1)}MB / ${memLimit.toFixed(0)}MB`
    });
  } catch (error) {
    console.error("Stats Error:", error);
    return NextResponse.json({ cpu: 'N/A', ram: 'N/A' }, { status: 500 });
  }
}
