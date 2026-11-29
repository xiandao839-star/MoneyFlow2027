import React from 'react';
import { Wallet, Sparkles, RefreshCw } from 'lucide-react';

interface HeaderProps {
  selectedMonth: string;
  onMonthChange: (month: string) => void;
  availableMonths: string[];
  onLoadSample: () => void;
  hasTransactions: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  selectedMonth,
  onMonthChange,
  availableMonths,
  onLoadSample,
  hasTransactions,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0b0f19]/90 backdrop-blur-md px-4 py-3">
      <div className="mx-auto max-w-lg flex items-center justify-between">
        {/* Logo & App Title */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 p-0.5 shadow-lg shadow-emerald-500/20">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
              <Wallet className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-base font-extrabold tracking-tight text-white">
                MoneyFlow <span className="text-emerald-400">2027</span>
              </h1>
              <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400">
                50/30/20
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">
              Quản Lý Chi Tiêu & Quỹ Tiết Kiệm
            </p>
          </div>
        </div>

        {/* Month Selector or Quick Sample Button */}
        <div className="flex items-center gap-2">
          {!hasTransactions ? (
            <button
              type="button"
              onClick={onLoadSample}
              className="flex items-center gap-1 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-3 py-1.5 text-xs font-bold text-slate-950 shadow-md shadow-emerald-500/20 active:scale-95 transition-all"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Dữ liệu mẫu</span>
            </button>
          ) : (
            <div className="relative">
              <select
                value={selectedMonth}
                onChange={(e) => onMonthChange(e.target.value)}
                aria-label="Chọn kỳ chi tiêu"
                className="appearance-none rounded-xl border border-slate-700/80 bg-slate-900/90 py-1.5 pl-3 pr-7 text-xs font-semibold text-slate-200 shadow-sm focus:border-emerald-500 focus:outline-none"
              >
                <option value="all">Toàn bộ thời gian</option>
                {availableMonths.map((m) => {
                  const parts = m.split('-');
                  const label = parts.length === 2 ? `Tháng ${parts[1]}/${parts[0]}` : m;
                  return (
                    <option key={m} value={m}>
                      {label}
                    </option>
                  );
                })}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-slate-400">
                <RefreshCw className="h-3 w-3" />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
