import React from 'react';
import { Search, Bell, User, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-16 bg-app-bg border-b border-border-main sticky top-0 z-40 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <button className="lg:hidden p-2 hover:bg-zinc-900 rounded-lg text-zinc-400">
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative w-full max-w-md group">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Buscar no ERP..." 
            className="w-full bg-[#141414] border border-border-main focus:border-blue-600 rounded-lg pl-10 pr-4 py-1.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
           <h2 className="text-sm font-semibold text-white">Dashboard</h2>
           <span className="text-[10px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded font-bold uppercase tracking-widest">v2.4.0</span>
        </div>
        <div className="h-4 w-[1px] bg-border-main mx-2"></div>
        <button className="p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white rounded-full transition-all relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
