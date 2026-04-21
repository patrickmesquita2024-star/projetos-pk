import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  DollarSign, 
  Package, 
  ClipboardList,
  ArrowUpRight,
  ArrowDownRight,
  Plus
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatCurrency, cn } from '../lib/utils';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalSales: 0,
    cashAmount: 0,
    productsCount: 0,
    activeOS: 0
  });

  useEffect(() => {
    async function fetchStats() {
      // Dados fictícios se o Supabase não estiver configurado, caso contrário, busca os dados reais
      // Em uma aplicação real, usaríamos aggregations ou count()
      try {
        const { count: clientsCount } = await supabase.from('clients').select('*', { count: 'exact', head: true });
        const { count: productsCount } = await supabase.from('products').select('*', { count: 'exact', head: true });
        const { count: activeOS } = await supabase.from('service_orders').select('*', { count: 'exact', head: true }).neq('status', 'finished');
        
        setStats(prev => ({
          ...prev,
          productsCount: productsCount || 0,
          activeOS: activeOS || 0,
          totalSales: 12500.50, // Mock para demonstração
          cashAmount: 8420.00   // Mock para demonstração
        }));
      } catch (e) {
        console.error(e);
      }
    }
    fetchStats();
  }, []);

  const cards = [
    { label: 'Vendas Totais', value: formatCurrency(stats.totalSales), icon: TrendingUp, color: 'bg-green-500', trend: '+12.5%', isUp: true },
    { label: 'Caixa Atual', value: formatCurrency(stats.cashAmount), icon: DollarSign, color: 'bg-blue-500', trend: '+5.2%', isUp: true },
    { label: 'Produtos em Estoque', value: stats.productsCount.toString(), icon: Package, color: 'bg-amber-500', trend: '-2', isUp: false },
    { label: 'O.S. Abertas', value: stats.activeOS.toString(), icon: ClipboardList, color: 'bg-purple-500', trend: '+3', isUp: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard Overview</h1>
          <p className="text-zinc-500 mt-1">Bem-vindo de volta ao sistema da IntecMídia Soluções.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-card-bg border border-border-main rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors">
            Relatório
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
            <Plus className="w-3.5 h-3.5" />
            Nova Venda
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 grid-rows-6 gap-4 min-h-[600px]">
        {/* Cards de KPIs */}
        {cards.map((card, idx) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="col-span-12 md:col-span-6 lg:col-span-3 bento-card p-5 group flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] theme-font-mono font-bold text-zinc-500 uppercase tracking-widest">{card.label}</span>
              <div className={cn(
                "flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded",
                card.isUp ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
              )}>
                {card.trend}
              </div>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <h3 className="text-2xl font-bold text-white group-hover:text-blue-500 transition-colors">{card.value}</h3>
            </div>
          </motion.div>
        ))}

        {/* Área de Conteúdo Principal: Atividades Recentes */}
        <div className="col-span-12 lg:col-span-8 row-span-5 bento-card flex flex-col">
          <div className="p-5 border-b border-border-main flex justify-between items-center bg-zinc-900/10">
            <h3 className="font-bold text-sm text-zinc-200">Ordens de Serviço Recentes</h3>
            <button className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">Ver tudo</button>
          </div>
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] text-zinc-500 uppercase tracking-widest border-b border-border-main">
                  <th className="px-6 py-4 font-bold">Resumo</th>
                  <th className="px-6 py-4 font-bold text-right">Valor</th>
                  <th className="px-6 py-4 font-bold">Hora</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-main">
                {[1, 2, 3, 4, 5].map((_, i) => (
                  <tr key={i} className="hover:bg-zinc-900/40 transition-colors group cursor-pointer">
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-zinc-300 group-hover:text-blue-400 transition-colors">Nova OS: #3421</p>
                      <p className="text-[10px] text-zinc-600 mt-0.5">Cliente: João Silva — São Paulo, SP</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-xs font-mono font-bold text-zinc-400">R$ 450,00</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[10px] font-bold text-zinc-700 uppercase">14:20</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Painel Lateral: Saúde do Fluxo de Caixa */}
        <div className="col-span-12 lg:col-span-4 row-span-3 bento-card p-5 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
             <DollarSign className="w-4 h-4 text-zinc-500" />
             <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Saúde Financeira</h3>
          </div>
          <div className="space-y-6 flex-1">
             <div className="space-y-2">
               <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                 <span className="text-green-500">Receitas</span>
                 <span className="text-zinc-500">75%</span>
               </div>
               <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: '75%' }}
                   className="h-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.2)]" 
                 />
               </div>
             </div>
             <div className="space-y-2">
               <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                 <span className="text-red-500">Despesas</span>
                 <span className="text-zinc-500">40%</span>
               </div>
               <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: '40%' }}
                   className="h-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]" 
                 />
               </div>
             </div>
          </div>
          <div className="mt-6 pt-6 border-t border-border-main flex justify-between">
            <div>
              <p className="text-[10px] text-zinc-600 uppercase font-bold tracking-tighter">Projetado</p>
              <p className="text-lg font-bold text-white tracking-tight">{formatCurrency(stats.cashAmount * 1.2)}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-zinc-600 uppercase font-bold tracking-tighter">Transações</p>
              <p className="text-lg font-bold text-white tracking-tight">42</p>
            </div>
          </div>
        </div>

        {/* Card de Ações Rápidas */}
        <div className="col-span-12 lg:col-span-4 row-span-2 bg-blue-600 rounded-xl p-6 flex flex-col justify-between shadow-xl shadow-blue-900/10">
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-white/10 rounded-lg text-white border border-white/10">
               <ArrowUpRight className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold text-blue-100 uppercase tracking-widest">Atalhos</span>
          </div>
          <div className="mt-4">
            <h4 className="text-white font-bold text-lg leading-tight">Nova Ordem</h4>
            <p className="text-blue-100 text-[10px] font-medium mt-1 uppercase tracking-wide opacity-80">Gerar PDF em segundos</p>
          </div>
          <button className="mt-6 w-full py-2.5 bg-white text-blue-600 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-blue-50 transition-colors">
            Iniciar Agora
          </button>
        </div>
      </div>
    </div>
  );
}
