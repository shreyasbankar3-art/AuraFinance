export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  monthlyIncome: number;
  savingsTarget: number;
}

export interface Asset {
  id: string;
  name: string;
  value: number;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  icon: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  icon: string;
  color: string;
}

export interface Insight {
  id: string;
  title: string;
  description: string;
  type: 'tip' | 'warning' | 'success';
  icon: string;
}

export interface MonthlySummary {
  income: number;
  expenses: number;
  savings: number;
  savingsRate: number;
}
