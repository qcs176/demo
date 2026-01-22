
import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { getUserProfile, getTransactions, BUDGET_SETTING_KEY, INITIAL_USER } from '../constants';
import { getFinancialInsights } from '../geminiService';
import { Transaction, UserProfile } from '../types';

const Dashboard: React.FC = () => {
  const [insight, setInsight] = useState<string>("Analyzing your spending habits to provide helpful tips for your financial journey...");
  const [showFullInsight, setShowFullInsight] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [customLimit, setCustomLimit] = useState<string>('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER);
  const [loading, setLoading] = useState(true);

  // Initial daily limit logic: Storage > 200
  const [dailyLimit, setDailyLimit] = useState<number>(() => {
    const saved = localStorage.getItem(BUDGET_SETTING_KEY);
    return saved ? parseFloat(saved) : 200;
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [txs, profile] = await Promise.all([
          getTransactions(),
          getUserProfile()
        ]);
        setTransactions(txs);
        setUserProfile(profile);

        // Dynamic insight
        const aiInsight = await getFinancialInsights(txs);
        setInsight(aiInsight);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Stats calculation
  const stats = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + Math.abs(t.amount), 0);

    const todayExpenses = transactions
      .filter(t => t.type === 'expense' && t.date === todayStr)
      .reduce((acc, t) => acc + Math.abs(t.amount), 0);

    const dailyRemaining = Math.max(0, dailyLimit - todayExpenses);
    const dailyProgress = Math.min(100, (todayExpenses / dailyLimit) * 100);

    return { totalIncome, totalExpenses, dailyRemaining, dailyProgress, todayExpenses };
  }, [transactions, dailyLimit]);

  const handleSaveBudget = () => {
    const val = parseFloat(customLimit);
    if (!isNaN(val) && val >= 0) {
      localStorage.setItem(BUDGET_SETTING_KEY, val.toString());
      setDailyLimit(val);
      setShowBudgetModal(false);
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
      <header className="flex items-center px-6 py-4 justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10 pt-12">
        <div className="flex items-center gap-3">
          <div className="bg-primary/20 rounded-full p-1 border-2 border-primary/10">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: `url(${userProfile.avatar})` }}></div>
          </div>
          <div>
            <p className="text-[#63837b] text-xs font-medium uppercase tracking-widest">Welcome</p>
            <h2 className="text-[#121716] dark:text-white text-lg font-bold leading-tight">{userProfile.name}</h2>
          </div>
        </div>
        <button className="size-11 flex items-center justify-center rounded-xl bg-white dark:bg-zinc-800 shadow-sm text-[#121716] dark:text-white">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <main className="px-6 space-y-6 mt-4">
        {/* Insight Card */}
        <div className="bg-pastel-mint/30 dark:bg-primary/10 p-5 rounded-3xl border border-primary/20 flex flex-col gap-1 transition-all">
          <div className="flex gap-3 items-start">
            <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-[20px]">auto_awesome</span>
            </div>
            <p className={`text-[14px] font-bold leading-relaxed text-zinc-700 dark:text-zinc-300 italic ${!showFullInsight ? 'line-clamp-2' : ''}`}>
              {insight}
            </p>
          </div>
          <div className="flex justify-end mt-1">
            <button
              onClick={() => setShowFullInsight(!showFullInsight)}
              className="text-primary text-[11px] font-black uppercase tracking-wider flex items-center gap-1 active:scale-95 px-2 py-1 bg-white/50 dark:bg-zinc-800/50 rounded-lg"
            >
              {showFullInsight ? 'Show Less' : 'View All'}
              <span className="material-symbols-outlined text-[14px]">
                {showFullInsight ? 'expand_less' : 'expand_more'}
              </span>
            </button>
          </div>
        </div>

        {/* Daily Budget Card */}
        <div className="bg-white dark:bg-zinc-800/80 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#eff2f1] dark:border-zinc-700">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-[#63837b] text-sm font-medium">Daily Budget Remaining</p>
                <button
                  onClick={() => {
                    setCustomLimit(dailyLimit.toString());
                    setShowBudgetModal(true);
                  }}
                  className="flex items-center justify-center size-5 rounded-full bg-zinc-100 dark:bg-zinc-700 text-zinc-400 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[14px]">edit</span>
                </button>
              </div>
              <h1 className="text-4xl font-black tracking-tight text-[#121716] dark:text-white">¥{stats.dailyRemaining.toFixed(2)}</h1>
            </div>
            <div className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${stats.dailyRemaining > 0 ? 'bg-primary/10 text-primary' : 'bg-rose-100 text-rose-500'}`}>
              {stats.dailyRemaining > 0 ? 'SAFE' : 'LIMIT REACHED'}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-semibold text-[#63837b]">
              <span>Spent: ¥{stats.todayExpenses.toFixed(2)}</span>
              <span>Daily Limit: ¥{dailyLimit.toFixed(2)}</span>
            </div>
            <div className="h-3 w-full bg-[#f0f4f3] dark:bg-zinc-700 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${stats.dailyProgress}%` }}></div>
            </div>
          </div>
        </div>

        {/* Income/Expenses Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-emerald-50/50 dark:bg-emerald-900/10 p-5 rounded-3xl border border-emerald-100 dark:border-emerald-900/30 flex flex-col justify-between aspect-square">
            <div className="size-10 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center text-emerald-500 shadow-sm">
              <span className="material-symbols-outlined">trending_up</span>
            </div>
            <div className="overflow-hidden">
              <p className="text-[14px] font-bold text-[#63837b]">Income</p>
              <p className="text-xl font-black text-emerald-600 dark:text-emerald-400 truncate">¥{stats.totalIncome.toLocaleString()}</p>
            </div>
          </div>
          <div className="bg-rose-50/50 dark:bg-rose-900/10 p-5 rounded-3xl border border-rose-100 dark:border-rose-900/30 flex flex-col justify-between aspect-square">
            <div className="size-10 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center text-rose-500 shadow-sm">
              <span className="material-symbols-outlined">trending_down</span>
            </div>
            <div className="overflow-hidden">
              <p className="text-[14px] font-bold text-[#63837b]">Expenses</p>
              <p className="text-xl font-black text-rose-600 dark:text-rose-400 truncate">¥{stats.totalExpenses.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <section className="space-y-4 pb-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black tracking-tight">Recent Activity</h2>
            <Link to="/transactions" className="text-primary text-[14px] font-bold">View All</Link>
          </div>
          <div className="space-y-3">
            {transactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 bg-white dark:bg-zinc-800/80 rounded-2xl border border-[#eff2f1] dark:border-zinc-700 active:scale-[0.98] transition-transform">
                <div className="flex items-center gap-4">
                  <div className={`size-11 rounded-xl ${tx.type === 'income' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500' : 'bg-rose-50 dark:bg-rose-900/20 text-rose-500'} flex items-center justify-center`}>
                    <span className="material-symbols-outlined text-[24px]">{tx.icon}</span>
                  </div>
                  <div className="overflow-hidden max-w-[140px]">
                    <p className="text-[15px] font-black leading-tight truncate">{tx.title}</p>
                    <p className="text-[12px] text-[#63837b] mt-0.5 truncate">{tx.category} • {tx.date}</p>
                  </div>
                </div>
                <p className={`text-[15px] font-black ${tx.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {tx.type === 'income' ? '+' : '-'}¥{Math.abs(tx.amount).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Budget Limit Modal */}
      {showBudgetModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-6">
          <div className="w-full max-w-[320px] bg-white dark:bg-zinc-900 rounded-3xl p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <h3 className="text-xl font-black mb-1">Set Daily Budget</h3>

            <div className="relative mb-8 pt-4">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-black text-zinc-400">¥</span>
              <input
                type="number"
                value={customLimit}
                onChange={(e) => setCustomLimit(e.target.value)}
                placeholder="0.00"
                className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-transparent focus:border-primary/30 rounded-2xl h-16 pl-10 pr-4 text-2xl font-black focus:ring-0 transition-all"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowBudgetModal(false)}
                className="flex-1 py-4 rounded-xl text-zinc-500 dark:text-zinc-400 font-bold text-sm bg-zinc-100 dark:bg-zinc-800 active:scale-95 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveBudget}
                className="flex-1 py-4 rounded-xl text-white font-bold text-sm bg-primary shadow-lg shadow-primary/20 active:scale-95 transition-all"
              >
                Save Limit
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Dashboard;
