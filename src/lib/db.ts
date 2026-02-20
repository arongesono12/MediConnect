import { neon } from '@neondatabase/serverless';

const databaseUrl = process.env.DATABASE_URL || '';

export const sql = databaseUrl ? neon(databaseUrl) : null;

if (!databaseUrl) {
  console.warn('⚠️ DATABASE_URL not configured. Please set your Neon database URL in .env');
}

export const DB_TABLES = {
  USERS: 'users',
  PHARMACIES: 'pharmacies',
  MEDICINES: 'medicines',
  INVENTORY: 'inventory',
  ORDERS: 'orders',
  ORDER_ITEMS: 'order_items',
  FAVORITES: 'favorites',
  CATEGORIES: 'categories',
} as const;

export async function getUserByEmail(email: string): Promise<any> {
  if (!sql) return null;
  const result = await sql`SELECT * FROM users WHERE email = ${email}`;
  return result[0] || null;
}

export async function getUserById(id: string): Promise<any> {
  if (!sql) return null;
  const result = await sql`SELECT * FROM users WHERE id = ${id}`;
  return result[0] || null;
}

export async function createUser(user: { email: string; name: string; phone?: string; role: string }): Promise<any> {
  if (!sql) return null;
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const result = await sql`
    INSERT INTO users (id, email, name, phone, role, created_at, updated_at) 
    VALUES (${id}, ${user.email}, ${user.name}, ${user.phone || null}, ${user.role}, ${now}, ${now})
    RETURNING *
  `;
  return result[0];
}

export async function getPharmacies(): Promise<any[]> {
  if (!sql) return [];
  return await sql`SELECT * FROM pharmacies`;
}

export async function getPharmacyById(id: string): Promise<any> {
  if (!sql) return null;
  const result = await sql`SELECT * FROM pharmacies WHERE id = ${id}`;
  return result[0] || null;
}

export async function getPharmacyByUserId(userId: string): Promise<any> {
  if (!sql) return null;
  const result = await sql`SELECT * FROM pharmacies WHERE user_id = ${userId}`;
  return result[0] || null;
}

export async function createPharmacy(pharmacy: { user_id: string; name: string; address: string; phone: string; latitude: number; longitude: number; horario: string }): Promise<any> {
  if (!sql) return null;
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const result = await sql`
    INSERT INTO pharmacies (id, user_id, name, address, phone, latitude, longitude, horario, created_at, updated_at) 
    VALUES (${id}, ${pharmacy.user_id}, ${pharmacy.name}, ${pharmacy.address}, ${pharmacy.phone}, ${pharmacy.latitude}, ${pharmacy.longitude}, ${pharmacy.horario}, ${now}, ${now})
    RETURNING *
  `;
  return result[0];
}

export async function getMedicines(search?: string): Promise<any[]> {
  if (!sql) return [];
  if (search) {
    return await sql`SELECT * FROM medicines WHERE name ILIKE ${`%${search}%`} OR active_ingredient ILIKE ${`%${search}%`}`;
  }
  return await sql`SELECT * FROM medicines`;
}

export async function getMedicineById(id: string): Promise<any> {
  if (!sql) return null;
  const result = await sql`SELECT * FROM medicines WHERE id = ${id}`;
  return result[0] || null;
}

export async function getMedicinesByCategory(category: string): Promise<any[]> {
  if (!sql) return [];
  return await sql`SELECT * FROM medicines WHERE category = ${category}`;
}

export async function getInventoryByPharmacy(pharmacyId: string): Promise<any[]> {
  if (!sql) return [];
  return await sql`
    SELECT i.*, m.name as medicine_name, m.description, m.active_ingredient, m.category, m.dosage, m.presentation, m.image_url
    FROM inventory i
    JOIN medicines m ON i.medicine_id = m.id
    WHERE i.pharmacy_id = ${pharmacyId}
  `;
}

export async function createInventoryItem(item: { pharmacy_id: string; medicine_id: string; price: number; stock: number; is_available: boolean }): Promise<any> {
  if (!sql) return null;
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const result = await sql`
    INSERT INTO inventory (id, pharmacy_id, medicine_id, price, stock, is_available, created_at, updated_at) 
    VALUES (${id}, ${item.pharmacy_id}, ${item.medicine_id}, ${item.price}, ${item.stock}, ${item.is_available}, ${now}, ${now})
    RETURNING *
  `;
  return result[0];
}

export async function updateInventoryItem(id: string, updates: { price?: number; stock?: number; is_available?: boolean }): Promise<any> {
  if (!sql) return null;
  const existing = await sql`SELECT * FROM inventory WHERE id = ${id}`;
  if (!existing[0]) return null;
  
  const price = updates.price ?? existing[0].price;
  const stock = updates.stock ?? existing[0].stock;
  const is_available = updates.is_available ?? existing[0].is_available;
  const now = new Date().toISOString();
  
  const result = await sql`
    UPDATE inventory 
    SET price = ${price}, stock = ${stock}, is_available = ${is_available}, updated_at = ${now}
    WHERE id = ${id}
    RETURNING *
  `;
  return result[0];
}

export async function deleteInventoryItem(id: string): Promise<void> {
  if (!sql) return;
  await sql`DELETE FROM inventory WHERE id = ${id}`;
}

export async function getOrdersByPharmacy(pharmacyId: string): Promise<any[]> {
  if (!sql) return [];
  return await sql`
    SELECT o.*, u.name as user_name, u.email as user_email
    FROM orders o
    JOIN users u ON o.user_id = u.id
    WHERE o.pharmacy_id = ${pharmacyId}
    ORDER BY o.created_at DESC
  `;
}

export async function getOrdersByUser(userId: string): Promise<any[]> {
  if (!sql) return [];
  return await sql`
    SELECT o.*, p.name as pharmacy_name
    FROM orders o
    JOIN pharmacies p ON o.pharmacy_id = p.id
    WHERE o.user_id = ${userId}
    ORDER BY o.created_at DESC
  `;
}

export async function updateOrderStatus(id: string, status: string): Promise<any> {
  if (!sql) return null;
  const now = new Date().toISOString();
  const result = await sql`
    UPDATE orders SET status = ${status}, updated_at = ${now} WHERE id = ${id} RETURNING *
  `;
  return result[0];
}

export async function getFavorites(userId: string): Promise<any[]> {
  if (!sql) return [];
  return await sql`
    SELECT f.*, m.name as medicine_name, m.description, m.active_ingredient, m.category, m.dosage, m.presentation
    FROM favorites f
    JOIN medicines m ON f.medicine_id = m.id
    WHERE f.user_id = ${userId}
  `;
}

export async function addFavorite(userId: string, medicineId: string): Promise<any> {
  if (!sql) return null;
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const result = await sql`
    INSERT INTO favorites (id, user_id, medicine_id, created_at) 
    VALUES (${id}, ${userId}, ${medicineId}, ${now}) RETURNING *
  `;
  return result[0];
}

export async function removeFavorite(userId: string, medicineId: string): Promise<void> {
  if (!sql) return;
  await sql`DELETE FROM favorites WHERE user_id = ${userId} AND medicine_id = ${medicineId}`;
}

export async function getCategories(): Promise<any[]> {
  if (!sql) return [];
  return await sql`SELECT * FROM categories`;
}
