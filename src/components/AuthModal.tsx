import React, { useState } from 'react';
import { X, Mail, Lock, User as UserIcon, Sparkles, AlertCircle } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function AuthModal() {
  const { isAuthModalOpen, authView, closeAuthModal, setAuthView, login, register, isLoading, error, clearError } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'STUDENT' | 'GURU' | 'ADMIN'>('STUDENT');

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    
    try {
      if (authView === 'login') {
        await login({ email, password });
      } else {
        await register({ fullName, email, password, role });
      }
    } catch (err) {
      // Error is handled by the store and displayed via the `error` state
    }
  };

  const handleToggleView = () => {
    setAuthView(authView === 'login' ? 'signup' : 'login');
  };

  return (
    <div className="fixed inset-0 z-[60] bg-gray-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-3xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-300">
        
        {/* Header pattern */}
        <div className="h-32 bg-[var(--color-gold-primary)] relative overflow-hidden flex flex-col items-center justify-center">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:20px_20px]"></div>
          
          <img 
            src="/logo.png" 
            alt="Logo" 
            className="w-16 h-16 object-contain mb-2 z-10 drop-shadow-md" 
          />

          <h2 className="text-xl font-serif font-bold text-white z-10">
            {authView === 'login' ? 'Welcome Back' : 'Begin Your Journey'}
          </h2>
        </div>

        <button 
          onClick={closeAuthModal}
          className="absolute top-4 right-4 p-1.5 bg-white/20 hover:bg-white/40 text-white rounded-full backdrop-blur transition-colors z-20"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2 border border-red-100">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{typeof error === 'string' ? error : JSON.stringify(error)}</span>
            </div>
          )}

          {authView === 'signup' && (
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-body)]" />
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-gray-50 border border-[var(--color-border-light)] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-primary)]/50 focus:border-[var(--color-gold-primary)]"
                  placeholder="Your Name"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-body)]" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border border-[var(--color-border-light)] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-primary)]/50 focus:border-[var(--color-gold-primary)]"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-body)]" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border border-[var(--color-border-light)] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-primary)]/50 focus:border-[var(--color-gold-primary)]"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
          </div>

          {/* Role Selection for Registration */}
          {authView === 'signup' && (
            <div className="pt-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Select Your Path</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('STUDENT')}
                  className={`py-2 px-1 rounded-lg text-xs font-semibold border transition-all ${role === 'STUDENT' ? 'bg-[var(--color-gold-primary)] text-white border-transparent shadow-md' : 'bg-gray-50 text-[var(--color-text-body)] border-[var(--color-border-light)] hover:bg-gray-100'}`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setRole('GURU')}
                  className={`py-2 px-1 rounded-lg text-xs font-semibold border transition-all ${role === 'GURU' ? 'bg-[var(--color-gold-primary)] text-white border-transparent shadow-md' : 'bg-gray-50 text-[var(--color-text-body)] border-[var(--color-border-light)] hover:bg-gray-100'}`}
                >
                  Guru (Instructor)
                </button>
              </div>
            </div>
          )}

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full py-3 bg-[var(--color-gold-primary)] hover:bg-[var(--color-gold-hover)] disabled:opacity-70 disabled:cursor-not-allowed text-white rounded-xl text-sm font-bold tracking-wide shadow-lg shadow-[var(--color-gold-primary)]/30 transition-all active:scale-[0.98] mt-4 flex justify-center items-center gap-2"
          >
            {isLoading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
            {authView === 'login' ? 'Enter Sanctuary' : 'Create Sacred Account'}
          </button>
        </form>

        <div className="px-8 py-5 bg-gray-50 border-t border-[var(--color-border-light)] text-center">
          <p className="text-sm text-[var(--color-text-body)]">
            {authView === 'login' ? "Don't have an account? " : "Already initiated? "}
            <button 
              onClick={handleToggleView}
              disabled={isLoading}
              className="text-[var(--color-gold-primary)] font-bold hover:underline disabled:opacity-50"
            >
              {authView === 'login' ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}
