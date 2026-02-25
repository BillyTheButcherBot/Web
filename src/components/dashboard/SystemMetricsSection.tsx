'use client';

import { useState, useEffect } from 'react';
import { FaMicrochip, FaMemory, FaDatabase, FaServer } from 'react-icons/fa';

interface SystemStats {
  cpu: number;
  memory: { used: number; total: number };
  disk: { used: number; total: number };
}

export default function SystemMetricsSection() {
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/system-stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (e) {
        // Fallback mock data
        setStats({
          cpu: 15,
          memory: { used: 8.2 * 1024 * 1024 * 1024, total: 8 * 1024 * 1024 * 1024 },
          disk: { used: 38 * 1024 * 1024 * 1024, total: 460 * 1024 * 1024 * 1024 },
        });
      }
      setLoading(false);
    };

    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const getPercentage = (used: number, total: number) => Math.round((used / total) * 100);
  const getColor = (percent: number) => {
    if (percent < 50) return 'bg-green-500';
    if (percent < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  const formatGB = (bytes: number) => (bytes / 1024 / 1024 / 1024).toFixed(1);

  const cpuPercent = stats ? Math.round(stats.cpu) : 0;
  const memPercent = stats ? getPercentage(stats.memory.used, stats.memory.total) : 0;
  const diskPercent = stats ? getPercentage(stats.disk.used, stats.disk.total) : 0;

  if (loading) {
    return (
      <div className="rounded-sm border border-stroke bg-white p-6 shadow-default dark:border-strokedark dark:bg-boxdark">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-sm border border-stroke bg-white p-6 shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-black dark:text-white flex items-center gap-2">
          <FaServer className="text-purple-500" />
          System Metrics
        </h3>
        <span className="text-xs text-gray-500">Live (alle 5s)</span>
      </div>

      <div className="space-y-4">
        {/* CPU */}
        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-black dark:text-white">
              <FaMicrochip /> CPU
            </span>
            <span className="text-sm font-bold text-black dark:text-white">{cpuPercent}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${getColor(cpuPercent)}`}
              style={{ width: `${cpuPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Memory */}
        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-black dark:text-white">
              <FaMemory /> RAM
            </span>
            <span className="text-sm font-bold text-black dark:text-white">
              {stats ? `${formatGB(stats.memory.used)} / ${formatGB(stats.memory.total)} GB` : '--'}
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${getColor(memPercent)}`}
              style={{ width: `${memPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Disk */}
        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-black dark:text-white">
              <FaDatabase /> Speicher
            </span>
            <span className="text-sm font-bold text-black dark:text-white">
              {stats ? `${formatGB(stats.disk.used)} / ${formatGB(stats.disk.total)} GB` : '--'}
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${getColor(diskPercent)}`}
              style={{ width: `${diskPercent}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
