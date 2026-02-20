-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    role VARCHAR(20) NOT NULL CHECK (role IN ('client', 'pharmacist')),
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Pharmacies table
CREATE TABLE pharmacies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    phone VARCHAR(50) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    horario VARCHAR(100) NOT NULL,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Medicines table
CREATE TABLE medicines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    active_ingredient VARCHAR(255),
    category VARCHAR(100),
    dosage VARCHAR(100),
    presentation VARCHAR(100),
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Inventory table
CREATE TABLE inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pharmacy_id UUID REFERENCES pharmacies(id) ON DELETE CASCADE,
    medicine_id UUID REFERENCES medicines(id) ON DELETE CASCADE,
    price DECIMAL(10, 2) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    is_available BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(pharmacy_id, medicine_id)
);

-- Orders table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    pharmacy_id UUID REFERENCES pharmacies(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled')),
    total_amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order Items table
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    inventory_id UUID REFERENCES inventory(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Favorites table
CREATE TABLE favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    medicine_id UUID REFERENCES medicines(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, medicine_id)
);

-- Categories table
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(50),
    color VARCHAR(20)
);

-- Insert default categories
INSERT INTO categories (name, icon, color) VALUES
    ('Analgésicos', '💊', '#FF6B6B'),
    ('Antibióticos', '🦠', '#4ECDC4'),
    ('Vitaminas', '💊', '#45B7D1'),
    ('Antialérgicos', '🤧', '#96CEB4'),
    ('Antiinflamatorios', '🔥', '#FFEAA7'),
    ('Medicamentos Infantil', '👶', '#DDA0DD'),
    ('Cuidado Personal', '🧴', '#98D8C8'),
    ('Primeros Auxilios', '🩹', '#F7DC6F');

-- Insert sample medicines
INSERT INTO medicines (name, description, active_ingredient, category, dosage, presentation) VALUES
    ('Paracetamol 500mg', 'Analgésico y antipirético para aliviar dolor y fiebre', 'Paracetamol', 'Analgésicos', '500mg', 'Comprimidos'),
    ('Ibuprofeno 400mg', 'Antiinflamatorio no esteroideo para dolor e inflamación', 'Ibuprofeno', 'Antiinflamatorios', '400mg', 'Comprimidos'),
    ('Amoxicilina 500mg', 'Antibiótico para infecciones bacterianas', 'Amoxicilina', 'Antibióticos', '500mg', 'Cápsulas'),
    ('Vitamina C 1000mg', 'Suplemento vitamónico para fortalecer el sistema inmune', 'Ácido ascórbico', 'Vitaminas', '1000mg', 'Comprimidos'),
    ('Loratadina 10mg', 'Antihistamínico para alergias', 'Loratadina', 'Antialérgicos', '10mg', 'Comprimidos'),
    ('Aspirina 100mg', 'Analgésico y antipirético', 'Ácido acetilsalicílico', 'Analgésicos', '100mg', 'Comprimidos'),
    ('Omeprazol 20mg', 'Inhibidor de la bomba de protones para acidez', 'Omeprazol', 'Cuidado Personal', '20mg', 'Cápsulas'),
    ('Salbutamol 100mcg', 'Broncodilatador para problemas respiratorios', 'Salbutamol', 'Cuidado Personal', '100mcg', 'Inhalador');

-- Create indexes
CREATE INDEX idx_pharmacies_user_id ON pharmacies(user_id);
CREATE INDEX idx_inventory_pharmacy_id ON inventory(pharmacy_id);
CREATE INDEX idx_inventory_medicine_id ON inventory(medicine_id);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_pharmacy_id ON orders(pharmacy_id);
CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_medicines_name ON medicines(name);
CREATE INDEX idx_medicines_category ON medicines(category);
