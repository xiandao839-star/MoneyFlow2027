import React from 'react';
import { LayoutDashboard, ReceiptText, Target, Settings, Plus } from 'lucide-react';
import { ActiveTab } from '../types/finance';

interface BottomNavProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onOpenQuickAdd: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  onOpenQuickAdd,
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800/80 bg-[#0b0f19]/95 backdrop-blur-xl pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-lg flex items-center justify-around px-2 pt-2">
        {/* Tab 1: Tổng Quan */}
        <button
          type="button"
          onClick={() => onTabChange('dashboard')}
          className={`flex flex-1 flex-col items-center gap-1 py-1 text-center transition-all ${
            activeTab === 'dashboard'
              ? 'text-emerald-400 font-extrabold'
              : 'text-slate-400 hover:text-slate-200 font-medium'
          }`}
        >
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-xl transition-all ${
              activeTab === 'dashboard' ? 'bg-emerald-500/20 text-emerald-400' : ''
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
          </div>
          <span className="text-[10px]">Tổng Quan</span>
        </button>

        {/* Tab 2: Sổ Giao Dịch */}
        <button
          type="button"
          onClick={() => onTabChange('transactions')}
          className={`flex flex-1 flex-col items-center gap-1 py-1 text-center transition-all ${
            activeTab === 'transactions'
              ? 'text-emerald-400 font-extrabold'
              : 'text-slate-400 hover:text-slate-200 font-medium'
          }`}
        >
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-xl transition-all ${
              activeTab === 'transactions' ? 'bg-emerald-500/20 text-emerald-400' : ''
            }`}
          >
            <ReceiptText className="h-4 w-4" />
          </div>
          <span className="text-[10px]">Giao Dịch</span>
        </button>

        {/* CENTER FLOATING QUICK ADD BUTTON */}
        <div className="relative -top-5 flex flex-col items-center px-2">
          <button
            type="button"
            onClick={onOpenQuickAdd}
            aria-label="Thêm giao dịch mới"
            className="flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-400 text-slate-950 shadow-xl shadow-emerald-500/40 active:scale-95 transition-all ring-4 ring-[#0b0f19]"
          >
            <Plus className="h-7 w-7 stroke-[2.8]" />
          </button>
          <span className="text-[9px] font-black text-emerald-400 mt-1">Ghi Chép</span>
        </div>

        {/* Tab 3: Mục Tiêu 2027 */}
        <button
          type="button"
          onClick={() => onTabChange('goals')}
          className={`flex flex-1 flex-col items-center gap-1 py-1 text-center transition-all ${
            activeTab === 'goals'
              ? 'text-emerald-400 font-extrabold'
              : 'text-slate-400 hover:text-slate-200 font-medium'
          }`}
        >
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-xl transition-all ${
              activeTab === 'goals' ? 'bg-emerald-500/20 text-emerald-400' : ''
            }`}
          >
            <Target className="h-4 w-4" />
          </div>
          <span className="text-[10px]">Mục Tiêu</span>
        </button>

        {/* Tab 4: Cài Đặt / Dữ Liệu */}
        <button
          type="button"
          onClick={() => onTabChange('settings')}
          className={`flex flex-1 flex-col items-center gap-1 py-1 text-center transition-all ${
            activeTab === 'settings'
              ? 'text-emerald-400 font-extrabold'
              : 'text-slate-400 hover:text-slate-200 font-medium'
          }`}
        >
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-xl transition-all ${
              activeTab === 'settings' ? 'bg-emerald-500/20 text-emerald-400' : ''
            }`}
          >
            <Settings className="h-4 w-4" />
          </div>
          <span className="text-[10px]">Dữ Liệu</span>
        </button>
      </div>
    </div>
  );
};
