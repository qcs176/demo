
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const SecurityPrivacy: React.FC = () => {
  return (
    <Layout showNav={false}>
      <div className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 flex items-center justify-between pt-12">
        <Link to="/profile" className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-zinc-800 whisper-shadow">
          <span className="material-symbols-outlined text-lg">chevron_left</span>
        </Link>
        <h1 className="text-lg font-bold tracking-tight">Security & Privacy</h1>
        <div className="size-10"></div>
      </div>

      <main className="px-6 py-8 space-y-8">
        <section className="space-y-4">
          <h3 className="px-1 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">Security</h3>
          <div className="bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden whisper-shadow border border-zinc-100 dark:border-zinc-700">
            <button className="w-full flex items-center justify-between p-5 border-b border-zinc-50 dark:border-zinc-700 active:bg-zinc-50">
              <span className="font-bold text-[15px]">Change Password</span>
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-5 border-b border-zinc-50 dark:border-zinc-700 active:bg-zinc-50">
              <span className="font-bold text-[15px]">Biometric Login</span>
              <div className="w-10 h-6 bg-primary rounded-full relative flex items-center px-1">
                <div className="size-4 bg-white rounded-full ml-auto"></div>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-5 active:bg-zinc-50">
              <span className="font-bold text-[15px]">Two-Factor Authentication</span>
              <span className="text-primary font-bold text-xs uppercase">Off</span>
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="px-1 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">Privacy</h3>
          <div className="bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden whisper-shadow border border-zinc-100 dark:border-zinc-700">
            <button className="w-full flex items-center justify-between p-5 border-b border-zinc-50 dark:border-zinc-700 active:bg-zinc-50">
              <span className="font-bold text-[15px]">Data Sharing</span>
              <div className="w-10 h-6 bg-zinc-200 dark:bg-zinc-700 rounded-full relative flex items-center px-1">
                <div className="size-4 bg-white rounded-full"></div>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-5 active:bg-zinc-50">
              <span className="font-bold text-[15px]">Marketing Preferences</span>
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </button>
          </div>
        </section>

        <div className="pt-6">
          <button className="w-full flex items-center justify-center gap-2 text-rose-500 font-bold text-[15px]">
            <span className="material-symbols-outlined text-[20px]">delete_forever</span>
            Deactivate Account
          </button>
        </div>
      </main>
    </Layout>
  );
};

export default SecurityPrivacy;
