'use client';

import { FaCheckCircle, FaTimesCircle, FaExclamationTriangle, FaShieldAlt, FaSync, FaClock } from 'react-icons/fa';

interface UpdateItem {
  name: string;
  status: 'ok' | 'warning' | 'error';
  details?: string;
}

interface SecurityItem {
  name: string;
  status: 'secure' | 'warning' | 'danger';
  details?: string;
}

export default function UpdatesSecuritySection() {
  const updates: UpdateItem[] = [
    { name: 'Homebrew', status: 'ok', details: 'Aktuell' },
    { name: 'npm (global)', status: 'ok', details: '11.10.1' },
    { name: 'node@22', status: 'ok', details: '22.22.0_1' },
    { name: 'macOS', status: 'warning', details: '2 Updates verfügbar' },
  ];

  const security: SecurityItem[] = [
    { name: 'Firewall', status: 'secure', details: 'Aktiviert' },
    { name: 'Letzter Login', status: 'secure', details: 'Mo 23. Feb 21:45' },
    { name: 'OpenClaw', status: 'secure', details: 'Aktuell' },
    { name: 'Backups', status: 'warning', details: 'Nicht geprüft' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ok':
      case 'secure':
        return <FaCheckCircle className="text-green-500" />;
      case 'warning':
        return <FaExclamationTriangle className="text-yellow-500" />;
      case 'error':
      case 'danger':
        return <FaTimesCircle className="text-red-500" />;
      default:
        return <FaClock className="text-gray-500" />;
    }
  };

  return (
    <div className="rounded-sm border border-stroke bg-white p-6 shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-black dark:text-white flex items-center gap-2">
          <FaSync className="text-blue-500" />
          Updates & Security
        </h3>
      </div>

      {/* Updates */}
      <div className="mb-6">
        <h4 className="mb-3 text-sm font-medium text-gray-500">System Updates</h4>
        <div className="space-y-2">
          {updates.map((update, idx) => (
            <div key={idx} className="flex items-center justify-between rounded-lg bg-gray-50 p-3 dark:bg-[#1e1e2d]">
              <span className="text-sm font-medium text-black dark:text-white">{update.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{update.details}</span>
                {getStatusIcon(update.status)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div>
        <h4 className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-500">
          <FaShieldAlt className="text-green-500" />
          Security Status
        </h4>
        <div className="space-y-2">
          {security.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between rounded-lg bg-gray-50 p-3 dark:bg-[#1e1e2d]">
              <span className="text-sm font-medium text-black dark:text-white">{item.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{item.details}</span>
                {getStatusIcon(item.status)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
