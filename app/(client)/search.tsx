import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SearchBar, MedicineCard, CategoryCard, EmptyState } from '@/components/ui';
import { useAppStore } from '@/store/appStore';

const mockSearchResults = [
  { id: '1', name: 'Paracetamol 500mg', price: 5.99, pharmacy: 'Farmacia Central', distance: '0.5 km', available: true },
  { id: '2', name: 'Paracetamol 1000mg', price: 7.50, pharmacy: 'Farmacia Salud', distance: '1.2 km', available: true },
  { id: '3', name: 'Panadol Extra', price: 8.99, pharmacy: 'Farmacia del Pueblo', distance: '2.0 km', available: true },
  { id: '4', name: 'Tylenol 500mg', price: 9.50, pharmacy: 'Farmacia 24hrs', distance: '1.5 km', available: true },
  { id: '5', name: 'Calpol', price: 6.99, pharmacy: 'Farmacia Central', distance: '0.5 km', available: false },
];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const { categories, favorites, addFavorite, removeFavorite, searchHistory, addToSearchHistory } = useAppStore();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      addToSearchHistory(searchQuery.trim());
    }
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

  const handleCategorySelect = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
    }
  };

  const handleHistoryPress = (query: string) => {
    setSearchQuery(query);
  };

  const displayedResults = searchQuery.trim()
    ? mockSearchResults.filter(m => 
        m.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : selectedCategory
    ? mockSearchResults
    : [];

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Buscar medicamentos..."
          onFocus={() => {}}
        />
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Ionicons name="options" size={20} color={showFilters ? '#10B981' : '#6B7280'} />
        </TouchableOpacity>
      </View>

      {showFilters && (
        <View style={styles.filtersContainer}>
          <Text style={styles.filterTitle}>Categorías</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryChip,
                  selectedCategory === category.id && styles.categoryChipSelected,
                ]}
                onPress={() => handleCategorySelect(category.id)}
              >
                <Text style={styles.categoryChipIcon}>{category.icon}</Text>
                <Text
                  style={[
                    styles.categoryChipText,
                    selectedCategory === category.id && styles.categoryChipTextSelected,
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      <ScrollView showsVerticalScrollIndicator={false}>
        {!searchQuery && !selectedCategory && (
          <View style={styles.historySection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Búsquedas Recientes</Text>
              <TouchableOpacity>
                <Text style={styles.clearText}>Limpiar</Text>
              </TouchableOpacity>
            </View>
            {searchHistory.length > 0 ? (
              searchHistory.map((query, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.historyItem}
                  onPress={() => handleHistoryPress(query)}
                >
                  <Ionicons name="time-outline" size={18} color="#9CA3AF" />
                  <Text style={styles.historyText}>{query}</Text>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.emptyHistory}>
                <Ionicons name="search" size={40} color="#D1D5DB" />
                <Text style={styles.emptyHistoryText}>
                  Realiza búsquedas para verlas aquí
                </Text>
              </View>
            )}
          </View>
        )}

        {(searchQuery || selectedCategory) && displayedResults.length > 0 && (
          <View style={styles.resultsSection}>
            <Text style={styles.resultsCount}>
              {displayedResults.length} resultado{displayedResults.length !== 1 ? 's' : ''}
            </Text>
            {displayedResults.map((medicine) => (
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
          </View>
        )}

        {(searchQuery || selectedCategory) && displayedResults.length === 0 && (
          <EmptyState
            icon="🔍"
            title="No se encontraron resultados"
            message={`No hay medicamentos que coincidan con "${searchQuery || selectedCategory}"`}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 16,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  filtersContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  categoriesScroll: {
    paddingRight: 16,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
  },
  categoryChipSelected: {
    backgroundColor: '#10B981',
  },
  categoryChipIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
  },
  categoryChipTextSelected: {
    color: '#FFFFFF',
  },
  historySection: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  clearText: {
    fontSize: 14,
    color: '#EF4444',
    fontWeight: '500',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  historyText: {
    fontSize: 15,
    color: '#4B5563',
    marginLeft: 12,
  },
  emptyHistory: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyHistoryText: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
  },
  resultsSection: {
    padding: 16,
  },
  resultsCount: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
});
