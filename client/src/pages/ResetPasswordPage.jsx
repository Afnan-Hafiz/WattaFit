import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const [form, setForm] = useState({ password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      return addToast('Passwords do not match.', 'error');
    }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/reset-password', {
        token,
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      addToast(data.message);
      navigate('/login');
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
          <h1 className="text-xl font-medium text-[#242424] mt-4">Choose a new password</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1.5">New Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1.5">Confirm Password</label>
            <input
              type="password"
              required
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-[#242424] hover:bg-[#3a3a3a] text-white text-sm font-medium rounded-md transition-colors disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Reset Password'}
          </button>
        </form>
      </div>
    </div>
  );
}
