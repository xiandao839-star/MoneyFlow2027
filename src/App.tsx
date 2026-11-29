import { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { TransactionsView } from './components/TransactionsView';
import { GoalsView } from './components/GoalsView';
import { SettingsView } from './components/SettingsView';
import { QuickAddModal } from './components/QuickAddModal';
import { BottomNav } from './components/BottomNav';
import {
  Transaction,
  SavingsGoal,
  ActiveTab,
  JarType,
  TransactionType,
} from './types/finance';
import { SAMPLE_TRANSACTIONS, SAMPLE_GOALS } from './data/sampleData';
import { calculateSummary } from './utils/calculator';
import { formatVND } from './utils/formatters';

const STORAGE_KEY_TX = 'moneyflow_2027_transactions_v1';
const STORAGE_KEY_GOALS = 'moneyflow_2027_goals_v1';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickAddInitialJar, setQuickAddInitialJar] = useState<JarType>('necessity');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load transactions from localStorage or default to sample data
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TX);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load transactions from localStorage', e);
    }
    return SAMPLE_TRANSACTIONS;
  });

  // Load goals from localStorage or default to sample data
  const [goals, setGoals] = useState<SavingsGoal[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_GOALS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load goals from localStorage', e);
    }
    return SAMPLE_GOALS;
  });

  // Save transactions to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TX, JSON.stringify(transactions));
    } catch (e) {
      console.error('Failed to save transactions to localStorage', e);
    }
  }, [transactions]);

  // Save goals to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_GOALS, JSON.stringify(goals));
    } catch (e) {
      console.error('Failed to save goals to localStorage', e);
    }
  }, [goals]);

  // Show Toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Available months extracted from transaction dates
  const availableMonths = useMemo(() => {
    const monthsSet = new Set<string>();
    for (const tx of transactions) {
      if (tx.date && tx.date.length >= 7) {
        monthsSet.add(tx.date.slice(0, 7)); // 'YYYY-MM'
      }
    }
    return Array.from(monthsSet).sort().reverse();
  }, [transactions]);

  // Selected month filter (default to latest month available or 'all')
  const [selectedMonth, setSelectedMonth] = useState<string>(() => {
    const todayMonth = new Date().toISOString().slice(0, 7);
    return todayMonth;
  });

  // Set default selected month when transactions change
  useEffect(() => {
    if (availableMonths.length > 0 && selectedMonth !== 'all' && !availableMonths.includes(selectedMonth)) {
      setSelectedMonth(availableMonths[0]);
    }
  }, [availableMonths]);

  // Filter transactions by selected month
  const monthFilteredTransactions = useMemo(() => {
    if (selectedMonth === 'all') {
      return transactions;
    }
    return transactions.filter((t) => t.date && t.date.startsWith(selectedMonth));
  }, [transactions, selectedMonth]);

  // Summary calculation for the filtered month
  const summary = useMemo(() => {
    return calculateSummary(monthFilteredTransactions);
  }, [monthFilteredTransactions]);

  // Handlers
  const handleOpenQuickAdd = (defaultJar: JarType = 'necessity') => {
    setQuickAddInitialJar(defaultJar);
    setIsQuickAddOpen(true);
  };

  const handleSaveTransaction = (data: {
    type: TransactionType;
    jar: JarType | 'income';
    categoryId: string;
    categoryName: string;
    categoryIcon: string;
    amount: number;
    date: string;
    note: string;
  }) => {
    const newTx: Transaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ...data,
      createdAt: Date.now(),
    };

    setTransactions((prev) => [newTx, ...prev]);
    showToast(
      `Đã ghi nhận ${data.type === 'income' ? 'thu nhập' : 'chi tiêu'} ${formatVND(
        data.amount
      )}`
    );
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    showToast('Đã xóa giao dịch');
  };

  const handleCreateGoal = (data: {
    title: string;
    icon: string;
    targetAmount: number;
    currentAmount: number;
    deadline: string;
    note: string;
  }) => {
    const newGoal: SavingsGoal = {
      id: `goal-${Date.now()}`,
      ...data,
      createdAt: Date.now(),
    };
    setGoals((prev) => [newGoal, ...prev]);
    showToast(`Đã tạo mục tiêu "${data.title}"`);
  };

  const handleDepositToGoal = (
    goalId: string,
    amount: number,
    recordAsTransaction: boolean
  ) => {
    const targetGoal = goals.find((g) => g.id === goalId);
    if (!targetGoal) return;

    setGoals((prev) =>
      prev.map((g) =>
        g.id === goalId ? { ...g, currentAmount: g.currentAmount + amount } : g
      )
    );

    // Optionally create a transaction under Hũ Tiết Kiệm (20%)
    if (recordAsTransaction) {
      const depositTx: Transaction = {
        id: `tx-dep-${Date.now()}`,
        type: 'expense',
        jar: 'savings',
        categoryId: 'goal_2027',
        categoryName: 'Mục tiêu để dành 2027',
        categoryIcon: targetGoal.icon,
        amount,
        date: new Date().toISOString().slice(0, 10),
        note: `Tích lũy vào: ${targetGoal.title}`,
        createdAt: Date.now(),
      };
      setTransactions((prev) => [depositTx, ...prev]);
    }

    showToast(`Đã nạp ${formatVND(amount)} vào "${targetGoal.title}"`);
  };

  const handleDeleteGoal = (goalId: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== goalId));
    showToast('Đã xóa mục tiêu');
  };

  const handleLoadSample = () => {
    setTransactions(SAMPLE_TRANSACTIONS);
    setGoals(SAMPLE_GOALS);
    setSelectedMonth('2026-11');
    showToast('Đã nạp dữ liệu mẫu 50/30/20 thành công!');
  };

  const handleResetData = () => {
    if (
      window.confirm(
        'Bạn có chắc chắn muốn xóa tất cả dữ liệu để bắt đầu ghi chép tài chính thật?'
      )
    ) {
      setTransactions([]);
      setGoals([]);
      showToast('Đã đặt lại dữ liệu về trạng thái ban đầu');
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30">
      {/* Top Header */}
      <Header
        selectedMonth={selectedMonth}
        onMonthChange={setSelectedMonth}
        availableMonths={availableMonths}
        onLoadSample={handleLoadSample}
        hasTransactions={transactions.length > 0}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-lg mx-auto px-4 pt-3">
        {activeTab === 'dashboard' && (
          <DashboardView
            summary={summary}
            recentTransactions={transactions}
            goals={goals}
            onOpenQuickAdd={handleOpenQuickAdd}
            onNavigateTab={setActiveTab}
            onOpenQuickDeposit={() => {
              setActiveTab('goals');
            }}
          />
        )}

        {activeTab === 'transactions' && (
          <TransactionsView
            transactions={monthFilteredTransactions}
            onDeleteTransaction={handleDeleteTransaction}
            onOpenQuickAdd={() => handleOpenQuickAdd('necessity')}
          />
        )}

        {activeTab === 'goals' && (
          <GoalsView
            goals={goals}
            onCreateGoal={handleCreateGoal}
            onDepositToGoal={handleDepositToGoal}
            onDeleteGoal={handleDeleteGoal}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            transactions={transactions}
            onLoadSample={handleLoadSample}
            onResetData={handleResetData}
          />
        )}
      </main>

      {/* Quick Add Transaction Modal */}
      <QuickAddModal
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
        onSave={handleSaveTransaction}
        initialJar={quickAddInitialJar}
      />

      {/* Fixed Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenQuickAdd={() => handleOpenQuickAdd('necessity')}
      />

      {/* In-app Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-2xl border border-emerald-500/40 bg-slate-900/95 px-4 py-2.5 text-xs font-black text-emerald-300 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-200">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
