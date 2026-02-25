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
      for (const type in cpu.times) {
        totalTick += cpu.times[type];
      }
      totalIdle += cpu.times.idle;
    }
    const cpuPercent = Math.round((1 - totalIdle / totalTick) * 100);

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
