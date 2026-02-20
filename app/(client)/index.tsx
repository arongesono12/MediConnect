import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SearchBar, CategoryCard, MedicineCard, Card } from '@/components/ui';
import { useAppStore } from '@/store/appStore';

const mockMedicines = [
  { id: '1', name: 'Paracetamol 500mg', price: 5.99, pharmacy: 'Farmacia Central', distance: '0.5 km', available: true },
  { id: '2', name: 'Ibuprofeno 400mg', price: 8.50, pharmacy: 'Farmacia Salud', distance: '1.2 km', available: true },
  { id: '3', name: 'Amoxicilina 500mg', price: 12.99, pharmacy: 'Farmacia del Pueblo', distance: '2.0 km', available: false },
  { id: '4', name: 'Vitamina C 1000mg', price: 6.50, pharmacy: 'Farmacia Central', distance: '0.5 km', available: true },
  { id: '5', name: 'Loratadina 10mg', price: 4.99, pharmacy: 'Farmacia 24hrs', distance: '1.5 km', available: true },
];

const mockPharmacies = [
  { id: '1', name: 'Farmacia Central', address: 'Av. Principal 123', distance: '0.5 km', phone: '+51 999 999 001' },
  { id: '2', name: 'Farmacia Salud', address: 'Calle Secundaria 456', distance: '1.2 km', phone: '+51 999 999 002' },
  { id: '3', name: 'Farmacia 24hrs', address: 'Plaza Central 789', distance: '1.5 km', phone: '+51 999 999 003' },
];

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const { categories, user, favorites, addFavorite, removeFavorite } = useAppStore();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push({ pathname: '/(client)/search', params: { q: searchQuery } });
    }
  };

  const handleCategoryPress = (categoryId: string) => {
    router.push({ pathname: '/(client)/search', params: { category: categoryId } });
  };

  const handleMedicinePress = (medicineId: string) => {
    router.push(`/medicine/${medicineId}`);
  };

  const handleFavoritePress = (medicineId: string) => {
    if (favorites.includes(medicineId)) {
      removeFavorite(medicineId);
    } else {
      addFavorite(medicineId);
    }
  };

  const handlePharmacyPress = (pharmacyId: string) => {
    router.push(`/pharmacy/${pharmacyId}`);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#10B981', '#059669']} style={styles.headerGradient}>
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Hola, {user?.name || 'Usuario'} 👋</Text>
              <Text style={styles.subtitle}>¿Qué medicamento buscas?</Text>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
          </View>

          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Buscar medicamentos..."
            onPress={handleSearch}
          />
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categorías</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Ver todas</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                name={category.name}
                icon={category.icon}
                color={category.color}
                onPress={() => handleCategoryPress(category.id)}
              />
            ))}
          </ScrollView>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Medicamentos Populares</Text>
            <TouchableOpacity onPress={() => router.push('/(client)/search')}>
              <Text style={styles.seeAll}>Ver todas</Text>
            </TouchableOpacity>
          </View>

          {mockMedicines.slice(0, 3).map((medicine) => (
            <MedicineCard
              key={medicine.id}
              name={medicine.name}
              price={medicine.price}
              pharmacy={medicine.pharmacy}
              distance={medicine.distance}
              available={medicine.available}
              onPress={() => handleMedicinePress(medicine.id)}
              onFavoritePress={() => handleFavoritePress(medicine.id)}
              isFavorite={favorites.includes(medicine.id)}
            />
          ))}

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Farmacias Cercanas</Text>
            <TouchableOpacity onPress={() => router.push('/(client)/map')}>
              <Text style={styles.seeAll}>Ver mapa</Text>
            </TouchableOpacity>
          </View>

          {mockPharmacies.map((pharmacy) => (
            <Card
              key={pharmacy.id}
              style={styles.pharmacyCard}
              onPress={() => handlePharmacyPress(pharmacy.id)}
            >
              <View style={styles.pharmacyContent}>
                <View style={styles.pharmacyIconContainer}>
                  <Ionicons name="medical" size={24} color="#10B981" />
                </View>
                <View style={styles.pharmacyInfo}>
                  <Text style={styles.pharmacyName}>{pharmacy.name}</Text>
                  <View style={styles.pharmacyDetail}>
                    <Ionicons name="location-outline" size={14} color="#6B7280" />
                    <Text style={styles.pharmacyAddress}>{pharmacy.address}</Text>
                  </View>
                </View>
                <View style={styles.pharmacyRight}>
                  <Text style={styles.pharmacyDistance}>{pharmacy.distance}</Text>
                  <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </View>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  headerGradient: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#EF4444',
    borderWidth: 2,
    borderColor: '#10B981',
  },
  content: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  seeAll: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '500',
  },
  categoriesContainer: {
    paddingRight: 16,
    marginBottom: 8,
  },
  pharmacyCard: {
    marginBottom: 12,
  },
  pharmacyContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pharmacyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  pharmacyInfo: {
    flex: 1,
  },
  pharmacyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  pharmacyDetail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pharmacyAddress: {
    fontSize: 13,
    color: '#6B7280',
    marginLeft: 4,
  },
  pharmacyRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pharmacyDistance: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    marginRight: 4,
  },
});
