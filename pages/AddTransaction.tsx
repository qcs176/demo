
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { AVAILABLE_CATEGORIES, addTransaction } from '../constants';
import { Transaction } from '../types';

const AddTransaction: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(AVAILABLE_CATEGORIES[0]);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val !== '' && parseFloat(val) < 0) return;
    setAmount(val);
  };

  const handleSave = async () => {
    const parsedAmount = Math.abs(parseFloat(amount));
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;

    setLoading(true);
    try {
      const newTx: Omit<Transaction, 'id'> = {
        title: note || selectedCategory.name,
        category: selectedCategory.name,
        amount: selectedCategory.name === 'Income' ? parsedAmount : -parsedAmount,
        date: date,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: selectedCategory.name === 'Income' ? 'income' : 'expense',
        icon: selectedCategory.icon
      };

      await addTransaction(newTx);
      navigate('/dashboard');
    } catch (err) {
      console.error('Error saving transaction:', err);
      alert('Failed to save transaction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout showNav={false}>
      <div className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 pt-12 pb-4">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm text-zinc-800 dark:text-zinc-100">
            <span className="material-symbols-outlined text-[22px]">chevron_left</span>
          </button>
          <h2 className="text-zinc-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Add Transaction</h2>
          <div className="size-10"></div>
        </div>
      </div>

      <main className="px-6 py-4 space-y-8">
        {/* Amount Input */}
        <div className="flex flex-col items-center text-center py-6">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Total Amount</p>
          <div className="flex items-center justify-center gap-1">
            <span className="text-2xl font-bold text-gray-400">¥</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={handleAmountChange}
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === '-' || e.key === 'e') {
                  e.preventDefault();
                }
              }}
              className="bg-transparent border-none text-5xl font-black text-center focus:ring-0 p-0 w-48 placeholder:text-zinc-200 dark:placeholder:text-zinc-700"
            />
          </div>
        </div>

        {/* Category Picker */}
        <section>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 px-1">Select Category</p>
          <div className="grid grid-cols-4 gap-4">
            {AVAILABLE_CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat)}
                disabled={loading}
                className={`flex flex-col items-center gap-2 p-2 rounded-2xl transition-all ${selectedCategory.name === cat.name
                    ? 'bg-primary shadow-lg shadow-primary/20 ring-4 ring-primary/10'
                    : 'bg-white dark:bg-zinc-800'
                  }`}
              >
                <div className={`size-12 rounded-xl flex items-center justify-center ${selectedCategory.name === cat.name ? 'bg-white/20 text-white' : 'bg-primary/5 text-primary'
                  }`}>
                  <span className="material-symbols-outlined">{cat.icon}</span>
                </div>
                <span className={`text-[10px] font-bold text-center leading-tight truncate w-full ${selectedCategory.name === cat.name ? 'text-white' : 'text-zinc-500'
                  }`}>
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Transaction Details Form */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-zinc-800 rounded-2xl p-5 whisper-shadow border border-zinc-50 dark:border-zinc-700 space-y-4">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-gray-400">description</span>
              <input
                type="text"
                placeholder="Note (e.g. Dinner with Friends)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                disabled={loading}
                className="flex-1 bg-transparent border-none focus:ring-0 p-0 text-[15px] font-bold"
              />
            </div>
            <div className="h-px bg-zinc-50 dark:bg-zinc-700 w-full"></div>
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-gray-400">calendar_today</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                disabled={loading}
                className="flex-1 bg-transparent border-none focus:ring-0 p-0 text-[15px] font-bold"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={loading || !amount || parseFloat(amount) <= 0}
          className={`w-full py-5 rounded-2xl text-white font-black text-lg shadow-xl active:scale-95 transition-all ${(loading || !amount || parseFloat(amount) <= 0) ? 'bg-zinc-300 shadow-none cursor-not-allowed' : 'bg-primary shadow-primary/30'}`}
        >
          {loading ? 'Saving...' : 'Save Transaction'}
        </button>
      </main>
    </Layout>
  );
};

export default AddTransaction;
