import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Client } from '../types';
import { Search, Plus, MoreVertical, Edit2, Trash2, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';

export default function Clients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchClients();
  }, []);

  async function fetchClients() {
    setLoading(true);
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .order('name');
    
    if (data) setClients(data);
    setLoading(false);
  }

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Clientes</h1>
          <p className="text-zinc-500 mt-1 text-sm">Gerencie seu banco de dados de clientes.</p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
          <Plus className="w-3.5 h-3.5" />
          Novo Cliente
        </button>
      </div>

      <div className="bento-card">
        <div className="p-6 border-b border-border-main flex items-center justify-between gap-4 bg-zinc-900/10">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
            <input 
              type="text" 
              placeholder="Pesquisar por nome ou email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0a0a0a] border border-border-main focus:border-blue-600 focus:outline-none rounded-lg pl-10 pr-4 py-1.5 text-xs text-white"
            />
          </div>
          <div className="flex gap-2">
             <button className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-all border border-border-main">
               <MapPin className="w-4 h-4" />
             </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-900/20">
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Cliente</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Contato</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Documento</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-main">
              {loading ? (
                 <tr><td colSpan={4} className="p-12 text-center text-zinc-500 text-xs">Carregando...</td></tr>
              ) : filteredClients.length === 0 ? (
                <tr><td colSpan={4} className="p-12 text-center text-zinc-500 text-xs">Nenhum cliente encontrado.</td></tr>
              ) : (
                filteredClients.map((client) => (
                  <tr key={client.id} className="hover:bg-zinc-900/40 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] border border-border-main flex items-center justify-center text-zinc-500 font-bold group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-all text-xs">
                          {client.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-zinc-200 text-sm group-hover:text-white leading-none">{client.name}</p>
                          <p className="text-[10px] text-zinc-600 mt-1 uppercase tracking-wider font-bold">Incluso {format(new Date(client.created_at), 'dd/MM/yy')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-zinc-400">
                          <Mail className="w-3 h-3" />
                          {client.email || '—'}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-zinc-400">
                          <Phone className="w-3 h-3" />
                          {client.phone || '—'}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-zinc-500">
                      {client.document || '—'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1">
                        <button className="p-2 text-zinc-500 hover:text-blue-400 hover:bg-zinc-800 rounded-lg transition-all">
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-2 text-zinc-500 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition-all">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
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
