import React, { useState, useMemo } from 'react';
import {
  Search,
  Download,
  Trash2,
  Calendar,
  Plus,
} from 'lucide-react';
import { Transaction, JarType, TransactionType } from '../types/finance';
import { formatVND, formatRelativeDate, exportTransactionsToCSV } from '../utils/formatters';

interface TransactionsViewProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
  onOpenQuickAdd: () => void;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  transactions,
  onDeleteTransaction,
  onOpenQuickAdd,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | TransactionType>('all');
  const [filterJar, setFilterJar] = useState<'all' | JarType>('all');

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      // Type filter
      if (filterType !== 'all' && tx.type !== filterType) {
        return false;
      }
      // Jar filter
      if (filterJar !== 'all') {
        if (tx.type === 'income') return false;
        if (tx.jar !== filterJar) return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = tx.categoryName.toLowerCase().includes(query);
        const matchNote = (tx.note || '').toLowerCase().includes(query);
        const matchAmount = tx.amount.toString().includes(query);
        if (!matchName && !matchNote && !matchAmount) {
          return false;
        }
      }
      return true;
    });
  }, [transactions, filterType, filterJar, searchQuery]);

  // Group by date
  const groupedByDate = useMemo(() => {
    const map = new Map<string, Transaction[]>();
    for (const tx of filteredTransactions) {
      const list = map.get(tx.date) || [];
      list.push(tx);
      map.set(tx.date, list);
    }
    // Sort dates descending
    return Array.from(map.entries()).sort(
      (a, b) => new Date(b[0]).getTime() - new Date(a[0]).getTime()
    );
  }, [filteredTransactions]);

  // Statistics for filtered list
  const totalIncomeInFilter = useMemo(
    () =>
      filteredTransactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0),
    [filteredTransactions]
  );

  const totalExpenseInFilter = useMemo(
    () =>
      filteredTransactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0),
    [filteredTransactions]
  );

  const handleDelete = (id: string, name: string, amount: number) => {
    if (window.confirm(`Bạn có chắc muốn xóa giao dịch "${name}" (${formatVND(amount)})?`)) {
      onDeleteTransaction(id);
    }
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Top action row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-extrabold text-white">Sổ Giao Dịch</h2>
          <p className="text-[11px] text-slate-400">
            Tổng cộng {transactions.length} khoản thu chi đã ghi chép
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => exportTransactionsToCSV(transactions)}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs font-bold text-slate-200 hover:text-white shadow-sm active:scale-95 transition-all"
            title="Xuất file Excel / CSV"
          >
            <Download className="h-3.5 w-3.5 text-emerald-400" />
            <span>Xuất Excel</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3 space-y-2.5">
        {/* Search input */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo ghi chú, ăn uống, xăng, số tiền..."
            className="w-full rounded-xl border border-slate-800 bg-slate-950/80 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        {/* Filter chips: Loại (Thu / Chi) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <button
            type="button"
            onClick={() => {
              setFilterType('all');
              setFilterJar('all');
            }}
            className={`rounded-xl px-2.5 py-1 text-xs font-bold transition-all shrink-0 ${
              filterType === 'all' && filterJar === 'all'
                ? 'bg-white text-slate-950'
                : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            Tất cả ({transactions.length})
          </button>

          <button
            type="button"
            onClick={() => setFilterType(filterType === 'expense' ? 'all' : 'expense')}
            className={`rounded-xl px-2.5 py-1 text-xs font-bold transition-all shrink-0 ${
              filterType === 'expense'
                ? 'bg-rose-500 text-white'
                : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            Chỉ Chi Tiêu
          </button>

          <button
            type="button"
            onClick={() => {
              setFilterType(filterType === 'income' ? 'all' : 'income');
              setFilterJar('all');
            }}
            className={`rounded-xl px-2.5 py-1 text-xs font-bold transition-all shrink-0 ${
              filterType === 'income'
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            Chỉ Thu Nhập
          </button>
        </div>

        {/* Filter chips: Hũ 50/30/20 (nếu không lọc Chỉ Thu) */}
        {filterType !== 'income' && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-[11px] pt-1 border-t border-slate-800/60">
            <span className="text-slate-500 font-medium shrink-0">Hũ:</span>
            <button
              type="button"
              onClick={() => setFilterJar('necessity')}
              className={`rounded-lg px-2 py-0.5 font-bold transition-all shrink-0 ${
                filterJar === 'necessity'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              🛒 Thiết yếu (50%)
            </button>
            <button
              type="button"
              onClick={() => setFilterJar('personal')}
              className={`rounded-lg px-2 py-0.5 font-bold transition-all shrink-0 ${
                filterJar === 'personal'
                  ? 'bg-purple-500 text-white'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              ☕ Cá nhân (30%)
            </button>
            <button
              type="button"
              onClick={() => setFilterJar('savings')}
              className={`rounded-lg px-2 py-0.5 font-bold transition-all shrink-0 ${
                filterJar === 'savings'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              🐷 Tiết kiệm (20%)
            </button>
          </div>
        )}
      </div>

      {/* Filtered Summary stats */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 px-3 py-2">
          <span className="text-[10px] text-emerald-400 font-semibold block">
            Thu trong bộ lọc
          </span>
          <span className="font-extrabold text-emerald-300">
            +{formatVND(totalIncomeInFilter)}
          </span>
        </div>
        <div className="rounded-xl border border-rose-500/20 bg-rose-950/20 px-3 py-2">
          <span className="text-[10px] text-rose-400 font-semibold block">
            Chi trong bộ lọc
          </span>
          <span className="font-extrabold text-rose-300">
            -{formatVND(totalExpenseInFilter)}
          </span>
        </div>
      </div>

      {/* Transactions List Grouped by Date */}
      {groupedByDate.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 py-12 text-center">
          <p className="text-sm font-bold text-slate-300">Không tìm thấy giao dịch nào</p>
          <p className="mt-1 text-xs text-slate-500">
            Thử thay đổi bộ lọc hoặc bấm nút + để thêm giao dịch mới nhé.
          </p>
          <button
            type="button"
            onClick={onOpenQuickAdd}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-md shadow-emerald-500/20"
          >
            <Plus className="h-4 w-4" />
            <span>Thêm giao dịch ngay</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {groupedByDate.map(([dateStr, items]) => {
            const dayIncome = items
              .filter((i) => i.type === 'income')
              .reduce((s, i) => s + i.amount, 0);
            const dayExpense = items
              .filter((i) => i.type === 'expense')
              .reduce((s, i) => s + i.amount, 0);

            return (
              <div
                key={dateStr}
                className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/50 shadow-sm"
              >
                {/* Date header */}
                <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/70 px-3.5 py-2 text-xs">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <span className="font-bold text-slate-200">
                      {formatRelativeDate(dateStr)}
                    </span>
                    <span className="text-[10px] text-slate-500">({dateStr})</span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] font-bold">
                    {dayIncome > 0 && (
                      <span className="text-emerald-400">+{formatVND(dayIncome)}</span>
                    )}
                    {dayExpense > 0 && (
                      <span className="text-rose-400">-{formatVND(dayExpense)}</span>
                    )}
                  </div>
                </div>

                {/* Items */}
                <div className="divide-y divide-slate-800/40 p-1">
                  {items.map((tx) => (
                    <div
                      key={tx.id}
                      className="group flex items-center justify-between px-3 py-2.5 transition-colors hover:bg-slate-800/30 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/80 text-xl shrink-0">
                          {tx.categoryIcon}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-200">
                              {tx.categoryName}
                            </span>
                            {/* Jar Badge */}
                            {tx.type === 'expense' && (
                              <span
                                className={`rounded px-1.5 py-0.2 text-[9px] font-bold ${
                                  tx.jar === 'necessity'
                                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                                    : tx.jar === 'personal'
                                    ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                                    : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                }`}
                              >
                                {tx.jar === 'necessity'
                                  ? 'Thiết yếu'
                                  : tx.jar === 'personal'
                                  ? 'Cá nhân'
                                  : 'Tiết kiệm'}
                              </span>
                            )}
                          </div>
                          {tx.note && (
                            <p className="text-[11px] text-slate-400 line-clamp-1">
                              {tx.note}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span
                            className={`text-xs font-black ${
                              tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                            }`}
                          >
                            {tx.type === 'income' ? '+' : '-'}
                            {formatVND(tx.amount)}
                          </span>
                        </div>

                        {/* Delete button */}
                        <button
                          type="button"
                          onClick={() => handleDelete(tx.id, tx.categoryName, tx.amount)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-500/20 hover:text-rose-400 active:scale-95 transition-all"
                          title="Xóa giao dịch"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
