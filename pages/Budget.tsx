
import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { AVAILABLE_CATEGORIES, getBudgetConfigs, getTransactions, saveBudgetConfig } from '../constants';
import { Transaction, BudgetCategory } from '../types';

const Budget: React.FC = () => {
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [budgetConfigs, setBudgetConfigs] = useState<BudgetCategory[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [configs, txs] = await Promise.all([
          getBudgetConfigs(),
          getTransactions()
        ]);
        setBudgetConfigs(configs);
        setTransactions(txs);
      } catch (err) {
        console.error('Error fetching budget data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Calculate real-time stats for each budget category
  const activeBudgets = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    return budgetConfigs.map((config) => {
      const catTransactions = transactions.filter(t =>
        t.category === config.name &&
        t.type === 'expense' &&
        new Date(t.date).getMonth() === currentMonth &&
        new Date(t.date).getFullYear() === currentYear
      );

      const spent = catTransactions.reduce((acc, t) => acc + Math.abs(t.amount), 0);

      return {
        ...config,
        spent,
        transactions: catTransactions.length
      };
    });
  }, [budgetConfigs, transactions]);

  // Overall stats
  const totalBudget = activeBudgets.reduce((acc, curr) => acc + curr.total, 0);
  const totalSpent = activeBudgets.reduce((acc, curr) => acc + curr.spent, 0);
  const remaining = Math.max(0, totalBudget - totalSpent);
  const overallProgress = totalBudget > 0 ? Math.min(100, (totalSpent / totalBudget) * 100) : 0;

  const handleAddCategory = async (category: any) => {
    if (budgetConfigs.find(b => b.name === category.name)) {
      setShowAddCategory(false);
      return;
    }

    const newConfig: Omit<BudgetCategory, 'spent' | 'transactions'> = {
      name: category.name,
      total: 1000, // Default budget limit
      icon: category.icon,
      color: category.color || 'bg-pastel-mint'
    };

    try {
      await saveBudgetConfig(newConfig);
      // Refresh configs
      const updated = await getBudgetConfigs();
      setBudgetConfigs(updated);
    } catch (err) {
      console.error('Error saving budget config:', err);
      alert('Failed to save budget category.');
    } finally {
      setShowAddCategory(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 pt-12">
        <Link to="/dashboard" className="text-[#131616] dark:text-gray-100 flex size-12 shrink-0 items-center justify-start cursor-pointer">
          <span className="material-symbols-outlined text-2xl">chevron_left</span>
        </Link>
        <h2 className="text-[#131616] dark:text-gray-100 text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center rounded-lg h-12 bg-transparent text-[#131616] dark:text-gray-100">
            <span className="material-symbols-outlined text-2xl">settings</span>
          </button>
        </div>
      </header>

      <main className="px-4 pb-32">
        {/* Overview Circular Chart */}
        <div className="flex flex-col items-center py-6">
          <div className="relative w-full max-w-[240px]">
            <svg className="block m-auto" viewBox="0 0 36 36" width="220" height="220">
              <path className="fill-none stroke-zinc-100 dark:stroke-zinc-800" strokeWidth="2.8" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"></path>
              <path
                className="fill-none stroke-primary transition-all duration-1000"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeDasharray={`${overallProgress}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              ></path>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[15px] font-bold text-gray-500 dark:text-gray-400">Spent</span>
              <span className="text-4xl font-extrabold tracking-tight">¥{totalSpent.toLocaleString(undefined, { minimumFractionDigits: 0 })}</span>
              <span className="text-[11px] font-bold text-primary uppercase mt-1 tracking-wider">{overallProgress.toFixed(0)}% of budget</span>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-gray-500 dark:text-gray-400 text-[15px] font-medium">¥{remaining.toLocaleString()} remaining of ¥{totalBudget.toLocaleString()} budget</p>
          </div>
        </div>

        {/* Categories Section Header */}
        <div className="flex items-center justify-between pt-6 pb-4 px-1">
          <h3 className="text-xl font-bold tracking-tight">Categories</h3>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowAddCategory(true)}
              className="flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary active:scale-90 transition-transform"
            >
              <span className="material-symbols-outlined text-[20px]">add</span>
            </button>
          </div>
        </div>

        {/* Categories List */}
        <div className="space-y-4">
          {activeBudgets.length === 0 ? (
            <div className="text-center py-10 bg-zinc-50 dark:bg-zinc-800/50 rounded-3xl border-2 border-dashed border-zinc-100 dark:border-zinc-800">
              <p className="text-zinc-400 font-bold text-sm">No budget categories set yet.</p>
            </div>
          ) : (
            activeBudgets.map((cat: any, idx: number) => {
              const progress = cat.total > 0 ? (cat.spent / cat.total) * 100 : 0;
              return (
                <div key={idx} className="bg-white dark:bg-zinc-800 p-5 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-700 active:scale-[0.98] transition-transform animate-in fade-in slide-in-from-bottom-2 duration-300" style={{ animationDelay: `${idx * 50}ms` }}>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 ${cat.color} bg-opacity-20 rounded-xl`}>
                        <span className={`material-symbols-outlined text-opacity-100 text-primary`}>
                          {cat.icon}
                        </span>
                      </div>
                      <div className="max-w-[120px]">
                        <p className="text-[16px] font-extrabold leading-tight truncate">{cat.name}</p>
                        <p className="text-[13px] text-gray-500 dark:text-zinc-400 font-medium">{cat.transactions} transactions</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[16px] font-extrabold">¥{cat.spent.toLocaleString()}</p>
                      <p className="text-[12px] text-gray-400 font-bold">/ ¥{cat.total.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-700 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-primary h-full rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>

      {/* Category Creation Overlay */}
      {showAddCategory && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 backdrop-blur-sm px-4 pb-8">
          <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Add to Budget</h3>
              <button onClick={() => setShowAddCategory(false)} className="size-10 flex items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 px-1">Choose Category</p>
            <div className="grid grid-cols-4 gap-4 mb-8">
              {AVAILABLE_CATEGORIES.filter(c => c.name !== 'Income').map((domain) => (
                <button
                  key={domain.name}
                  className="flex flex-col items-center gap-2 group"
                  onClick={() => handleAddCategory(domain)}
                >
                  <div className={`size-14 rounded-2xl ${domain.color} bg-opacity-20 flex items-center justify-center text-primary group-active:scale-90 transition-transform`}>
                    <span className="material-symbols-outlined text-2xl">{domain.icon}</span>
                  </div>
                  <span className="text-[10px] font-bold text-center leading-tight truncate w-full">{domain.name}</span>
                </button>
              ))}
            </div>

            <p className="text-center text-zinc-400 text-xs font-medium italic">
              New categories will be added with a default limit of ¥1,000.
            </p>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Budget;
