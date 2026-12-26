import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '', rememberMe: false });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      addToast('Welcome back to WattaFit.');
      navigate('/dashboard');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-[#E9E8E4] rounded-lg p-8">
        <div className="text-center mb-8">
          <Link to="/" className="font-editorial text-2xl font-semibold text-[#242424]">
            WattaFit
          </Link>
          <h1 className="text-xl font-medium text-[#242424] mt-4">Sign in to your wardrobe</h1>
          <p className="text-sm text-[#858585] mt-1">Enter your credentials to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1.5">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1.5">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-[#858585] cursor-pointer">
              <input
                type="checkbox"
                checked={form.rememberMe}
                onChange={(e) => setForm({ ...form, rememberMe: e.target.checked })}
                className="accent-[#66745B]"
              />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-[#66745B] hover:underline">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-[#242424] hover:bg-[#3a3a3a] text-white text-sm font-medium rounded-md transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-xs text-[#858585] mt-6">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-[#66745B] font-medium hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
