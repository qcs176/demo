
import React from 'react';
import { NavLink, Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, showNav = true }) => {
  return (
    <div className="max-w-md mx-auto min-h-screen bg-background-light dark:bg-background-dark relative shadow-2xl overflow-x-hidden flex flex-col">
      <div className="flex-1 pb-24">
        {children}
      </div>

      {showNav && (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border-t border-[#eff2f1] dark:border-zinc-800 px-4 pb-8 pt-3 flex justify-around items-center z-50">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-primary' : 'text-[#63837b] dark:text-zinc-500'}`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`px-4 py-1.5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-pastel-mint dark:bg-primary/20' : ''}`}>
                  <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>grid_view</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
              </>
            )}
          </NavLink>

          <NavLink
            to="/transactions"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-primary' : 'text-[#63837b] dark:text-zinc-500'}`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`px-4 py-1.5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-pastel-mint dark:bg-primary/20' : ''}`}>
                  <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>receipt_long</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider">History</span>
              </>
            )}
          </NavLink>

          {/* Central Add Button */}
          <Link
            to="/add-transaction"
            className="flex flex-col items-center -translate-y-4 transition-transform active:scale-90"
          >
            <div className="size-14 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 border-4 border-white dark:border-zinc-900">
              <span className="material-symbols-outlined text-[32px]">add</span>
            </div>
          </Link>

          <NavLink
            to="/budget"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-primary' : 'text-[#63837b] dark:text-zinc-500'}`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`px-4 py-1.5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-pastel-mint dark:bg-primary/20' : ''}`}>
                  <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>account_balance_wallet</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider">Budget</span>
              </>
            )}
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-primary' : 'text-[#63837b] dark:text-zinc-500'}`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`px-4 py-1.5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-pastel-mint dark:bg-primary/20' : ''}`}>
                  <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>person</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
              </>
            )}
          </NavLink>
        </nav>
      )}
    </div>
  );
};

export default Layout;
