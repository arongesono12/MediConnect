import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, Input, Card } from '@/components/ui';
import { useAppStore } from '@/store/appStore';

const mockInventory = [
  { id: '1', name: 'Paracetamol 500mg', category: 'Analgésicos', price: 5.99, stock: 150, isAvailable: true },
  { id: '2', name: 'Ibuprofeno 400mg', category: 'Antiinflamatorios', price: 8.50, stock: 85, isAvailable: true },
  { id: '3', name: 'Amoxicilina 500mg', category: 'Antibióticos', price: 12.99, stock: 0, isAvailable: false },
  { id: '4', name: 'Vitamina C 1000mg', category: 'Vitaminas', price: 6.50, stock: 200, isAvailable: true },
  { id: '5', name: 'Loratadina 10mg', category: 'Antialérgicos', price: 4.99, stock: 12, isAvailable: true },
  { id: '6', name: 'Aspirina 100mg', category: 'Analgésicos', price: 7.50, stock: 45, isAvailable: true },
];

export default function InventoryScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const categories = ['Todos', 'Analgésicos', 'Antibióticos', 'Vitaminas', 'Antialérgicos', 'Antiinflamatorios'];

  const filteredProducts = mockInventory.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !filterCategory || filterCategory === 'Todos' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleToggleAvailability = (productId: string) => {
    Alert.alert(
      'Cambiar Disponibilidad',
      '¿Desea cambiar el estado de disponibilidad de este producto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Confirmar', onPress: () => {} },
      ]
    );
  };

  const handleDeleteProduct = (productId: string) => {
    Alert.alert(
      'Eliminar Producto',
      '¿Está seguro de que desea eliminar este producto del inventario?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: () => {} },
      ]
    );
  };

  const handleEditProduct = (productId: string) => {
    router.push(`/pharmacist/edit-product/${productId}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Input
          placeholder="Buscar productos..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          leftIcon="search-outline"
          style={styles.searchInput}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContainer}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              (filterCategory === category || (!filterCategory && category === 'Todos')) && styles.categoryChipSelected,
            ]}
            onPress={() => setFilterCategory(category === 'Todos' ? null : category)}
          >
            <Text
              style={[
                styles.categoryChipText,
                (filterCategory === category || (!filterCategory && category === 'Todos')) && styles.categoryChipTextSelected,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{filteredProducts.length}</Text>
          <Text style={styles.statLabel}>Productos</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {filteredProducts.filter((p) => p.isAvailable).length}
          </Text>
          <Text style={styles.statLabel}>Disponibles</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: '#EF4444' }]}>
            {filteredProducts.filter((p) => p.stock < 20).length}
          </Text>
          <Text style={styles.statLabel}>Stock Bajo</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.listContainer}>
        {filteredProducts.map((product) => (
          <Card key={product.id} style={styles.productCard}>
            <View style={styles.productContent}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productCategory}>{product.category}</Text>
                <View style={styles.productDetails}>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Precio:</Text>
                    <Text style={styles.detailValue}>${product.price.toFixed(2)}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Stock:</Text>
                    <Text
                      style={[
                        styles.detailValue,
                        product.stock < 20 && { color: '#EF4444' },
                      ]}
                    >
                      {product.stock} unidades
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.productActions}>
                <TouchableOpacity
                  style={[
                    styles.availabilityButton,
                    product.isAvailable ? styles.availableButton : styles.unavailableButton,
                  ]}
                  onPress={() => handleToggleAvailability(product.id)}
                >
                  <Ionicons
                    name={product.isAvailable ? 'checkmark-circle' : 'close-circle'}
                    size={24}
                    color={product.isAvailable ? '#10B981' : '#EF4444'}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => handleEditProduct(product.id)}
                >
                  <Ionicons name="pencil" size={20} color="#3B82F6" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDeleteProduct(product.id)}
                >
                  <Ionicons name="trash" size={20} color="#EF4444" />
                </TouchableOpacity>
              </View>
            </View>
            {!product.isAvailable && (
              <View style={styles.unavailableBanner}>
                <Text style={styles.unavailableText}>Producto no disponible</Text>
              </View>
            )}
            {product.stock < 20 && product.isAvailable && (
              <View style={styles.lowStockBanner}>
                <Ionicons name="warning" size={14} color="#F59E0B" />
                <Text style={styles.lowStockText}>Stock bajo</Text>
              </View>
            )}
          </Card>
        ))}

        <TouchableOpacity
          style={styles.addProductCard}
          onPress={() => setShowAddModal(true)}
        >
          <Ionicons name="add-circle-outline" size={40} color="#3B82F6" />
          <Text style={styles.addProductText}>Agregar Producto</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    marginBottom: 0,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoriesScroll: {
    maxHeight: 50,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  categoryChipSelected: {
    backgroundColor: '#3B82F6',
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  categoryChipTextSelected: {
    color: '#FFFFFF',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 16,
  },
  statItem: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  listContainer: {
    flex: 1,
    padding: 16,
    paddingTop: 0,
  },
  productCard: {
    marginBottom: 12,
    overflow: 'hidden',
  },
  productContent: {
    flexDirection: 'row',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  productCategory: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  productDetails: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    marginRight: 4,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
  },
  productActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  availabilityButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  availableButton: {
    backgroundColor: '#D1FAE5',
  },
  unavailableButton: {
    backgroundColor: '#FEE2E2',
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unavailableBanner: {
    backgroundColor: '#FEE2E2',
    paddingVertical: 6,
    marginTop: 12,
    marginHorizontal: -16,
    marginBottom: -16,
    alignItems: 'center',
  },
  unavailableText: {
    fontSize: 12,
    color: '#DC2626',
    fontWeight: '500',
  },
  lowStockBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingVertical: 6,
    marginTop: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
    gap: 4,
  },
  lowStockText: {
    fontSize: 12,
    color: '#D97706',
    fontWeight: '500',
  },
  addProductCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#3B82F6',
    marginTop: 8,
  },
  addProductText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3B82F6',
    marginTop: 8,
  },
});
