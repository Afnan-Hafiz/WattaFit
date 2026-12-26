import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [devResetUrl, setDevResetUrl] = useState('');
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      addToast(data.message);
      if (data.devResetUrl) setDevResetUrl(data.devResetUrl);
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
          <h1 className="text-xl font-medium text-[#242424] mt-4">Reset your password</h1>
          <p className="text-sm text-[#858585] mt-1">
            Enter your email and we&apos;ll send you a reset link
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1.5">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-[#242424] hover:bg-[#3a3a3a] text-white text-sm font-medium rounded-md transition-colors disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>

        {devResetUrl && (
          <div className="mt-4 p-3 bg-[#F8F7F4] border border-[#E9E8E4] rounded text-xs break-all">
            <p className="font-medium text-[#66745B] mb-1">Development Reset Link:</p>
            <a href={devResetUrl} className="text-[#242424] underline">{devResetUrl}</a>
          </div>
        )}

        <p className="text-center text-xs text-[#858585] mt-6">
          Remembered your password?{' '}
          <Link to="/login" className="text-[#66745B] font-medium hover:underline">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}
