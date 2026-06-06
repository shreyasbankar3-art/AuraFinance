import { User, Asset, Transaction, Goal, Insight, MonthlySummary } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex@aura.finance',
  phone: '+1 234 567 8900',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  monthlyIncome: 8500,
  savingsTarget: 2000,
};

export const mockAssets: Asset[] = [
  { id: '1', name: 'Bank Balance', value: 12500, icon: 'landmark', color: '#8B5CF6' },
  { id: '2', name: 'Fixed Deposit', value: 45000, icon: 'lock', color: '#06B6D4' },
  { id: '3', name: 'Gold', value: 28000, icon: 'coins', color: '#F59E0B' },
  { id: '4', name: 'Cash', value: 3500, icon: 'banknote', color: '#10B981' },
  { id: '5', name: 'Investments', value: 62000, icon: 'trending-up', color: '#EC4899' },
];

export const mockTransactions: Transaction[] = [
  { id: '1', title: 'Salary', amount: 8500, type: 'income', category: 'Salary', date: '2024-01-15', icon: 'briefcase' },
  { id: '2', title: 'Grocery', amount: 450, type: 'expense', category: 'Food', date: '2024-01-14', icon: 'shopping-cart' },
  { id: '3', title: 'Freelance', amount: 1200, type: 'income', category: 'Freelance', date: '2024-01-13', icon: 'laptop' },
  { id: '4', title: 'Electricity', amount: 180, type: 'expense', category: 'Utilities', date: '2024-01-12', icon: 'zap' },
  { id: '5', title: 'Restaurant', amount: 320, type: 'expense', category: 'Food', date: '2024-01-11', icon: 'utensils' },
  { id: '6', title: 'Investment Return', amount: 850, type: 'income', category: 'Investment', date: '2024-01-10', icon: 'line-chart' },
  { id: '7', title: 'Transport', amount: 150, type: 'expense', category: 'Transport', date: '2024-01-09', icon: 'car' },
  { id: '8', title: 'Subscription', amount: 45, type: 'expense', category: 'Entertainment', date: '2024-01-08', icon: 'play-circle' },
];

export const mockGoals: Goal[] = [
  { id: '1', name: 'Emergency Fund', targetAmount: 10000, currentAmount: 7500, deadline: '2024-06-30', icon: 'shield', color: '#8B5CF6' },
  { id: '2', name: 'Vacation', targetAmount: 5000, currentAmount: 3200, deadline: '2024-08-15', icon: 'plane', color: '#06B6D4' },
  { id: '3', name: 'New Car', targetAmount: 25000, currentAmount: 12000, deadline: '2025-01-01', icon: 'car', color: '#F59E0B' },
  { id: '4', name: 'Home Down Payment', targetAmount: 50000, currentAmount: 28000, deadline: '2025-06-30', icon: 'home', color: '#10B981' },
];

export const mockInsights: Insight[] = [
  { id: '1', title: 'Spending Alert', description: 'Your food expenses are 15% higher than last month. Consider meal planning.', type: 'warning', icon: 'alert-triangle' },
  { id: '2', title: 'Great Progress', description: 'You\'ve saved 75% of your emergency fund goal. Keep it up!', type: 'success', icon: 'check-circle' },
  { id: '3', title: 'Investment Tip', description: 'Consider diversifying your portfolio with index funds for better long-term returns.', type: 'tip', icon: 'lightbulb' },
  { id: '4', title: 'Subscription Review', description: 'You have 5 active subscriptions. Cancel unused ones to save $45/month.', type: 'tip', icon: 'scissors' },
  { id: '5', title: 'Savings Goal', description: 'At your current rate, you\'ll reach your vacation goal 2 months early!', type: 'success', icon: 'target' },
];

export const mockMonthlySummary: MonthlySummary = {
  income: 9700,
  expenses: 5245,
  savings: 4455,
  savingsRate: 45.9,
};
