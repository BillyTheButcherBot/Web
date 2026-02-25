import { NextResponse } from 'next/server';
import os from 'os';

export async function GET() {
  try {
    const cpus = os.cpus();
    const totalMem = os.totalmem();
    const freeMem = os.freemem();
    const usedMem = totalMem - freeMem;

    // Calculate average CPU usage
    let totalIdle = 0;
    let totalTick = 0;
    for (const cpu of cpus) {
      const times = cpu.times as Record<string, number>;
      for (const type of Object.keys(times)) {
        totalTick += times[type];
      }
      totalIdle += times.idle || 0;
    }
    const cpuPercent = totalTick > 0 ? Math.round((1 - totalIdle / totalTick) * 100) : 0;

    // Mock disk info (macOS)
    const diskTotal = 460 * 1024 * 1024 * 1024;
    const diskUsed = 38 * 1024 * 1024 * 1024;

    return NextResponse.json({
      cpu: cpuPercent,
      memory: {
        used: usedMem,
        total: totalMem,
      },
      disk: {
        used: diskUsed,
        total: diskTotal,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
