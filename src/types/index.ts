export type UserRole = 'client' | 'pharmacist';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Pharmacy {
  id: string;
  user_id: string;
  name: string;
  address: string;
  phone: string;
  latitude: number;
  longitude: number;
  horario: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Medicine {
  id: string;
  name: string;
  description: string;
  active_ingredient: string;
  category: string;
  dosage: string;
  presentation: string;
  image_url?: string;
  created_at: string;
}

export interface InventoryItem {
  id: string;
  pharmacy_id: string;
  medicine_id: string;
  price: number;
  stock: number;
  is_available: boolean;
  created_at: string;
  updated_at: string;
  medicine?: Medicine;
  pharmacy?: Pharmacy;
}

export interface MedicineWithInventory extends Medicine {
  inventories: InventoryItem[];
  lowest_price?: number;
  available_in_count?: number;
}

export interface Order {
  id: string;
  user_id: string;
  pharmacy_id: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  total_amount: number;
  created_at: string;
  updated_at: string;
  pharmacy?: Pharmacy;
}

export interface OrderItem {
  id: string;
  order_id: string;
  inventory_id: string;
  quantity: number;
  unit_price: number;
  created_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  medicine_id: string;
  created_at: string;
}

export interface LocationCoords {
  latitude: number;
  longitude: number;
}

export interface SearchFilters {
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  distance?: number;
  onlyAvailable?: boolean;
  pharmacyId?: string;
}

export interface PharmacyDistance extends Pharmacy {
  distance?: number;
}
