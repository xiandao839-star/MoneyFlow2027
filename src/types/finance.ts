export type TransactionType = 'income' | 'expense';

export type JarType = 'necessity' | 'personal' | 'savings';

export interface Category {
  id: string;
  name: string;
  icon: string;
  jar: JarType | 'income';
  type: TransactionType;
  color: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  jar: JarType | 'income';
  categoryId: string;
  categoryName: string;
  categoryIcon: string;
  amount: number;
  date: string; // YYYY-MM-DD
  note: string;
  createdAt: number;
}

export interface SavingsGoal {
  id: string;
  title: string;
  icon: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string; // e.g. "Tháng 12/2027"
  note?: string;
  createdAt: number;
}

export interface JarSummary {
  jar: JarType;
  name: string;
  desc: string;
  targetPercent: number; // 50, 30, 20
  budget: number; // Tự động tính = targetPercent% * Tổng Thu
  spent: number; // Tổng tiền đã chi thực tế
  remaining: number; // Hạn mức còn lại
  usageRatio: number; // spent / budget * 100
  status: 'safe' | 'warning' | 'danger'; // <80% safe, 80-100% warning, >100% danger
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  savingsRate: number; // (Income - Expense) / Income * 100%
  jars: Record<JarType, JarSummary>;
}

export type ActiveTab = 'dashboard' | 'transactions' | 'goals' | 'settings';
