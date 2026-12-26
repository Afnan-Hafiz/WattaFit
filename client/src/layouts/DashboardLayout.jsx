import { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout({ children, title, subtitle, action }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex bg-[#F8F7F4]">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#E9E8E4] px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#242424]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-sm text-[#858585] hidden sm:inline">
              Welcome back, <span className="text-[#242424] font-medium">{user?.name}</span>
            </span>
          </div>
          {action && <div>{action}</div>}
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {(title || subtitle) && (
            <div className="mb-8">
              {title && (
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#242424]">
                  {title}
                </h1>
              )}
              {subtitle && <p className="text-sm text-[#858585] mt-1">{subtitle}</p>}
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
