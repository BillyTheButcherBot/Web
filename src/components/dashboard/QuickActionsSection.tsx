'use client';

import { useState } from 'react';
import { FaPowerOff, FaSync, FaShieldAlt, FaPlay, FaStop } from 'react-icons/fa';

interface QuickAction {
  id: string;
  label: string;
  icon: string;
  action: () => void;
  loading?: boolean;
}

export default function QuickActionsSection() {
  const [loading, setLoading] = useState<string | null>(null);

  const handleAction = async (actionId: string) => {
    setLoading(actionId);
    
    // Simulate action
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLoading(null);
    console.log(`Action ${actionId} triggered`);
  };

  const actions = [
    { id: 'start-dashboard', label: 'Dashboard Starten', icon: 'FaPlay' },
    { id: 'stop-dashboard', label: 'Dashboard Stoppen', icon: 'FaStop' },
    { id: 'run-update', label: 'Updates Prüfen', icon: 'FaSync' },
    { id: 'run-security', label: 'Security Scan', icon: 'FaShieldAlt' },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FaPlay': return <FaPlay />;
      case 'FaStop': return <FaStop />;
      case 'FaSync': return <FaSync />;
      case 'FaShieldAlt': return <FaShieldAlt />;
      default: return <FaPowerOff />;
    }
  };

  return (
    <div className="rounded-sm border border-stroke bg-white p-6 shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-black dark:text-white">
          Quick Actions
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => handleAction(action.id)}
            disabled={loading !== null}
            className={`flex items-center justify-center gap-2 rounded-lg p-3 font-medium transition-all ${
              loading === action.id
                ? 'cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-gray-700'
                : 'bg-gray-50 text-black hover:bg-gray-100 dark:bg-[#1e1e2d] dark:text-white dark:hover:bg-gray-700'
            }`}
          >
            {loading === action.id ? (
              <FaSync className="animate-spin" />
            ) : (
              getIcon(action.icon)
            )}
            <span className="text-sm">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
