
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../src/lib/supabase';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAuth = async () => {
    setLoading(true);
    setError(null);
    try {
      if (isSignUp) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;
        alert('Registration successful! Please check your email for verification (if enabled) or sign in.');
        setIsSignUp(false);
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during authentication');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center main-gradient px-8 overflow-x-hidden">
      {/* Logo Section */}
      <div className="mb-8 flex flex-col items-center">
        <div className="w-16 h-16 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center whisper-shadow mb-6">
          <span className="material-symbols-outlined text-accent-purple text-4xl">account_balance_wallet</span>
        </div>
        <h2 className="text-[#141217] dark:text-zinc-100 tracking-tight text-[32px] font-bold leading-tight text-center">
          {isSignUp ? 'Create Account' : 'Welcome Back'}
        </h2>
        <p className="text-[#666666] dark:text-zinc-400 text-sm font-normal mt-2 text-center max-w-[240px]">
          {isSignUp ? 'Start your financial journey today' : 'Manage your finances with peace of mind'}
        </p>
      </div>

      {/* Form Section */}
      <div className="w-full max-w-[400px] space-y-4">
        {error && (
          <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm text-center">
            {error}
          </div>
        )}
        {/* Email Field */}
        <div className="flex flex-col">
          <p className="text-[#141217] dark:text-zinc-200 text-xs font-semibold uppercase tracking-widest leading-normal pb-2 px-1">Email Address</p>
          <div className="bg-card-bg dark:bg-zinc-800/50 rounded-xl whisper-shadow border border-white dark:border-zinc-700/30 overflow-hidden focus-within:border-accent-purple/50 transition-colors soft-ui-input">
            <input
              className="form-input w-full bg-transparent border-none h-14 text-[#141217] dark:text-zinc-100 focus:ring-0 placeholder:text-[#736581]/50 px-5 text-base font-normal"
              placeholder="email@example.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="flex flex-col">
          <div className="flex justify-between items-end pb-2 px-1">
            <p className="text-[#141217] dark:text-zinc-200 text-xs font-semibold uppercase tracking-widest leading-normal">Password</p>
          </div>
          <div className="bg-card-bg dark:bg-zinc-800/50 rounded-xl whisper-shadow border border-white dark:border-zinc-700/30 overflow-hidden flex items-center focus-within:border-accent-purple/50 transition-colors soft-ui-input">
            <input
              className="form-input flex-1 bg-transparent border-none h-14 text-[#141217] dark:text-zinc-100 focus:ring-0 placeholder:text-[#736581]/50 px-5 text-base font-normal"
              placeholder="••••••••"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="px-4 text-[#736581] dark:text-zinc-400 hover:text-accent-purple transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">
                {showPassword ? "visibility_off" : "visibility"}
              </span>
            </button>
          </div>
        </div>

        {/* Forgot Password */}
        {!isSignUp && (
          <div className="flex justify-end pt-1">
            <Link to="/forgot-password" title="Forgot Password" className="text-[#666666] dark:text-zinc-400 text-sm font-medium hover:text-accent-purple transition-colors">
              Forgot Password?
            </Link>
          </div>
        )}

        {/* Primary Action */}
        <div className="pt-6">
          <button
            onClick={handleAuth}
            disabled={loading}
            className="w-full bg-accent-purple hover:bg-[#a192de] text-white h-14 rounded-xl font-bold text-base transition-all transform active:scale-[0.98] shadow-lg shadow-accent-purple/20 disabled:opacity-50"
          >
            {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
          </button>
        </div>
      </div>

      {/* Footer Section */}
      <div className="mt-12 text-center pb-8">
        <p className="text-[#666666] dark:text-zinc-400 text-sm">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-accent-purple font-bold ml-1 hover:underline underline-offset-4 bg-transparent border-none"
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </p>
      </div>

      {/* Aesthetic Background Elements */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/20 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-5%] right-[-5%] w-[30%] h-[30%] bg-accent-purple/10 blur-[80px] rounded-full pointer-events-none"></div>
    </div>
  );
};

export default Login;
