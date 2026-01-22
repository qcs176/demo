import { Transaction, BudgetCategory, UserProfile } from './types';
import { supabase } from './src/lib/supabase';

export const STORAGE_KEY = 'mintfold_transactions';
export const BUDGET_SETTING_KEY = 'mintfold_daily_limit';
export const BUDGET_CONFIG_KEY = 'mintfold_budget_configs';

export const INITIAL_USER: UserProfile = {
  name: 'Alex Rivera',
  email: 'alex.rivera@design.com',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCu-eSyu8Aqo4koor2IYdkopfTs7gcMus3Cm25GPDhFV5ZBlfQ9WxQGwufjGy7eLalrmHHJi2Od20qt-lOi-bR4St7K27hO8OFF1X6b6grSYJLoTTL_j5pMDWAc9KJGHOUoY-RjpakR46gf7Zsij0x0g3TjIqRjnsW5WpYZJnTDVEFGpAkbp89ydhuP88y1UuLM6Bn3iUU1ZDbWvP1sE5t6NDG6610gT2aQ5zI08gJUvk7Z3U4O6f6a6aqo-K7K8cHP7NglkyFe9C4',
  currency: 'CNY ¥'
};

export const AVAILABLE_CATEGORIES = [
  { name: 'Income', icon: 'payments', color: 'bg-emerald-500' },
  { name: 'Food & Dining', icon: 'restaurant', color: 'bg-mint' },
  { name: 'Transport', icon: 'directions_car', color: 'bg-pastel-peach' },
  { name: 'Shopping', icon: 'shopping_bag', color: 'bg-pastel-rose' },
  { name: 'Health', icon: 'medical_services', color: 'bg-sky-100' },
  { name: 'Education', icon: 'school', color: 'bg-amber-100' },
  { name: 'Entertainment', icon: 'movie', color: 'bg-purple-100' },
  { name: 'Housing', icon: 'home', color: 'bg-emerald-100' },
  { name: 'Travel', icon: 'flight', color: 'bg-indigo-100' }
];

export const getTransactions = async (): Promise<Transaction[]> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', user.id)
    .order('date', { ascending: false });

  if (error) {
    console.error('Error fetching transactions:', error);
    return [];
  }

  return data as Transaction[];
};

export const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('transactions')
    .insert([{ ...transaction, user_id: user.id }])
    .select();

  if (error) throw error;
  return data[0];
};

export const INITIAL_BUDGET_CONFIGS = [
  { name: 'Food & Dining', total: 2000, icon: 'restaurant', color: 'bg-pastel-mint' },
  { name: 'Transport', total: 1000, icon: 'directions_car', color: 'bg-pastel-peach' },
  { name: 'Shopping', total: 2000, icon: 'shopping_bag', color: 'bg-pastel-rose' }
];

export const getBudgetConfigs = async (): Promise<BudgetCategory[]> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return INITIAL_BUDGET_CONFIGS.map(c => ({ ...c, spent: 0, transactions: 0 }));

  const { data, error } = await supabase
    .from('budgets')
    .select('*')
    .eq('user_id', user.id);

  if (error || !data || data.length === 0) {
    return INITIAL_BUDGET_CONFIGS.map(c => ({ ...c, spent: 0, transactions: 0 }));
  }

  // Combine with real transactions to calculate spent
  const transactions = await getTransactions();

  return data.map(budget => {
    const relevantTransactions = transactions.filter(t => t.category === budget.name);
    const spent = relevantTransactions.reduce((acc, t) => acc + (t.type === 'expense' ? Math.abs(t.amount) : 0), 0);
    return {
      ...budget,
      spent,
      transactions: relevantTransactions.length
    };
  });
};

export const saveBudgetConfig = async (config: Omit<BudgetCategory, 'spent' | 'transactions'>) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('budgets')
    .upsert({ ...config, user_id: user.id }, { onConflict: 'user_id,name' })
    .select();

  if (error) throw error;
  return data[0];
};

export const getUserProfile = async (): Promise<UserProfile> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return INITIAL_USER;

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error) return { ...INITIAL_USER, email: user.email || '' };
  return data as UserProfile;
};
