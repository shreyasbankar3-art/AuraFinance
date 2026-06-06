import { create } from 'zustand';
import { User, Asset, Transaction, Goal, Insight, MonthlySummary } from '../types';
import { mockUser, mockAssets, mockTransactions, mockGoals, mockInsights, mockMonthlySummary } from '../data/mockData';

interface AppState {
  user: User | null;
  assets: Asset[];
  transactions: Transaction[];
  goals: Goal[];
  insights: Insight[];
  monthlySummary: MonthlySummary;
  isLoggedIn: boolean;
  
  setUser: (user: User | null) => void;
  addTransaction: (transaction: Transaction) => void;
  addGoal: (goal: Goal) => void;
  updateGoal: (id: string, currentAmount: number) => void;
  login: () => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  user: mockUser,
  assets: mockAssets,
  transactions: mockTransactions,
  goals: mockGoals,
  insights: mockInsights,
  monthlySummary: mockMonthlySummary,
  isLoggedIn: true,
  
  setUser: (user) => set({ user }),
  
  addTransaction: (transaction) => set((state) => ({
    transactions: [transaction, ...state.transactions],
  })),
  
  addGoal: (goal) => set((state) => ({
    goals: [...state.goals, goal],
  })),
  
  updateGoal: (id, currentAmount) => set((state) => ({
    goals: state.goals.map((goal) =>
      goal.id === id ? { ...goal, currentAmount } : goal
    ),
  })),
  
  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false }),
}));
