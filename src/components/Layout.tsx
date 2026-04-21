import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout() {
  return (
    <div className="min-h-screen bg-app-bg flex text-text-primary">
      <Sidebar />
      <div className="flex-1 ml-[240px] flex flex-col min-h-screen">
        <Header />
        <main className="p-8 flex-1">
          <Outlet />
        </main>
        <footer className="px-8 py-4 border-t border-border-main text-zinc-600 text-[10px] uppercase font-bold tracking-widest flex justify-between bg-app-bg">
          <span>&copy; 2024 IntecMídia Soluções — v2.4.0</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-500 transition-colors uppercase">Suporte</a>
            <a href="#" className="hover:text-blue-500 transition-colors uppercase">Status</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
