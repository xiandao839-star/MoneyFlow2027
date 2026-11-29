import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { TransactionType, JarType, Category } from '../types/finance';
import { DEFAULT_CATEGORIES } from '../data/categories';
import { formatVND } from '../utils/formatters';

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: {
    type: TransactionType;
    jar: JarType | 'income';
    categoryId: string;
    categoryName: string;
    categoryIcon: string;
    amount: number;
    date: string;
    note: string;
  }) => void;
  initialJar?: JarType;
}

export const QuickAddModal: React.FC<QuickAddModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialJar = 'necessity',
}) => {
  const [type, setType] = useState<TransactionType>('expense');
  const [jar, setJar] = useState<JarType>(initialJar);
  const [amount, setAmount] = useState<number>(0);
  const [amountInputStr, setAmountInputStr] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [note, setNote] = useState<string>('');

  // Sync initial jar when opened
  useEffect(() => {
    if (initialJar) {
      setJar(initialJar);
    }
  }, [initialJar, isOpen]);

  // Categories list filtered by type and jar
  const availableCategories = DEFAULT_CATEGORIES.filter((c) => {
    if (type === 'income') {
      return c.type === 'income';
    }
    return c.type === 'expense' && c.jar === jar;
  });

  // Set default category when categories list changes
  useEffect(() => {
    if (availableCategories.length > 0) {
      // Keep selected category if still valid, otherwise pick first
      if (!selectedCategory || !availableCategories.find((c) => c.id === selectedCategory.id)) {
        setSelectedCategory(availableCategories[0]);
      }
    }
  }, [type, jar]);

  // Quick note suggestions based on jar and type
  const quickNotes =
    type === 'income'
      ? ['Lương tháng này', 'Thưởng dự án', 'Tiền làm freelance', 'Lãi tiết kiệm']
      : jar === 'necessity'
      ? ['Ăn trưa cơm văn phòng', 'Đi siêu thị gia đình', 'Đổ xăng xe máy', 'Tiền phòng trọ', 'Tiền điện nước']
      : jar === 'personal'
      ? ['Cà phê gặp bạn bè', 'Mua quần áo mới', 'Xem phim rạp cuối tuần', 'Ăn lẩu cuối tuần']
      : ['Trích vào quỹ khẩn cấp', 'Gửi tiết kiệm ngân hàng', 'Nạp quỹ để dành 2027'];

  if (!isOpen) return null;

  const handleAddAmount = (addValue: number) => {
    const newAmount = (amount || 0) + addValue;
    setAmount(newAmount);
    setAmountInputStr(newAmount.toLocaleString('vi-VN'));
  };

  const handleManualAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only keep numeric digits
    const cleanDigits = e.target.value.replace(/\D/g, '');
    const num = parseInt(cleanDigits, 10) || 0;
    setAmount(num);
    setAmountInputStr(num > 0 ? num.toLocaleString('vi-VN') : '');
  };

  const handleClearAmount = () => {
    setAmount(0);
    setAmountInputStr('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) {
      alert('Vui lòng nhập số tiền lớn hơn 0 đ nhé!');
      return;
    }
    if (!selectedCategory) {
      alert('Vui lòng chọn một danh mục!');
      return;
    }

    onSave({
      type,
      jar: type === 'income' ? 'income' : jar,
      categoryId: selectedCategory.id,
      categoryName: selectedCategory.name,
      categoryIcon: selectedCategory.icon,
      amount,
      date,
      note: note.trim() || selectedCategory.name,
    });

    // Reset form
    setAmount(0);
    setAmountInputStr('');
    setNote('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal / Bottom Sheet Box */}
      <div className="relative w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-slate-800 bg-[#0f172a] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-in slide-in-from-bottom duration-200">
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 font-black text-sm">
              ⚡
            </span>
            <h3 className="text-base font-extrabold text-white">
              Ghi Chép Giao Dịch
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body - scrollable */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* 1. Chọn Loại: Thu hay Chi */}
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-950 p-1.5 border border-slate-800">
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-black transition-all ${
                type === 'expense'
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Chi Tiêu (-)</span>
            </button>
            <button
              type="button"
              onClick={() => setType('income')}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-black transition-all ${
                type === 'income'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Thu Nhập (+)</span>
            </button>
          </div>

          {/* 2. Ô nhập số tiền lớn trực quan */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Số tiền ({type === 'income' ? 'Thu' : 'Chi'})
            </label>
            <div className="relative flex items-center">
              <input
                type="text"
                inputMode="numeric"
                value={amountInputStr}
                onChange={handleManualAmountChange}
                placeholder="0"
                className={`w-full bg-transparent text-2xl sm:text-3xl font-black outline-none tracking-tight pr-10 ${
                  type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                }`}
              />
              <span className="absolute right-0 text-lg font-bold text-slate-400">
                đ
              </span>
            </div>

            {/* Hàng nút bấm cộng tiền nhanh trong 1 chạm */}
            <div className="mt-3 flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
              <button
                type="button"
                onClick={() => handleAddAmount(20000)}
                className="rounded-lg border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] font-bold text-slate-300 hover:bg-slate-800 active:scale-95"
              >
                +20k
              </button>
              <button
                type="button"
                onClick={() => handleAddAmount(50000)}
                className="rounded-lg border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] font-bold text-slate-300 hover:bg-slate-800 active:scale-95"
              >
                +50k
              </button>
              <button
                type="button"
                onClick={() => handleAddAmount(100000)}
                className="rounded-lg border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] font-bold text-slate-300 hover:bg-slate-800 active:scale-95"
              >
                +100k
              </button>
              <button
                type="button"
                onClick={() => handleAddAmount(200000)}
                className="rounded-lg border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] font-bold text-slate-300 hover:bg-slate-800 active:scale-95"
              >
                +200k
              </button>
              <button
                type="button"
                onClick={() => handleAddAmount(500000)}
                className="rounded-lg border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] font-bold text-slate-300 hover:bg-slate-800 active:scale-95"
              >
                +500k
              </button>
              <button
                type="button"
                onClick={() => handleAddAmount(1000000)}
                className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-2 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-950/50 active:scale-95"
              >
                +1 tr
              </button>
              <button
                type="button"
                onClick={() => handleAddAmount(2000000)}
                className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-2 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-950/50 active:scale-95"
              >
                +2 tr
              </button>
              <button
                type="button"
                onClick={handleClearAmount}
                className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-rose-400 hover:bg-rose-950/30 active:scale-95"
              >
                Xóa (C)
              </button>
            </div>
          </div>

          {/* 3. Phân bổ Hũ Tiền (Chỉ hiện khi là Chi Tiêu) */}
          {type === 'expense' && (
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                Thuộc Hũ Tiền Nào? (Quy tắc 50/30/20)
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setJar('necessity')}
                  className={`rounded-2xl border p-2.5 text-center transition-all ${
                    jar === 'necessity'
                      ? 'border-cyan-400 bg-cyan-950/40 text-cyan-300 shadow-md ring-1 ring-cyan-400/50'
                      : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xl mb-1">🛒</div>
                  <div className="text-xs font-bold">Thiết Yếu</div>
                  <span className="text-[9px] opacity-80">50% Hạn mức</span>
                </button>

                <button
                  type="button"
                  onClick={() => setJar('personal')}
                  className={`rounded-2xl border p-2.5 text-center transition-all ${
                    jar === 'personal'
                      ? 'border-purple-400 bg-purple-950/40 text-purple-300 shadow-md ring-1 ring-purple-400/50'
                      : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xl mb-1">☕</div>
                  <div className="text-xs font-bold">Cá Nhân</div>
                  <span className="text-[9px] opacity-80">30% Hạn mức</span>
                </button>

                <button
                  type="button"
                  onClick={() => setJar('savings')}
                  className={`rounded-2xl border p-2.5 text-center transition-all ${
                    jar === 'savings'
                      ? 'border-emerald-400 bg-emerald-950/40 text-emerald-300 shadow-md ring-1 ring-emerald-400/50'
                      : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xl mb-1">🐷</div>
                  <div className="text-xs font-bold">Tiết Kiệm</div>
                  <span className="text-[9px] opacity-80">20% Tích lũy</span>
                </button>
              </div>
            </div>
          )}

          {/* 4. Chọn Danh Mục */}
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
              Chọn Danh Mục ({availableCategories.length})
            </label>
            <div className="grid grid-cols-3 gap-2 max-h-44 overflow-y-auto p-1">
              {availableCategories.map((cat) => {
                const isSelected = selectedCategory?.id === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex flex-col items-center justify-center rounded-2xl border p-2 text-center transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-950/30 text-white shadow-md ring-1 ring-emerald-500/50'
                        : 'border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-2xl mb-1">{cat.icon}</span>
                    <span className="text-[11px] font-bold line-clamp-1">
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Ngày & Ghi Chú */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Ngày giao dịch
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Ghi chú ngắn
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ví dụ: Ăn trưa bún bò, đổ xăng..."
                className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-white placeholder-slate-500 outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Gợi ý ghi chú nhanh */}
          <div className="flex flex-wrap gap-1.5">
            {quickNotes.map((qn) => (
              <button
                key={qn}
                type="button"
                onClick={() => setNote(qn)}
                className="rounded-lg border border-slate-800/80 bg-slate-900/60 px-2 py-0.5 text-[10px] text-slate-400 hover:text-slate-200"
              >
                + {qn}
              </button>
            ))}
          </div>

          {/* 6. Nút Lưu Giao Dịch */}
          <div className="pt-2">
            <button
              type="submit"
              className={`w-full flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-black shadow-lg active:scale-98 transition-all ${
                type === 'income'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-emerald-500/30'
                  : 'bg-gradient-to-r from-rose-500 to-red-600 text-white shadow-rose-500/30'
              }`}
            >
              <Check className="h-5 w-5" />
              <span>
                LƯU {type === 'income' ? 'THU NHẬP' : 'CHI TIÊU'} NGAY (
                {amount > 0 ? formatVND(amount) : '0 đ'})
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
