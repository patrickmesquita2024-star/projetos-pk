import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { ServiceOrder } from '../types';
import { Search, Plus, FileDown, Eye, Edit2, CheckCircle, Clock, AlertCircle, XCircle } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { format } from 'date-fns';
import { jsPDF } from 'jspdf';

export default function ServiceOrders() {
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    setLoading(true);
    const { data, error } = await supabase
      .from('service_orders')
      .select('*, clients(name)')
      .order('created_at', { ascending: false });
    
    if (data) setOrders(data);
    setLoading(false);
  }

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'open': return { label: 'Aberta', color: 'bg-blue-50 text-blue-700', icon: AlertCircle };
      case 'in_progress': return { label: 'Em Andamento', color: 'bg-amber-50 text-amber-700', icon: Clock };
      case 'finished': return { label: 'Finalizada', color: 'bg-green-50 text-green-700', icon: CheckCircle };
      case 'cancelled': return { label: 'Cancelada', color: 'bg-red-50 text-red-700', icon: XCircle };
      default: return { label: 'Desconhecido', color: 'bg-slate-50 text-slate-700', icon: AlertCircle };
    }
  };

  const exportPDF = (order: ServiceOrder) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    
    // Cabeçalho
    doc.setFillColor(15, 23, 42); // slate-900
    doc.rect(0, 0, pageWidth, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('INTEC-MÍDIA SOLUÇÕES', 15, 25);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('ORDEM DE SERVIÇO PRO-FORMA', pageWidth - 70, 25);
    
    // Informações da OS
    doc.setTextColor(50, 50, 50);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`OS #${order.id.split('-')[0].toUpperCase()}`, 15, 60);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Data: ${format(new Date(order.created_at), 'dd/MM/yyyy HH:mm')}`, 15, 68);
    doc.text(`Status: ${order.status.toUpperCase()}`, 15, 75);
    
    // Caixa de Informações do Cliente
    doc.setFillColor(248, 250, 252);
    doc.rect(15, 85, pageWidth - 30, 30, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(15, 85, pageWidth - 30, 30, 'S');
    
    doc.setFont('helvetica', 'bold');
    doc.text('DADOS DO CLIENTE', 20, 95);
    doc.setFont('helvetica', 'normal');
    doc.text(`Nome: ${(order as any).clients?.name || 'Cliente Geral'}`, 20, 102);
    doc.text(`Prazo Estimado: ${order.due_date ? format(new Date(order.due_date), 'dd/MM/yyyy') : 'Não definido'}`, 20, 109);
    
    // Descrição
    doc.setFont('helvetica', 'bold');
    doc.text('DESCRIÇÃO DOS SERVIÇOS', 15, 130);
    doc.setFont('helvetica', 'normal');
    const descriptionLines = doc.splitTextToSize(order.description || 'Nenhuma descrição detalhada fornecida.', pageWidth - 30);
    doc.text(descriptionLines, 15, 140);
    
    // Total
    const finalY = 140 + (descriptionLines.length * 7);
    doc.setLineWidth(0.5);
    doc.line(15, finalY + 10, pageWidth - 15, finalY + 10);
    
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('VALOR TOTAL:', pageWidth - 80, finalY + 25);
    doc.text(formatCurrency(order.total_value), pageWidth - 45, finalY + 25);
    
    // Rodapé
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text('IntecMídia Soluções — Transformando sua comunicação.', pageWidth / 2, 280, { align: 'center' });
    
    doc.save(`OS_${order.id.split('-')[0]}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Ordens de Serviço</h1>
          <p className="text-zinc-500 mt-1 text-sm">Gerencie suas demandas e ordens de trabalho.</p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
          <Plus className="w-3.5 h-3.5" />
          Nova OS
        </button>
      </div>

      <div className="bento-card">
        <div className="p-6 border-b border-border-main flex items-center justify-between gap-4 bg-zinc-900/10">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
            <input 
              type="text" 
              placeholder="Buscar por cliente ou número da OS..." 
              className="w-full bg-[#0a0a0a] border border-border-main focus:border-blue-600 focus:outline-none rounded-lg pl-10 pr-4 py-1.5 text-xs text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-900/20">
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Nº / Cliente</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Valor</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-main">
              {loading ? (
                 <tr><td colSpan={4} className="p-12 text-center text-zinc-500 text-xs">Carregando...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan={4} className="p-12 text-center text-zinc-500 text-xs">Nenhuma ordem de serviço registrada.</td></tr>
              ) : (
                orders.map((order) => {
                  const config = getStatusConfig(order.status);
                  return (
                    <tr key={order.id} className="hover:bg-zinc-900/40 transition-colors group">
                      <td className="px-6 py-4 text-sm font-medium text-zinc-400">
                        <p className="font-bold text-zinc-200 leading-none group-hover:text-blue-400 transition-colors">#{order.id.split('-')[0].toUpperCase()}</p>
                        <p className="text-[10px] text-zinc-600 mt-1 uppercase tracking-wider font-bold">{(order as any).clients?.name || 'Cliente Geral'}</p>
                      </td>
                      <td className="px-6 py-4">
                         <div className={cn(
                           "inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[9px] font-bold uppercase tracking-wider",
                           config.color.replace('bg-', 'bg-').replace('text-', 'text-').includes('green') ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 
                           config.color.includes('blue') ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' :
                           config.color.includes('amber') ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                           'bg-zinc-500/10 text-zinc-500 border border-zinc-500/20'
                         )}>
                            {config.label}
                         </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-zinc-300 font-mono text-sm">
                        {formatCurrency(order.total_value)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-1">
                           <button className="p-2 text-zinc-500 hover:text-blue-400 hover:bg-zinc-800 rounded-lg transition-all" title="Ver Detalhes">
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button className="p-2 text-zinc-500 hover:text-amber-500 hover:bg-zinc-800 rounded-lg transition-all" title="Editar">
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button 
                            onClick={() => exportPDF(order)}
                            className="p-2 text-zinc-500 hover:text-purple-400 hover:bg-zinc-800 rounded-lg transition-all" 
                            title="Exportar PDF"
                          >
                            <FileDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
