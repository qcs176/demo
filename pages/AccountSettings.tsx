
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { INITIAL_USER } from '../constants';

const AccountSettings: React.FC = () => {
  return (
    <Layout showNav={false}>
      <div className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 flex items-center justify-between pt-12">
        <Link to="/profile" className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-zinc-800 whisper-shadow">
          <span className="material-symbols-outlined text-lg">chevron_left</span>
        </Link>
        <h1 className="text-lg font-bold tracking-tight">Account Settings</h1>
        <div className="size-10"></div>
      </div>

      <main className="px-6 py-8 space-y-6">
        <div className="flex flex-col items-center mb-8">
           <div className="size-24 rounded-full bg-cover bg-center border-4 border-white dark:border-zinc-800 whisper-shadow mb-4" style={{ backgroundImage: `url(${INITIAL_USER.avatar})` }}></div>
           <button className="text-primary font-bold text-sm">Change Photo</button>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400 px-1">Full Name</label>
            <input type="text" defaultValue={INITIAL_USER.name} className="w-full bg-white dark:bg-zinc-800 border-none rounded-xl h-14 px-5 text-[15px] font-bold shadow-sm focus:ring-2 focus:ring-primary/20" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400 px-1">Email Address</label>
            <input type="email" defaultValue={INITIAL_USER.email} className="w-full bg-white dark:bg-zinc-800 border-none rounded-xl h-14 px-5 text-[15px] font-bold shadow-sm focus:ring-2 focus:ring-primary/20" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400 px-1">Phone Number</label>
            <input type="tel" placeholder="+86 138 0000 0000" className="w-full bg-white dark:bg-zinc-800 border-none rounded-xl h-14 px-5 text-[15px] font-bold shadow-sm focus:ring-2 focus:ring-primary/20" />
          </div>
        </div>

        <div className="pt-10">
          <button className="w-full bg-primary hover:bg-primary-hover text-white h-14 rounded-xl font-bold text-[16px] shadow-lg shadow-primary/20 transition-all active:scale-[0.98]">
            Save Changes
          </button>
        </div>
      </main>
    </Layout>
  );
};

export default AccountSettings;
