import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  Wallet, 
  FileText, 
  Settings, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Clientes', path: '/clients' },
  { icon: Package, label: 'Produtos', path: '/products' },
  { icon: Wallet, label: 'Financeiro', path: '/finance' },
  { icon: FileText, label: 'Ordens de Serviço', path: '/os' },
];

export default function Sidebar() {
  return (
    <aside className="w-[240px] bg-sidebar-bg text-zinc-400 flex flex-col h-screen fixed left-0 top-0 border-r border-border-main z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
          IM
        </div>
        <span className="font-bold text-lg text-white tracking-tight">IntecMídia</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative text-sm font-medium",
                isActive 
                  ? "bg-blue-600/10 text-blue-400 shadow-[inset_0_0_0_1px_rgba(37,99,235,0.2)]" 
                  : "hover:bg-zinc-900 hover:text-white"
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={cn("w-4.5 h-4.5", isActive ? "text-blue-500" : "text-zinc-500 group-hover:text-zinc-300")} />
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border-main">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-900 transition-colors cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-zinc-800 border border-border-main flex items-center justify-center text-zinc-300 font-bold group-hover:bg-zinc-700">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate">Admin Intec</p>
            <p className="text-[10px] text-zinc-500 truncate mt-0.5 uppercase tracking-wider">admin@intecmidia.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
