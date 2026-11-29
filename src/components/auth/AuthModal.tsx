import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Mail, Lock, User, ShieldCheck, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../services/supabaseClient';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    currentUser,
    setCurrentUser,
    showNotification
  } = useApp();

  if (!isAuthModalOpen) return null;

  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [role, setRole] = useState<'customer' | 'business'>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (mode === 'forgot') {
        if (isSupabaseConfigured && supabase) {
          const { error } = await supabase.auth.resetPasswordForEmail(email);
          if (error) throw error;
        }
        showNotification(`Password reset instructions sent to ${email}`);
        setMode('login');
      } else if (mode === 'register') {
        if (isSupabaseConfigured && supabase) {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName,
                role: role
              }
            }
          });
          if (error) throw error;
        }

        setCurrentUser({
          id: `usr-${Date.now()}`,
          email,
          fullName: fullName || (email.split('@')[0]),
          role,
          phone: '',
          aiCreditsRemaining: 5,
          subscriptionTier: 'FREE',
          businessId: role === 'business' ? `biz-${Date.now()}` : undefined
        });

        showNotification(`Welcome to RoomRevive AI, ${fullName || 'Friend'}! Your account is active.`);
        setIsAuthModalOpen(false);
      } else {
        // Login
        if (isSupabaseConfigured && supabase) {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
          });
          if (error) throw error;
        }

        setCurrentUser({
          ...currentUser,
          email,
          fullName: fullName || currentUser.fullName || email.split('@')[0],
          role
        });

        showNotification(`Signed in successfully as ${email}`);
        setIsAuthModalOpen(false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="bg-[#FAF8F5] border-b border-stone-200 p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-[#4E6E58] uppercase tracking-wider block">
              RoomRevive AI Authentication
            </span>
            <h3 className="font-serif font-bold text-xl text-stone-900">
              {mode === 'login'
                ? 'Sign In to Your Space'
                : mode === 'register'
                ? 'Create Your Account'
                : 'Reset Password'}
            </h3>
          </div>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-200/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cloud sync status indicator */}
        <div className="px-5 py-2 bg-stone-50 border-b border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
          <span>Backend Connection:</span>
          {isSupabaseConfigured ? (
            <span className="text-emerald-700 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Supabase Cloud Connected
            </span>
          ) : (
            <span className="text-amber-700 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Local Encrypted Store Mode
            </span>
          )}
        </div>

        {/* Tab Selector (Login / Register) */}
        {mode !== 'forgot' && (
          <div className="flex border-b border-stone-200 text-xs font-semibold">
            <button
              onClick={() => { setMode('login'); setErrorMsg(null); }}
              className={`flex-1 py-3 text-center border-b-2 transition ${
                mode === 'login'
                  ? 'border-[#4E6E58] text-[#4E6E58]'
                  : 'border-transparent text-stone-400 hover:text-stone-700'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode('register'); setErrorMsg(null); }}
              className={`flex-1 py-3 text-center border-b-2 transition ${
                mode === 'register'
                  ? 'border-[#4E6E58] text-[#4E6E58]'
                  : 'border-transparent text-stone-400 hover:text-stone-700'
              }`}
            >
              Register
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Role selector for registration */}
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase mb-1.5">
                I am signing up as:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('customer')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                    role === 'customer'
                      ? 'bg-[#EBF1ED] border-[#4E6E58] text-[#4E6E58]'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  Individual Homeowner
                </button>
                <button
                  type="button"
                  onClick={() => setRole('business')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                    role === 'business'
                      ? 'bg-[#EBF1ED] border-[#4E6E58] text-[#4E6E58]'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  Furnishing Business
                </button>
              </div>
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Maya Verma"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4E6E58]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4E6E58]"
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-stone-700 uppercase">
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => { setMode('forgot'); setErrorMsg(null); }}
                    className="text-[11px] text-[#4E6E58] hover:underline"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4E6E58]"
                />
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#4E6E58] hover:bg-[#3D5745] text-white py-3 rounded-full text-xs font-semibold shadow-md transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <span>
                {loading
                  ? 'Processing...'
                  : mode === 'login'
                  ? 'Sign In to Account'
                  : mode === 'register'
                  ? 'Complete Registration'
                  : 'Send Reset Link'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {mode === 'forgot' && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-xs text-stone-500 hover:text-stone-800 underline"
              >
                Back to Sign In
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
