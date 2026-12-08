import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Globe, ClipboardList, FileText, Settings, Radar } from 'lucide-react';
import { cn } from '../lib/utils';

const links = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/dashboard/websites', icon: Globe, label: 'Websites' },
  { to: '/dashboard/audits', icon: ClipboardList, label: 'Audits' },
  { to: '/dashboard/reports', icon: FileText, label: 'Reports' },
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  return (
    <aside className="w-60 bg-[#0F172A] text-white flex flex-col h-full">
      <div className="p-5 border-b border-slate-700">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
            <Radar size={18} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">SiteScope</span>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-0.5">
        {links.map(({ to, icon: Icon, label, end }) => (
          <NavLink key={to} to={to} end={end}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
              isActive
                ? 'bg-green-500/20 text-green-400'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            )}>
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="bg-slate-800 rounded-lg p-3">
          <p className="text-xs text-slate-400 font-medium mb-1">Free Plan</p>
          <p className="text-xs text-slate-500">1 of 1 website used</p>
          <button className="mt-2 w-full bg-green-500 hover:bg-green-400 text-white text-xs font-medium py-1.5 rounded-md transition-colors">
            Upgrade to Pro
          </button>
        </div>
      </div>
    </aside>
  );
}
