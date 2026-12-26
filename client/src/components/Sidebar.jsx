import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Shirt,
  Sparkles,
  Bookmark,
  Calendar,
  SlidersHorizontal,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/wardrobe', label: 'My Wardrobe', icon: Shirt },
  { to: '/generator', label: 'Outfit Generator', icon: Sparkles },
  { to: '/saved-outfits', label: 'Saved Outfits', icon: Bookmark },
  { to: '/calendar', label: 'Outfit Calendar', icon: Calendar },
  { to: '/preferences', label: 'Style Preferences', icon: SlidersHorizontal },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const { logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      addToast('Logged out successfully.');
      navigate('/login');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-[#E9E8E4] flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 lg:static ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-6 flex items-center justify-between border-b border-[#E9E8E4]">
            <span className="font-editorial text-xl font-semibold text-[#242424]">
              WattaFit
            </span>
            <button onClick={onClose} className="lg:hidden text-[#858585] hover:text-[#242424]">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 space-y-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#66745B]/10 text-[#66745B]'
                      : 'text-[#858585] hover:bg-[#F8F7F4] hover:text-[#242424]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-[#E9E8E4]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm font-medium text-[#858585] hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
