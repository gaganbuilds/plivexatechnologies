import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, Lock } from 'lucide-react';
import { setCsrfToken, type AdminUser } from './adminApi';
import { navigateTo } from '../utils/navigation';

interface AdminLoginPageProps {
  onSuccess: (user: AdminUser) => void;
}

export function AdminLoginPage({ onSuccess }: AdminLoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Invalid credentials.');
      }
      setCsrfToken(data.csrfToken || '');
      onSuccess(data.user);
      navigateTo('/admin/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F8] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-[420px] bg-white border border-[#E5E5E5] rounded-[16px] p-8 shadow-[0_12px_36px_rgba(23,23,23,0.06)]">
        <div className="flex items-center justify-between mb-6">
          <img
            src="/assets/plivexa-logo.png"
            alt="Plivexa Technologies"
            className="h-[34px] w-auto object-contain"
          />
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E32636]/[0.08] text-[#E32636] text-[11px] font-semibold uppercase tracking-wider">
            <Lock className="w-3 h-3" aria-hidden="true" />
            Admin CRM
          </span>
        </div>

        <h1 className="text-[24px] font-semibold text-[#171717]">
          Sign in to Plivexa CRM
        </h1>
        <p className="mt-1.5 text-[14px] text-[#666666]">
          Authorized administrators only. Enter your credentials to continue.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-[12.5px] font-semibold text-[#333333] mb-1.5"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@plivexatechnologies.site"
              className="w-full h-[44px] px-3.5 rounded-[8px] border border-[#DCDCDC] text-[14px] text-[#171717] focus:outline-none focus:border-[#E32636]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[12.5px] font-semibold text-[#333333] mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full h-[44px] px-3.5 rounded-[8px] border border-[#DCDCDC] text-[14px] text-[#171717] focus:outline-none focus:border-[#E32636]"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 p-3 rounded-[8px] bg-[#E32636]/[0.06] border border-[#E32636]/25 text-[13px] text-[#B91C1C]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 h-[46px] rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] disabled:opacity-60 text-white text-[14.5px] font-semibold transition-colors cursor-pointer"
          >
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#F0F0F0] text-center">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="text-[13px] text-[#666666] hover:text-[#E32636] transition-colors"
          >
            ← Back to Public Website
          </a>
        </div>
      </div>
    </div>
  );
}
