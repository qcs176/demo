
export interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  time: string;
  type: 'income' | 'expense';
  icon: string;
}

export interface BudgetCategory {
  name: string;
  spent: number;
  total: number;
  transactions: number;
  color: string;
  icon: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  currency: string;
}
