import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F4]/90 backdrop-blur-md border-b border-[#E9E8E4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-editorial text-2xl font-semibold tracking-tight text-[#242424]">
            WattaFit
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-[#858585]">
          <a href="#home" className="hover:text-[#242424] transition-colors">
            Home
          </a>
          <a href="#how-it-works" className="hover:text-[#242424] transition-colors">
            How It Works
          </a>
          <a href="#features" className="hover:text-[#242424] transition-colors">
            Features
          </a>
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <Link
              to="/dashboard"
              className="px-4 py-2 bg-[#242424] hover:bg-[#3a3a3a] text-white text-sm font-medium rounded-md transition-colors"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-[#242424] hover:text-[#66745B] transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-[#242424] hover:bg-[#3a3a3a] text-white text-sm font-medium rounded-md transition-colors"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
