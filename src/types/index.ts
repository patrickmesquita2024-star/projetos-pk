export interface Client {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  document: string | null;
  address: string | null;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  description: string | null;
  sku: string | null;
  price: number;
  stock_quantity: number;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  name: string;
  description: string | null;
  base_price: number;
  created_at: string;
  updated_at: string;
}

export interface CashFlow {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  category: string | null;
  transaction_date: string;
  created_at: string;
}

export interface ServiceOrder {
  id: string;
  client_id: string;
  status: 'open' | 'in_progress' | 'finished' | 'cancelled';
  total_value: number;
  description: string | null;
  due_date: string | null;
  created_at: string;
  updated_at: string;
  client?: Client;
}

export interface OSItem {
  id: string;
  os_id: string;
  product_id: string | null;
  service_id: string | null;
  quantity: number;
  price_unit: number;
  total_price: number;
  product?: Product;
  service?: Service;
}
