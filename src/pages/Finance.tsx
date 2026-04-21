import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { CashFlow } from '../types';
import { Search, Plus, ArrowUpCircle, ArrowDownCircle, Filter, Calendar, DollarSign } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { format } from 'date-fns';

export default function Finance() {
  const [transactions, setTransactions] = useState<CashFlow[]>([]);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });

  useEffect(() => {
    fetchTransactions();
  }, []);

  async function fetchTransactions() {
    setLoading(true);
    const { data, error } = await supabase
      .from('cash_flow')
      .select('*')
      .order('transaction_date', { ascending: false });
    
    if (data) {
      setTransactions(data);
      const inc = data.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
      const exp = data.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
      setSummary({ income: inc, expense: exp, balance: inc - exp });
    }
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Financeiro</h1>
          <p className="text-zinc-500 mt-1 text-sm">Controle de entradas e saídas de caixa.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-card-bg border border-border-main text-zinc-400 rounded-lg text-xs font-bold hover:text-white hover:bg-zinc-900 transition-all flex items-center gap-2">
            <Filter className="w-3.5 h-3.5" />
            Filtros
          </button>
          <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
            <Plus className="w-3.5 h-3.5" />
            Nova Transação
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bento-card p-6">
          <div className="flex items-center gap-3 text-green-500 mb-2">
            <ArrowUpCircle className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Total Entradas</span>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">{formatCurrency(summary.income)}</h3>
        </div>
        <div className="bento-card p-6">
          <div className="flex items-center gap-3 text-red-500 mb-2">
            <ArrowDownCircle className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Total Saídas</span>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">{formatCurrency(summary.expense)}</h3>
        </div>
        <div className="bg-blue-600 p-6 rounded-xl shadow-lg shadow-blue-900/10">
          <div className="flex items-center gap-3 text-blue-100 mb-2">
            <DollarSign className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200">Saldo Atual</span>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">{formatCurrency(summary.balance)}</h3>
        </div>
      </div>

      <div className="bento-card">
        <div className="p-6 border-b border-border-main flex items-center justify-between bg-zinc-900/10">
           <h2 className="text-sm font-bold text-white">Histórico de Transações</h2>
           <div className="flex bg-[#0a0a0a] border border-border-main p-1 rounded-lg">
             <button className="px-4 py-1.5 text-[10px] font-bold bg-zinc-800 text-white rounded shadow-sm transition-all uppercase tracking-wider">Todos</button>
             <button className="px-4 py-1.5 text-[10px] font-bold text-zinc-500 hover:text-white transition-all uppercase tracking-wider">Entradas</button>
             <button className="px-4 py-1.5 text-[10px] font-bold text-zinc-500 hover:text-white transition-all uppercase tracking-wider">Saídas</button>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-900/20">
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Data</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Descrição</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Tipo</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-main">
              {loading ? (
                 <tr><td colSpan={4} className="p-12 text-center text-zinc-500 text-xs">Carregando...</td></tr>
              ) : transactions.length === 0 ? (
                 <tr><td colSpan={4} className="p-12 text-center text-zinc-500 text-xs">Nenhuma transação registrada.</td></tr>
              ) : (
                transactions.map((t) => (
                  <tr key={t.id} className="hover:bg-zinc-900/40 transition-colors group">
                    <td className="px-6 py-4 text-xs text-zinc-500 font-mono">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-zinc-600" />
                        {format(new Date(t.transaction_date), 'dd/MM/yy')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                       <p className="font-bold text-zinc-300 text-sm group-hover:text-white">{t.description}</p>
                       <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold mt-0.5">{t.category || 'Geral'}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[9px] font-bold uppercase tracking-wider",
                        t.type === 'income' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                      )}>
                        {t.type === 'income' ? 'Entrada' : 'Saída'}
                      </div>
                    </td>
                    <td className={cn(
                      "px-6 py-4 text-right font-mono font-bold text-sm",
                      t.type === 'income' ? "text-green-500" : "text-red-500"
                    )}>
                      {t.type === 'income' ? '+' : '-'} {formatCurrency(t.amount)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
