import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Product } from '../types';
import { Search, Plus, Edit2, Trash2, Tag, Box, AlertCircle } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();

    const channel = supabase
      .channel('products_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => {
        fetchProducts();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function fetchProducts() {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name');
    
    if (data) setProducts(data);
    setLoading(false);
  }

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.sku?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Produtos</h1>
          <p className="text-zinc-500 mt-1 text-sm">Gerencie seu estoque e catálogo profissional.</p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
          <Plus className="w-3.5 h-3.5" />
          Novo Produto
        </button>
      </div>

      <div className="bento-card">
        <div className="p-6 border-b border-border-main flex items-center justify-between gap-4 bg-zinc-900/10">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
            <input 
              type="text" 
              placeholder="Pesquisar por nome ou SKU..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0a0a0a] border border-border-main focus:border-blue-600 focus:outline-none rounded-lg pl-10 pr-4 py-1.5 text-xs text-white placeholder:text-zinc-700"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-900/20">
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Produto</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Estoque</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Preço</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-main">
              {loading ? (
                 <tr><td colSpan={4} className="p-12 text-center text-zinc-500 text-xs">Carregando...</td></tr>
              ) : filteredProducts.length === 0 ? (
                <tr><td colSpan={4} className="p-12 text-center text-zinc-500 text-xs">Nenhum produto encontrado.</td></tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-zinc-900/40 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#0a0a0a] border border-border-main flex items-center justify-center text-zinc-600 shrink-0 group-hover:text-blue-500 group-hover:border-blue-500/30 transition-all">
                          <Tag className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-zinc-200 text-sm group-hover:text-white leading-none">{product.name}</p>
                          <p className="text-[10px] text-zinc-600 mt-1 uppercase tracking-widest font-bold">SKU: {product.sku || 'N/A'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Box className={cn(
                          "w-3.5 h-3.5",
                          product.stock_quantity <= 5 ? "text-red-500" : "text-zinc-500"
                        )} />
                        <div>
                          <p className={cn(
                             "text-xs font-bold",
                             product.stock_quantity <= 5 ? "text-red-500" : "text-zinc-400"
                          )}>
                            {product.stock_quantity} unidades
                          </p>
                          {product.stock_quantity <= 5 && (
                            <p className="text-[9px] text-red-500/80 font-bold uppercase tracking-wider flex items-center gap-1 mt-0.5">
                              Estoque Baixo
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                       <span className="px-2.5 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded text-[10px] font-bold font-mono">
                         {formatCurrency(product.price)}
                       </span>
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
