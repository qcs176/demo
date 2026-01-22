
import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { INITIAL_USER } from '../constants';
import { useNavigate, Link } from 'react-router-dom';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <Layout>
      <div className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 flex items-center justify-between pt-12">
        <Link to="/dashboard" className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-zinc-800 whisper-shadow cursor-pointer">
          <span className="material-symbols-outlined text-lg">chevron_left</span>
        </Link>
        <h1 className="text-lg font-bold tracking-tight">Profile</h1>
        <div className="size-10"></div>
      </div>

      <main className="pb-24">
        <div className="flex flex-col items-center py-8 px-4">
          <div className="relative">
            <div className="size-28 rounded-full bg-cover bg-center border-4 border-white dark:border-zinc-800 whisper-shadow" style={{ backgroundImage: `url(${INITIAL_USER.avatar})` }}></div>
            <div className="absolute bottom-1 right-1 bg-primary text-white p-1.5 rounded-full border-2 border-white dark:border-zinc-800 cursor-pointer shadow-md active:scale-90 transition-transform">
              <span className="material-symbols-outlined text-sm block">edit</span>
            </div>
          </div>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight">{INITIAL_USER.name}</h2>
          <p className="text-gray-500 dark:text-zinc-400 text-[15px] font-medium">{INITIAL_USER.email}</p>
        </div>

        <div className="px-4 space-y-6">
          <section>
            <h3 className="px-1 mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">Account</h3>
            <div className="bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden whisper-shadow border border-zinc-100 dark:border-zinc-700">
              <Link to="/profile/account" className="flex items-center gap-4 p-5 border-b border-zinc-50 dark:border-zinc-700 active:bg-zinc-50 dark:active:bg-zinc-700/50 transition-colors cursor-pointer group">
                <div className="size-11 flex items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <p className="flex-1 text-[16px] font-extrabold">Account Settings</p>
                <span className="material-symbols-outlined text-gray-400 text-lg group-hover:translate-x-1 transition-transform">chevron_right</span>
              </Link>
              <Link to="/profile/security" className="flex items-center gap-4 p-5 active:bg-zinc-50 dark:active:bg-zinc-700/50 transition-colors cursor-pointer group">
                <div className="size-11 flex items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500">
                  <span className="material-symbols-outlined">shield_person</span>
                </div>
                <p className="flex-1 text-[16px] font-extrabold">Security & Privacy</p>
                <span className="material-symbols-outlined text-gray-400 text-lg group-hover:translate-x-1 transition-transform">chevron_right</span>
              </Link>
            </div>
          </section>

          <section>
            <h3 className="px-1 mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">Preferences</h3>
            <div className="bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden whisper-shadow border border-zinc-100 dark:border-zinc-700">
              <div className="flex items-center gap-4 p-5 border-b border-zinc-50 dark:border-zinc-700 group">
                <div className="size-11 flex items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-500">
                  <span className="material-symbols-outlined">currency_exchange</span>
                </div>
                <p className="flex-1 text-[16px] font-extrabold">Currency Preference</p>
                <select className="bg-transparent border-none text-primary font-black text-[15px] focus:ring-0 cursor-pointer pr-8">
                  <option value="CNY">CNY ¥</option>
                  <option value="USD">USD $</option>
                  <option value="EUR">EUR €</option>
                </select>
              </div>
              <div className="flex items-center gap-4 p-5 border-b border-zinc-50 dark:border-zinc-700 group">
                <div className="size-11 flex items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-900/20 text-sky-500">
                  <span className="material-symbols-outlined">dark_mode</span>
                </div>
                <p className="flex-1 text-[16px] font-extrabold">Theme</p>
                <select 
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="bg-transparent border-none text-gray-400 text-[14px] font-bold focus:ring-0 cursor-pointer pr-8"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>
              <div className="flex items-center gap-4 p-5 active:bg-zinc-50 dark:active:bg-zinc-700/50 transition-colors cursor-pointer group">
                <div className="size-11 flex items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-500">
                  <span className="material-symbols-outlined">ios_share</span>
                </div>
                <p className="flex-1 text-[16px] font-extrabold">Export Data</p>
                <span className="material-symbols-outlined text-gray-400 text-lg group-hover:translate-x-1 transition-transform">chevron_right</span>
              </div>
            </div>
          </section>

          <div className="pt-4">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-3 bg-rose-50 dark:bg-rose-900/20 text-rose-500 py-5 rounded-2xl text-[16px] font-black active:scale-[0.98] transition-all shadow-sm"
            >
              <span className="material-symbols-outlined">logout</span>
              Log Out
            </button>
          </div>

          <div className="text-center py-6">
            <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-[0.3em]">MintFold v2.4.0</p>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default Profile;
