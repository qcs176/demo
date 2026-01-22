
import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { getTransactions } from '../constants';
import { Transaction } from '../types';

const Transactions: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'today' | 'yesterday' | 'custom'>('today');
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  // Helper to get consistent date strings
  const dates = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    return { today, yesterday };
  }, []);

  // Update transaction list from Supabase
  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        const data = await getTransactions();
        setAllTransactions(data);
      } catch (err) {
        console.error('Error fetching transactions:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  const filteredData = useMemo(() => {
    let result = [];
    if (activeTab === 'today') {
      result = allTransactions.filter(t => t.date === dates.today);
    } else if (activeTab === 'yesterday') {
      result = allTransactions.filter(t => t.date === dates.yesterday);
    } else {
      result = [...allTransactions];
    }
    // Always sort by date (desc) and then by time if available
    return result.sort((a, b) => b.date.localeCompare(a.date) || (b.time || '').localeCompare(a.time || ''));
  }, [activeTab, allTransactions, dates]);

  const stats = useMemo(() => {
    const income = filteredData.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
    const expense = filteredData.filter(t => t.type === 'expense').reduce((acc, curr) => acc + Math.abs(curr.amount), 0);
    const net = income - expense;
    return { income, expense, net };
  }, [filteredData]);

  return (
    <Layout>
      <div className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 pt-12 pb-4">
        <div className="flex items-center justify-between">
          <Link to="/dashboard" className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm text-zinc-800 dark:text-zinc-100">
            <span className="material-symbols-outlined text-[22px]">chevron_left</span>
          </Link>
          <h2 className="text-zinc-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Transaction History</h2>
          <button className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm text-zinc-800 dark:text-zinc-100">
            <span className="material-symbols-outlined text-[22px]">search</span>
          </button>
        </div>
      </div>

      <div className="px-6 py-4">
        <div className="flex h-12 items-center justify-between rounded-xl bg-zinc-200/50 dark:bg-zinc-800/50 p-1.5 shadow-inner">
          <button
            onClick={() => setActiveTab('today')}
            className={`flex h-full grow items-center justify-center rounded-lg transition-all text-[14px] font-extrabold ${activeTab === 'today' ? 'bg-white dark:bg-zinc-700 shadow-sm text-primary' : 'text-zinc-500'}`}
          >
            Today
          </button>
          <button
            onClick={() => setActiveTab('yesterday')}
            className={`flex h-full grow items-center justify-center rounded-lg transition-all text-[14px] font-extrabold ${activeTab === 'yesterday' ? 'bg-white dark:bg-zinc-700 shadow-sm text-primary' : 'text-zinc-500'}`}
          >
            Yesterday
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`flex h-full grow items-center justify-center rounded-lg transition-all text-[14px] font-extrabold gap-1 ${activeTab === 'custom' ? 'bg-white dark:bg-zinc-700 shadow-sm text-primary' : 'text-zinc-500'}`}
          >
            <span className="material-symbols-outlined text-lg">calendar_today</span>
            Custom
          </button>
        </div>
      </div>

      <div className="px-6 pb-20 space-y-8">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div>
            <div className="flex items-end justify-between mb-4 px-1">
              <h3 className="text-zinc-900 dark:text-white text-xl font-extrabold tracking-tight capitalize">{activeTab}</h3>
              <div className="text-right">
                <p className="text-zinc-400 dark:text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
                  Net Summary
                </p>
                <p className={`text-[13px] font-black ${stats.net >= 0 ? 'text-primary' : 'text-rose-500'}`}>
                  {stats.net >= 0 ? '+' : ''}¥{stats.net.toFixed(2)}
                </p>
              </div>
            </div>

            {filteredData.length === 0 ? (
              <div className="py-16 text-center bg-white/50 dark:bg-zinc-800/20 rounded-3xl border-2 border-dashed border-zinc-100 dark:border-zinc-800">
                <span className="material-symbols-outlined text-5xl text-zinc-300 mb-2">receipt_long</span>
                <p className="text-zinc-400 font-bold text-sm">No records found for {activeTab}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredData.map(tx => (
                  <div key={tx.id} className="flex items-center gap-4 bg-white dark:bg-zinc-800/40 p-4 rounded-2xl shadow-sm border border-white dark:border-zinc-800 active:scale-[0.98] transition-transform">
                    <div className={`flex items-center justify-center rounded-2xl shrink-0 size-12 ${tx.type === 'expense' ? 'bg-rose-50 dark:bg-rose-900/20 text-rose-500' : 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500'}`}>
                      <span className="material-symbols-outlined text-[24px]">{tx.icon}</span>
                    </div>
                    <div className="flex flex-1 flex-col justify-center overflow-hidden">
                      <p className="text-zinc-900 dark:text-zinc-100 text-[15px] font-extrabold leading-tight truncate">{tx.title}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-zinc-400 dark:text-zinc-500 text-[11px] font-bold">{tx.date}</span>
                        <span className="text-zinc-300 dark:text-zinc-600">•</span>
                        <span className="text-zinc-400 dark:text-zinc-500 text-[11px] font-medium truncate">{tx.category} {tx.time ? `• ${tx.time}` : ''}</span>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className={`${tx.type === 'income' ? 'text-primary' : 'text-rose-500'} text-[16px] font-black`}>
                        {tx.type === 'income' ? '+' : '-'}¥{Math.abs(tx.amount).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Transactions;
