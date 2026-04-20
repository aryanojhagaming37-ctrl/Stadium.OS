import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutDashboard, BarChart3, Info, Mail } from 'lucide-react';
import { cn } from '../lib/utils';

export function Sidebar({ isDark, setIsDark }: { isDark: boolean; setIsDark: (val: boolean) => void }) {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Insights', path: '/insights', icon: BarChart3 },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  return (
    <div className="w-56 h-full border-r border-white/10 bg-[#08080c] flex flex-col pt-6 z-10 shrink-0">
      <div className="px-6 mb-10 flex flex-col gap-1">
        <h1 className="text-xl font-bold tracking-tighter text-[#00f5ff]">
          STADIUM.OS
        </h1>
      </div>

      <nav className="flex-1 px-4 flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <div className="text-[10px] uppercase tracking-widest text-white/30 mb-2 px-3">Intelligence</div>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors duration-200",
                  isActive
                    ? "bg-[#00f5ff]/10 text-[#00f5ff]"
                    : "text-white/60 hover:bg-white/5"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-white/10 mt-auto">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/50 mb-4 px-2">
           <span className="h-2 w-2 rounded-full bg-emerald-500 status-pulse"></span> SYSTEM STATE: OPTIMAL
        </div>
        <button
          onClick={() => setIsDark(!isDark)}
          className="flex items-center gap-2 w-full px-2 py-2 text-[10px] text-white/50 hover:text-[#00f5ff] transition-colors uppercase tracking-widest"
        >
          <div className={cn("flex gap-2 w-full", isDark ? "" : "")}>
             <div className="h-6 flex-1 rounded border border-white/10 bg-white/5 flex items-center justify-center">
                {isDark ? 'DARK' : 'LIGHT'}
             </div>
             <div className="h-6 w-6 rounded border border-white/10 bg-[#00f5ff]/10 text-[#00f5ff] flex items-center justify-center text-[10px]">
                {isDark ? '☽' : '☀'}
             </div>
          </div>
        </button>
      </div>
    </div>
  );
}
