import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('URL do Supabase ou Chave Anon estão faltando. Por favor, verifique suas variáveis de ambiente.');
}

export const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || ''
);
