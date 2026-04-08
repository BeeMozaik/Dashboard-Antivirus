import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Shield, LayoutGrid, AlertTriangle, 
  Activity, Globe, Database, 
  Terminal, Target, ShieldCheck
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutGrid, label: 'Overview', path: '/dashboard' },
    { icon: AlertTriangle, label: 'Incidents', path: '/incidents' },
    { icon: Activity, label: 'Endpoint Status', path: '/endpoints' },
    { icon: ShieldCheck, label: 'Protection Policies', path: '/policies' },
    { icon: Globe, label: 'Network Map', path: '/network' },
    { icon: Database, label: 'Data Lake', path: '/datalake' },
    { icon: Terminal, label: 'Automation', path: '/automation' },
    { icon: Target, label: 'Threat Hunting', path: '/hunting' },
  ];

  return (
    <aside className="w-64 border-r border-white/5 flex flex-col bg-black/40 backdrop-blur-xl shrink-0">
      <div className="p-6 border-b border-white/5">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">Kurohitsu</span>
        </Link>
      </div>
      <nav className="flex-grow p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path.replace(/\/$/, '')));
          return (
            <Link 
              key={item.path}
              to={item.path} 
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all",
                isActive 
                  ? "bg-primary/10 text-primary font-bold" 
                  : "text-muted hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
