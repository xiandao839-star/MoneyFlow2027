import { Transaction, FinancialSummary, JarSummary } from '../types/finance';

export function calculateSummary(transactions: Transaction[]): FinancialSummary {
  let totalIncome = 0;
  let necessitySpent = 0;
  let personalSpent = 0;
  let savingsAllocated = 0;

  for (const t of transactions) {
    if (t.type === 'income') {
      totalIncome += t.amount;
    } else {
      if (t.jar === 'necessity') {
        necessitySpent += t.amount;
      } else if (t.jar === 'personal') {
        personalSpent += t.amount;
      } else if (t.jar === 'savings') {
        savingsAllocated += t.amount;
      }
    }
  }

  const totalExpense = necessitySpent + personalSpent + savingsAllocated;
  const balance = totalIncome - totalExpense;

  // Tính hạn mức 50/30/20 dựa trên Tổng Thu Nhập
  // Nếu chưa có thu nhập, dùng hạn mức mặc định 0
  const necessityBudget = Math.round(totalIncome * 0.5);
  const personalBudget = Math.round(totalIncome * 0.3);
  const savingsBudget = Math.round(totalIncome * 0.2);

  const getStatus = (spent: number, budget: number, isSavingsJar = false): 'safe' | 'warning' | 'danger' => {
    if (budget <= 0) return spent > 0 ? (isSavingsJar ? 'safe' : 'danger') : 'safe';
    const ratio = (spent / budget) * 100;
    if (isSavingsJar) {
      if (ratio >= 100) return 'safe';
      if (ratio >= 50) return 'warning';
      return 'danger';
    }
    if (ratio > 100) return 'danger';
    if (ratio >= 85) return 'warning';
    return 'safe';
  };

  const createJarSummary = (
    jar: 'necessity' | 'personal' | 'savings',
    name: string,
    desc: string,
    targetPercent: number,
    budget: number,
    spent: number,
    isSavings = false
  ): JarSummary => {
    const usageRatio = budget > 0 ? Math.round((spent / budget) * 100) : spent > 0 ? 100 : 0;
    return {
      jar,
      name,
      desc,
      targetPercent,
      budget,
      spent,
      remaining: Math.max(0, budget - spent),
      usageRatio,
      status: getStatus(spent, budget, isSavings),
    };
  };

  // Tỷ lệ tiết kiệm thực tế = (Tiền tích lũy + Số dư còn lại) / Tổng Thu * 100%
  const effectiveSavings = savingsAllocated + Math.max(0, balance);
  const savingsRate = totalIncome > 0 ? Math.min(100, Math.max(0, Math.round((effectiveSavings / totalIncome) * 100))) : 0;

  return {
    totalIncome,
    totalExpense,
    balance,
    savingsRate,
    jars: {
      necessity: createJarSummary(
        'necessity',
        'Hũ Thiết Yếu (50%)',
        'Tiền nhà, điện nước, ăn uống, xăng xe, y tế',
        50,
        necessityBudget,
        necessitySpent,
        false
      ),
      personal: createJarSummary(
        'personal',
        'Hũ Cá Nhân (30%)',
        'Cà phê, mua sắm, giải trí, sở thích, du lịch',
        30,
        personalBudget,
        personalSpent,
        false
      ),
      savings: createJarSummary(
        'savings',
        'Hũ Tiết Kiệm (20%)',
        'Quỹ khẩn cấp, tích vàng, mục tiêu để dành 2027',
        20,
        savingsBudget,
        savingsAllocated,
        true
      ),
    },
  };
}
