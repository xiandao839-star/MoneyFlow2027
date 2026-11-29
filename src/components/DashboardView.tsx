import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  PiggyBank,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  Plus,
  PlusCircle,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { FinancialSummary, Transaction, SavingsGoal, JarType } from '../types/finance';
import { formatVND, formatRelativeDate } from '../utils/formatters';

interface DashboardViewProps {
  summary: FinancialSummary;
  recentTransactions: Transaction[];
  goals: SavingsGoal[];
  onOpenQuickAdd: (defaultJar?: JarType) => void;
  onNavigateTab: (tab: 'transactions' | 'goals' | 'settings') => void;
  onOpenQuickDeposit: (goal: SavingsGoal) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  summary,
  recentTransactions,
  goals,
  onOpenQuickAdd,
  onNavigateTab,
  onOpenQuickDeposit,
}) => {
  const [showJarGuide, setShowJarGuide] = React.useState(false);

  // Lời khuyên động viên tài chính dựa trên Tỷ Lệ Tiết Kiệm
  const getSavingsAdvice = (rate: number) => {
    if (summary.totalIncome === 0) {
      return 'Bắt đầu bằng cách nhập thu nhập đầu tiên (Lương, Thưởng...) để tự động phân bổ 3 hũ tiền nhé!';
    }
    if (rate >= 30) {
      return '🎉 Đỉnh cao kỷ luật! Bạn đang giữ tỷ lệ tiết kiệm rất cao cho các mục tiêu 2027.';
    }
    if (rate >= 20) {
      return '✨ Xuất sắc! Đã đạt chuẩn tỷ lệ tiết kiệm vàng 20% theo quy tắc 50/30/20.';
    }
    if (rate >= 10) {
      return '⚡ Khá tốt! Cố gắng tiết chế thêm một chút ở Hũ cá nhân để chạm mốc 20% nhé.';
    }
    return '⚠️ Cần lưu ý! Tỷ lệ tiết kiệm đang thấp, hãy rà soát lại các khoản chi cá nhân phát sinh.';
  };

  return (
    <div className="space-y-4 pb-24">
      {/* === 1. HERO CARD: TỔNG QUAN TÀI CHÍNH === */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/90 via-slate-900/60 to-slate-950 p-5 shadow-2xl backdrop-blur-xl">
        {/* Decorative background glow */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-12 -bottom-12 h-44 w-44 rounded-full bg-teal-500/10 blur-3xl" />

        {/* Số dư còn lại */}
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Số Dư Khả Dụng Còn Lại
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                summary.balance >= 0
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}
            >
              {summary.balance >= 0 ? (
                <>
                  <CheckCircle2 className="h-3 w-3" /> Tài chính ổn định
                </>
              ) : (
                <>
                  <AlertTriangle className="h-3 w-3" /> Cảnh báo thâm hụt
                </>
              )}
            </span>
          </div>

          <div className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
            {formatVND(summary.balance)}
          </div>

          {/* 2 cột Tổng Thu - Tổng Chi */}
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-3">
            {/* Tổng Thu */}
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-2.5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20">
                  <TrendingUp className="h-3 w-3" />
                </div>
                <span>Tổng Thu Nhập</span>
              </div>
              <div className="mt-1 text-base font-extrabold text-emerald-300">
                +{formatVND(summary.totalIncome)}
              </div>
            </div>

            {/* Tổng Chi */}
            <div className="rounded-2xl border border-rose-500/20 bg-rose-950/20 p-2.5">
              <div className="flex items-center gap-1.5 text-xs text-rose-400 font-semibold">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-500/20">
                  <TrendingDown className="h-3 w-3" />
                </div>
                <span>Tổng Chi Tiêu</span>
              </div>
              <div className="mt-1 text-base font-extrabold text-rose-300">
                -{formatVND(summary.totalExpense)}
              </div>
            </div>
          </div>

          {/* Thanh Tiến Độ Tỷ Lệ Tiết Kiệm */}
          <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="flex items-center gap-1.5 text-slate-300">
                <PiggyBank className="h-4 w-4 text-emerald-400" />
                Tỷ lệ tiết kiệm & tích lũy
              </span>
              <span
                className={`text-sm font-black ${
                  summary.savingsRate >= 20 ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {summary.savingsRate}%
              </span>
            </div>

            {/* Thanh tiến độ */}
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  summary.savingsRate >= 20
                    ? 'bg-gradient-to-r from-teal-400 to-emerald-400 shadow-sm shadow-emerald-400/50'
                    : 'bg-gradient-to-r from-amber-500 to-orange-400'
                }`}
                style={{ width: `${Math.min(100, Math.max(0, summary.savingsRate))}%` }}
              />
            </div>

            <p className="mt-2 text-[11px] text-slate-400 leading-relaxed font-medium">
              {getSavingsAdvice(summary.savingsRate)}
            </p>
          </div>
        </div>
      </div>

      {/* === 2. PHÂN BỔ 3 HŨ TIỀN (50/30/20) === */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div>
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-200">
              Phân Bổ 3 Hũ Tiền (50 - 30 - 20)
            </h2>
            <p className="text-[11px] text-slate-400">
              Hạn mức tính tự động theo Tổng Thu Nhập
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowJarGuide(!showJarGuide)}
            className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 px-2 py-1 text-[11px] font-semibold text-slate-300 hover:text-white"
          >
            <HelpCircle className="h-3.5 w-3.5 text-teal-400" />
            <span>{showJarGuide ? 'Ẩn giải thích' : 'Quy tắc 50/30/20'}</span>
          </button>
        </div>

        {/* Giải thích quy tắc khi người dùng bấm */}
        {showJarGuide && (
          <div className="rounded-2xl border border-teal-500/30 bg-teal-950/20 p-3.5 text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-teal-300">
              <Sparkles className="h-4 w-4" />
              Quy tắc quản lý tài chính chuẩn quốc tế:
            </div>
            <ul className="space-y-1 text-[11px] text-slate-300 leading-relaxed list-disc list-inside">
              <li>
                <strong className="text-cyan-400">50% Thiết yếu:</strong> Tiền phòng, điện nước, ăn uống cơ bản, xăng xe, y tế (chi vượt sẽ báo đỏ).
              </li>
              <li>
                <strong className="text-purple-400">30% Cá nhân:</strong> Cà phê, xem phim, mua sắm quần áo, giải trí, sở thích.
              </li>
              <li>
                <strong className="text-emerald-400">20% Tiết kiệm:</strong> Quỹ khẩn cấp, mua vàng, tích lũy mục tiêu dài hạn 2027.
              </li>
            </ul>
          </div>
        )}

        {/* Danh sách 3 thẻ Hũ */}
        <div className="grid grid-cols-1 gap-3">
          {/* HŨ 1: THIẾT YẾU (50%) */}
          <div
            className={`rounded-2xl border p-4 transition-all ${
              summary.jars.necessity.status === 'danger'
                ? 'border-rose-500/50 bg-rose-950/20 shadow-md shadow-rose-950/40'
                : summary.jars.necessity.status === 'warning'
                ? 'border-amber-500/40 bg-amber-950/15'
                : 'border-slate-800 bg-slate-900/60'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-xl">
                  🛒
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-extrabold text-white">
                      Sinh Hoạt Thiết Yếu
                    </h3>
                    <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 text-[10px] font-bold text-cyan-300">
                      50% Thu
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Phòng trọ, điện nước, ăn uống, xăng
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${
                  summary.jars.necessity.status === 'danger'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    : summary.jars.necessity.status === 'warning'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                }`}
              >
                {summary.jars.necessity.status === 'danger'
                  ? 'Bội chi!'
                  : summary.jars.necessity.status === 'warning'
                  ? 'Sắp chạm trần'
                  : 'An toàn'}
              </span>
            </div>

            {/* Chi tiết số tiền */}
            <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-950/50 p-2.5 text-center text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">Hạn mức 50%</span>
                <span className="font-bold text-slate-200">
                  {formatVND(summary.jars.necessity.budget)}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">Thực tế đã chi</span>
                <span
                  className={`font-extrabold ${
                    summary.jars.necessity.status === 'danger'
                      ? 'text-rose-400'
                      : 'text-slate-200'
                  }`}
                >
                  {formatVND(summary.jars.necessity.spent)}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">
                  {summary.jars.necessity.spent > summary.jars.necessity.budget
                    ? 'Vượt hạn mức'
                    : 'Còn lại'}
                </span>
                <span
                  className={`font-bold ${
                    summary.jars.necessity.spent > summary.jars.necessity.budget
                      ? 'text-rose-400'
                      : 'text-emerald-400'
                  }`}
                >
                  {summary.jars.necessity.spent > summary.jars.necessity.budget
                    ? `+${formatVND(
                        summary.jars.necessity.spent - summary.jars.necessity.budget
                      )}`
                    : formatVND(summary.jars.necessity.remaining)}
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-2.5">
              <div className="flex justify-between text-[10px] font-semibold text-slate-400 mb-1">
                <span>Đã dùng: {summary.jars.necessity.usageRatio}%</span>
                <span>Hạn mức gợi ý: 50% thu nhập</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    summary.jars.necessity.status === 'danger'
                      ? 'bg-rose-500'
                      : summary.jars.necessity.status === 'warning'
                      ? 'bg-amber-400'
                      : 'bg-cyan-400'
                  }`}
                  style={{
                    width: `${Math.min(100, summary.jars.necessity.usageRatio)}%`,
                  }}
                />
              </div>
            </div>

            {/* Quick add for this jar */}
            <div className="mt-2.5 flex justify-end">
              <button
                type="button"
                onClick={() => onOpenQuickAdd('necessity')}
                className="flex items-center gap-1 text-[11px] font-bold text-cyan-400 hover:text-cyan-300"
              >
                <Plus className="h-3 w-3" /> Ghi chi tiêu thiết yếu
              </button>
            </div>
          </div>

          {/* HŨ 2: CÁ NHÂN (30%) */}
          <div
            className={`rounded-2xl border p-4 transition-all ${
              summary.jars.personal.status === 'danger'
                ? 'border-rose-500/50 bg-rose-950/20 shadow-md shadow-rose-950/40'
                : summary.jars.personal.status === 'warning'
                ? 'border-amber-500/40 bg-amber-950/15'
                : 'border-slate-800 bg-slate-900/60'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-xl">
                  ☕
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-extrabold text-white">
                      Chi Tiêu Cá Nhân
                    </h3>
                    <span className="rounded bg-purple-500/20 px-1.5 py-0.5 text-[10px] font-bold text-purple-300">
                      30% Thu
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Cà phê, mua sắm, giải trí, sở thích
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${
                  summary.jars.personal.status === 'danger'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    : summary.jars.personal.status === 'warning'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                }`}
              >
                {summary.jars.personal.status === 'danger'
                  ? 'Bội chi!'
                  : summary.jars.personal.status === 'warning'
                  ? 'Sắp chạm trần'
                  : 'An toàn'}
              </span>
            </div>

            {/* Chi tiết số tiền */}
            <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-950/50 p-2.5 text-center text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">Hạn mức 30%</span>
                <span className="font-bold text-slate-200">
                  {formatVND(summary.jars.personal.budget)}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">Thực tế đã chi</span>
                <span
                  className={`font-extrabold ${
                    summary.jars.personal.status === 'danger'
                      ? 'text-rose-400'
                      : 'text-slate-200'
                  }`}
                >
                  {formatVND(summary.jars.personal.spent)}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">
                  {summary.jars.personal.spent > summary.jars.personal.budget
                    ? 'Vượt hạn mức'
                    : 'Còn lại'}
                </span>
                <span
                  className={`font-bold ${
                    summary.jars.personal.spent > summary.jars.personal.budget
                      ? 'text-rose-400'
                      : 'text-emerald-400'
                  }`}
                >
                  {summary.jars.personal.spent > summary.jars.personal.budget
                    ? `+${formatVND(
                        summary.jars.personal.spent - summary.jars.personal.budget
                      )}`
                    : formatVND(summary.jars.personal.remaining)}
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-2.5">
              <div className="flex justify-between text-[10px] font-semibold text-slate-400 mb-1">
                <span>Đã dùng: {summary.jars.personal.usageRatio}%</span>
                <span>Hạn mức gợi ý: 30% thu nhập</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    summary.jars.personal.status === 'danger'
                      ? 'bg-rose-500'
                      : summary.jars.personal.status === 'warning'
                      ? 'bg-amber-400'
                      : 'bg-purple-400'
                  }`}
                  style={{
                    width: `${Math.min(100, summary.jars.personal.usageRatio)}%`,
                  }}
                />
              </div>
            </div>

            {/* Quick add for this jar */}
            <div className="mt-2.5 flex justify-end">
              <button
                type="button"
                onClick={() => onOpenQuickAdd('personal')}
                className="flex items-center gap-1 text-[11px] font-bold text-purple-400 hover:text-purple-300"
              >
                <Plus className="h-3 w-3" /> Ghi chi tiêu cá nhân
              </button>
            </div>
          </div>

          {/* HŨ 3: TIẾT KIỆM & TÍCH LŨY (20%) */}
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-950/20 to-slate-900/60 p-4 shadow-md">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-xl">
                  🐷
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-extrabold text-white">
                      Quỹ Tiết Kiệm & Tích Lũy
                    </h3>
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                      20% Thu
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Quỹ khẩn cấp, mua vàng, mục tiêu 2027
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              <span className="rounded-full px-2 py-0.5 text-[10px] font-bold border bg-emerald-500/20 text-emerald-300 border-emerald-500/40">
                {summary.jars.savings.spent >= summary.jars.savings.budget &&
                summary.jars.savings.budget > 0
                  ? 'Đạt chuẩn 20% ✨'
                  : 'Đang tích lũy'}
              </span>
            </div>

            {/* Chi tiết số tiền */}
            <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-950/50 p-2.5 text-center text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">Mục tiêu 20%</span>
                <span className="font-bold text-slate-200">
                  {formatVND(summary.jars.savings.budget)}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">Đã trích vào quỹ</span>
                <span className="font-extrabold text-emerald-400">
                  {formatVND(summary.jars.savings.spent)}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">Tiến độ</span>
                <span className="font-bold text-emerald-300">
                  {summary.jars.savings.usageRatio}%
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-2.5">
              <div className="flex justify-between text-[10px] font-semibold text-slate-400 mb-1">
                <span>Đã nạp vào quỹ: {summary.jars.savings.usageRatio}%</span>
                <span>Mục tiêu giữ tối thiểu 20%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-400 transition-all duration-500"
                  style={{
                    width: `${Math.min(100, summary.jars.savings.usageRatio)}%`,
                  }}
                />
              </div>
            </div>

            {/* Quick add for this jar */}
            <div className="mt-2.5 flex justify-end">
              <button
                type="button"
                onClick={() => onOpenQuickAdd('savings')}
                className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300"
              >
                <Plus className="h-3 w-3" /> Trích tiền vào quỹ tiết kiệm
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* === 3. MỤC TIÊU ĐỂ DÀNH 2027 (XEM NHANH) === */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            <h2 className="text-sm font-extrabold text-white">
              Mục Tiêu Để Dành 2027
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('goals')}
            className="flex items-center text-xs font-bold text-emerald-400 hover:text-emerald-300"
          >
            <span>Xem tất cả</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {goals.length === 0 ? (
          <div className="text-center py-4 text-xs text-slate-400">
            Chưa có mục tiêu nào. Nhấn tab Mục Tiêu để tạo kế hoạch tích lũy 2027 nhé!
          </div>
        ) : (
          <div className="space-y-2.5">
            {goals.slice(0, 3).map((goal) => {
              const percent = Math.min(
                100,
                Math.round((goal.currentAmount / goal.targetAmount) * 100)
              );
              return (
                <div
                  key={goal.id}
                  className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{goal.icon}</span>
                      <div>
                        <h4 className="text-xs font-bold text-slate-200">
                          {goal.title}
                        </h4>
                        <span className="text-[10px] text-amber-400 font-medium">
                          Hạn chót: {goal.deadline}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenQuickDeposit(goal)}
                      className="flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/20 active:scale-95 transition-all"
                    >
                      <PlusCircle className="h-3 w-3" />
                      <span>Nạp tiền</span>
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-medium">
                      Đã có: <strong className="text-white">{formatVND(goal.currentAmount)}</strong> / {formatVND(goal.targetAmount)}
                    </span>
                    <span className="font-extrabold text-emerald-400">{percent}%</span>
                  </div>

                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* === 4. GIAO DỊCH GẦN ĐÂY === */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-extrabold text-white">Giao Dịch Gần Đây</h2>
          <button
            type="button"
            onClick={() => onNavigateTab('transactions')}
            className="flex items-center text-xs font-bold text-emerald-400 hover:text-emerald-300"
          >
            <span>Xem sổ chi tiêu</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {recentTransactions.length === 0 ? (
          <div className="text-center py-6 text-xs text-slate-400">
            Chưa có giao dịch nào được ghi chép.
          </div>
        ) : (
          <div className="divide-y divide-slate-800/60">
            {recentTransactions.slice(0, 4).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between py-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-lg">
                    {tx.categoryIcon}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-200">
                      {tx.categoryName}
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      <span>{formatRelativeDate(tx.date)}</span>
                      {tx.note && <span>• {tx.note}</span>}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div
                    className={`text-xs font-extrabold ${
                      tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}
                    {formatVND(tx.amount)}
                  </div>
                  <span className="text-[9px] text-slate-500 font-medium">
                    {tx.jar === 'necessity'
                      ? 'Thiết yếu'
                      : tx.jar === 'personal'
                      ? 'Cá nhân'
                      : tx.jar === 'savings'
                      ? 'Tiết kiệm'
                      : 'Thu nhập'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
