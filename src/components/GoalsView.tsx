import React, { useState } from 'react';
import {
  ShieldCheck,
  Plus,
  PlusCircle,
  Trash2,
  Trophy,
  Calendar,
  X,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SavingsGoal } from '../types/finance';
import { formatVND } from '../utils/formatters';

interface GoalsViewProps {
  goals: SavingsGoal[];
  onCreateGoal: (data: {
    title: string;
    icon: string;
    targetAmount: number;
    currentAmount: number;
    deadline: string;
    note: string;
  }) => void;
  onDepositToGoal: (goalId: string, amount: number, recordAsTransaction: boolean) => void;
  onDeleteGoal: (goalId: string) => void;
}

const DEFAULT_ICONS = ['🛡️', '📱', '✈️', '🪙', '🏠', '💻', '🛵', '💍', '📚', '🎁'];

export const GoalsView: React.FC<GoalsViewProps> = ({
  goals,
  onCreateGoal,
  onDepositToGoal,
  onDeleteGoal,
}) => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [depositGoal, setDepositGoal] = useState<SavingsGoal | null>(null);

  // Form state for Create Goal
  const [title, setTitle] = useState('');
  const [icon, setIcon] = useState('🛡️');
  const [targetAmount, setTargetAmount] = useState<number>(10000000);
  const [targetAmountStr, setTargetAmountStr] = useState('10.000.000');
  const [currentAmount, setCurrentAmount] = useState<number>(0);
  const [currentAmountStr, setCurrentAmountStr] = useState('');
  const [deadline, setDeadline] = useState('Tháng 12/2027');
  const [note, setNote] = useState('');

  // Form state for Deposit
  const [depositAmount, setDepositAmount] = useState<number>(500000);
  const [depositAmountStr, setDepositAmountStr] = useState('500.000');
  const [recordAsTransaction, setRecordAsTransaction] = useState(true);

  // Total summary
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);
  const totalAccumulated = goals.reduce((s, g) => s + g.currentAmount, 0);
  const overallPercent =
    totalTarget > 0 ? Math.min(100, Math.round((totalAccumulated / totalTarget) * 100)) : 0;

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Vui lòng nhập tên mục tiêu!');
      return;
    }
    if (targetAmount <= 0) {
      alert('Số tiền mục tiêu phải lớn hơn 0 đ!');
      return;
    }

    onCreateGoal({
      title: title.trim(),
      icon,
      targetAmount,
      currentAmount,
      deadline,
      note: note.trim(),
    });

    setIsCreateModalOpen(false);
    setTitle('');
    setNote('');
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!depositGoal) return;
    if (depositAmount <= 0) {
      alert('Vui lòng nhập số tiền nạp lớn hơn 0 đ!');
      return;
    }

    const newTotal = depositGoal.currentAmount + depositAmount;
    if (newTotal >= depositGoal.targetAmount) {
      // Fire confetti celebration!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }

    onDepositToGoal(depositGoal.id, depositAmount, recordAsTransaction);
    setDepositGoal(null);
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Top Banner & Action */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-extrabold text-white">
            Mục Tiêu Để Dành 2027
          </h2>
          <p className="text-[11px] text-slate-400">
            Kỷ luật tích lũy biến ước mơ thành hiện thực
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-3 py-1.5 text-xs font-bold text-slate-950 shadow-md shadow-emerald-500/20 active:scale-95 transition-all"
        >
          <Plus className="h-4 w-4" />
          <span>Tạo mục tiêu</span>
        </button>
      </div>

      {/* Progress overview card */}
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900/90 to-slate-950 p-4 shadow-xl">
        <div className="flex items-center justify-between text-xs font-bold mb-2">
          <span className="flex items-center gap-1.5 text-slate-300">
            <Trophy className="h-4 w-4 text-amber-400" />
            Tổng tích lũy các mục tiêu 2027
          </span>
          <span className="font-extrabold text-emerald-400 text-sm">
            {overallPercent}%
          </span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 via-teal-400 to-emerald-400 transition-all duration-700"
            style={{ width: `${overallPercent}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
          <span>
            Đã có: <strong className="text-emerald-300">{formatVND(totalAccumulated)}</strong>
          </span>
          <span>
            Kế hoạch: <strong className="text-slate-200">{formatVND(totalTarget)}</strong>
          </span>
        </div>
      </div>

      {/* Goals list */}
      {goals.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 py-12 text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-slate-500 mb-2" />
          <p className="text-sm font-bold text-slate-300">Chưa có mục tiêu để dành nào</p>
          <p className="mt-1 text-xs text-slate-500 max-w-xs mx-auto">
            Hãy tạo mục tiêu đầu tiên (Quỹ dự phòng, Mua xe, Đổi điện thoại, Du lịch...) để giữ vững kế hoạch tài chính 2027!
          </p>
          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950"
          >
            <Plus className="h-4 w-4" />
            <span>Tạo mục tiêu ngay</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {goals.map((goal) => {
            const percent = Math.min(
              100,
              Math.round((goal.currentAmount / goal.targetAmount) * 100)
            );
            const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);
            const isCompleted = percent >= 100;

            return (
              <div
                key={goal.id}
                className={`relative overflow-hidden rounded-2xl border p-4 transition-all shadow-md ${
                  isCompleted
                    ? 'border-emerald-500/60 bg-emerald-950/20'
                    : 'border-slate-800 bg-slate-900/70'
                }`}
              >
                {/* Header of card */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-2xl shrink-0 shadow-inner">
                      {goal.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-extrabold text-white">
                          {goal.title}
                        </h3>
                        {isCompleted && (
                          <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-1.5 py-0.2 text-[9px] font-bold text-emerald-300">
                            Đã hoàn thành 🎉
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-amber-400 font-medium">
                        <Calendar className="h-3 w-3" />
                        <span>Hạn chót: {goal.deadline}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setDepositGoal(goal)}
                      className="flex items-center gap-1 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-3 py-1.5 text-xs font-bold text-slate-950 shadow-md shadow-emerald-500/20 active:scale-95 transition-all"
                    >
                      <PlusCircle className="h-3.5 w-3.5" />
                      <span>Nạp tiền</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Xóa mục tiêu "${goal.title}"?`)) {
                          onDeleteGoal(goal.id);
                        }
                      }}
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Numbers */}
                <div className="mt-3.5 grid grid-cols-3 gap-2 rounded-xl bg-slate-950/60 p-2.5 text-center text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Đã tích lũy</span>
                    <span className="font-extrabold text-emerald-400">
                      {formatVND(goal.currentAmount)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Mục tiêu</span>
                    <span className="font-bold text-slate-200">
                      {formatVND(goal.targetAmount)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Còn thiếu</span>
                    <span className="font-bold text-amber-400">
                      {remaining > 0 ? formatVND(remaining) : '0 đ'}
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-[11px] font-bold text-slate-300 mb-1">
                    <span>Tiến độ tích lũy</span>
                    <span className="text-emerald-400 font-extrabold">{percent}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isCompleted
                          ? 'bg-gradient-to-r from-teal-400 to-emerald-400'
                          : 'bg-gradient-to-r from-amber-400 to-emerald-400'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                {goal.note && (
                  <p className="mt-2 text-[11px] text-slate-400 italic">
                    💡 {goal.note}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal: Nạp Thêm Tiền Vào Mục Tiêu */}
      {depositGoal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{depositGoal.icon}</span>
                <div>
                  <h3 className="text-sm font-extrabold text-white">
                    Nạp Tiền Vào Mục Tiêu
                  </h3>
                  <p className="text-[11px] text-slate-400">{depositGoal.title}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDepositGoal(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleDepositSubmit} className="space-y-3.5">
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Số tiền nạp thêm
                </label>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={depositAmountStr}
                    onChange={(e) => {
                      const clean = e.target.value.replace(/\D/g, '');
                      const num = parseInt(clean, 10) || 0;
                      setDepositAmount(num);
                      setDepositAmountStr(num > 0 ? num.toLocaleString('vi-VN') : '');
                    }}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xl font-black text-emerald-400 outline-none focus:border-emerald-500"
                  />
                  <span className="absolute right-3 top-2.5 text-sm font-bold text-slate-400">
                    đ
                  </span>
                </div>

                {/* Quick amount shortcuts */}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[200000, 500000, 1000000, 2000000].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        const newAmt = (depositAmount || 0) + val;
                        setDepositAmount(newAmt);
                        setDepositAmountStr(newAmt.toLocaleString('vi-VN'));
                      }}
                      className="rounded-lg border border-slate-800 bg-slate-950 px-2 py-1 text-[11px] font-bold text-slate-300 hover:bg-slate-800 active:scale-95"
                    >
                      +{val >= 1000000 ? `${val / 1000000}tr` : `${val / 1000}k`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Checkbox: Ghi nhận vào chi tiêu Hũ Tiết Kiệm */}
              <label className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/60 p-2.5 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={recordAsTransaction}
                  onChange={(e) => setRecordAsTransaction(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-800 text-emerald-500 focus:ring-emerald-500 h-4 w-4"
                />
                <span>Ghi nhận luôn vào <strong>Hũ Tiết Kiệm (20%)</strong></span>
              </label>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-xs font-black text-slate-950 shadow-md shadow-emerald-500/20 active:scale-95"
              >
                <Check className="h-4 w-4" />
                <span>XÁC NHẬN NẠP TIỀN</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Tạo Mục Tiêu Mới */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-extrabold text-white">
                Tạo Mục Tiêu Để Dành 2027
              </h3>
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3.5">
              {/* Chọn icon */}
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Chọn biểu tượng
                </label>
                <div className="flex flex-wrap gap-2">
                  {DEFAULT_ICONS.map((ic) => (
                    <button
                      key={ic}
                      type="button"
                      onClick={() => setIcon(ic)}
                      className={`h-10 w-10 text-xl rounded-xl border flex items-center justify-center transition-all ${
                        icon === ic
                          ? 'border-emerald-500 bg-emerald-950/40 shadow-sm'
                          : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                      }`}
                    >
                      {ic}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tên mục tiêu */}
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Tên mục tiêu tích lũy
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Đổi laptop mới, Quỹ khẩn cấp..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-emerald-500"
                />
              </div>

              {/* Số tiền cần có */}
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Số tiền mục tiêu (VNĐ)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={targetAmountStr}
                  onChange={(e) => {
                    const clean = e.target.value.replace(/\D/g, '');
                    const num = parseInt(clean, 10) || 0;
                    setTargetAmount(num);
                    setTargetAmountStr(num > 0 ? num.toLocaleString('vi-VN') : '');
                  }}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-sm font-bold text-emerald-400 outline-none focus:border-emerald-500"
                />
              </div>

              {/* Số tiền ban đầu đang có */}
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Số tiền hiện có ban đầu (nếu có)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={currentAmountStr}
                  onChange={(e) => {
                    const clean = e.target.value.replace(/\D/g, '');
                    const num = parseInt(clean, 10) || 0;
                    setCurrentAmount(num);
                    setCurrentAmountStr(num > 0 ? num.toLocaleString('vi-VN') : '');
                  }}
                  placeholder="0 đ"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-300 outline-none focus:border-emerald-500"
                />
              </div>

              {/* Hạn chót */}
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Thời hạn dự kiến hoàn thành
                </label>
                <input
                  type="text"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  placeholder="Ví dụ: Tháng 06/2027, Tết 2027..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-emerald-500"
                />
              </div>

              {/* Ghi chú */}
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Ghi chú động lực
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ví dụ: Giữ vững kỷ luật chi tiêu mỗi tháng"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-xs font-black text-slate-950 shadow-md shadow-emerald-500/20 active:scale-95"
              >
                <Check className="h-4 w-4" />
                <span>TẠO MỤC TIÊU 2027</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
