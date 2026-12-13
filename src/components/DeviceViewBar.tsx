import React from 'react';
import { Smartphone, Tablet, Monitor } from 'lucide-react';

export type DeviceViewMode = 'full' | 'tablet' | 'phone';

interface DeviceViewBarProps {
  deviceView: DeviceViewMode;
  onChange: (mode: DeviceViewMode) => void;
}

export const DeviceViewBar: React.FC<DeviceViewBarProps> = ({
  deviceView,
  onChange,
}) => {
  const options: {
    id: DeviceViewMode;
    label: string;
    sizeLabel: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'phone',
      label: 'Phone',
      sizeLabel: '390px',
      icon: <Smartphone className="w-3.5 h-3.5" />,
    },
    {
      id: 'tablet',
      label: 'Tablet',
      sizeLabel: '768px',
      icon: <Tablet className="w-3.5 h-3.5" />,
    },
    {
      id: 'full',
      label: 'Full',
      sizeLabel: 'Auto',
      icon: <Monitor className="w-3.5 h-3.5" />,
    },
  ];

  const activeDimensions =
    deviceView === 'phone'
      ? '390px Mobile Frame'
      : deviceView === 'tablet'
      ? '768px Tablet Frame'
      : 'Responsive Desktop';

  return (
    <div
      role="region"
      aria-label="Device View Toggle Bar"
      className="border-b border-slate-800/80 bg-[#070a12] px-4 sm:px-6 py-2"
    >
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="font-medium text-slate-300">Device View</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-slate-400">
            {activeDimensions}
          </span>
        </div>

        <div
          role="group"
          aria-label="Select device viewport"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800"
        >
          {options.map((opt) => {
            const isActive = deviceView === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChange(opt.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-cyan-400 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {opt.icon}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
