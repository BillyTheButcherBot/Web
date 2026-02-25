'use client';

import { useState, useEffect } from 'react';
import { FaCheckCircle, FaCircle, FaClock } from 'react-icons/fa';

interface Task {
  id: string;
  title: string;
  status: 'open' | 'done';
  createdAt: string;
}

export default function TasksSection() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load from todo.md or use mock data
    setTasks([
      { id: '1', title: 'Dashboard Template wählen', status: 'done', createdAt: '24.02.2026' },
      { id: '2', title: 'Dashboard extern zugänglich machen', status: 'open', createdAt: '24.02.2026' },
      { id: '3', title: 'Login für uns beide einrichten', status: 'open', createdAt: '24.02.2026' },
      { id: '4', title: 'Weekly Deep Scan durchführen', status: 'open', createdAt: '24.02.2026' },
      { id: '5', title: 'Crypto Section einrichten', status: 'done', createdAt: '24.02.2026' },
    ]);
    setLoading(false);
  }, []);

  const openTasks = tasks.filter(t => t.status === 'open');
  const doneTasks = tasks.filter(t => t.status === 'done');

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
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-black dark:text-white flex items-center gap-2">
          <FaClock className="text-blue-500" />
          Tasks & Todos
        </h3>
        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-500">
          {openTasks.length} offen
        </span>
      </div>

      {/* Open Tasks */}
      <div className="mb-4">
        <h4 className="mb-3 text-sm font-medium text-gray-500">Offene Tasks</h4>
        <div className="space-y-2">
          {openTasks.map((task) => (
            <div key={task.id} className="flex items-center gap-3 rounded-lg bg-gray-50 p-3 dark:bg-[#1e1e2d]">
              <FaCircle className="text-gray-400" size={12} />
              <span className="text-sm text-black dark:text-white">{task.title}</span>
            </div>
          ))}
          {openTasks.length === 0 && (
            <p className="text-sm text-gray-500">Keine offenen Tasks</p>
          )}
        </div>
      </div>

      {/* Done Tasks */}
      <div>
        <h4 className="mb-3 text-sm font-medium text-gray-500">Erledigt</h4>
        <div className="space-y-2">
          {doneTasks.map((task) => (
            <div key={task.id} className="flex items-center gap-3 rounded-lg bg-gray-50 p-3 dark:bg-[#1e1e2d]">
              <FaCheckCircle className="text-green-500" size={14} />
              <span className="text-sm text-gray-500 line-through">{task.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
