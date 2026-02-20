import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, Card } from '@/components/ui';

const mockMedicine = {
  id: '1',
  name: 'Paracetamol 500mg',
  description: 'Analgésico y antipirético utilizado para aliviar el dolor y reducir la fiebre.',
  activeIngredient: 'Paracetamol',
  category: 'Analgésicos',
  dosage: '500mg',
  presentation: 'Comprimidos',
  imageUrl: '',
};

const mockAvailability = [
  { id: '1', pharmacy: 'Farmacia Central', price: 5.99, stock: 150, distance: '0.5 km', available: true, address: 'Av. Principal 123' },
  { id: '2', pharmacy: 'Farmacia Salud', price: 6.50, stock: 85, distance: '1.2 km', available: true, address: 'Calle Secundaria 456' },
  { id: '3', pharmacy: 'Farmacia 24hrs', price: 7.00, stock: 0, distance: '1.5 km', available: false, address: 'Plaza Central 789' },
  { id: '4', pharmacy: 'Botica del Pueblo', price: 5.50, stock: 200, distance: '2.0 km', available: true, address: 'Jr. Los Álamos 321' },
];

export default function MedicineDetailScreen() {
  const { id } = useLocalSearchParams();

  const handlePharmacyPress = (pharmacyId: string) => {
    router.push(`/pharmacy/${pharmacyId}`);
  };

  const handleAddToCart = () => {
    console.log('Add to cart');
  };

  const lowestPrice = Math.min(...mockAvailability.filter(a => a.available).map(a => a.price));
  const availableCount = mockAvailability.filter(a => a.available).length;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#1F2937" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareButton}>
            <Ionicons name="share-outline" size={24} color="#1F2937" />
          </TouchableOpacity>
        </View>

        <View style={styles.medicineInfo}>
          <View style={styles.medicineIcon}>
            <Ionicons name="medical" size={48} color="#10B981" />
          </View>
          <Text style={styles.medicineName}>{mockMedicine.name}</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{mockMedicine.category}</Text>
          </View>

          <View style={styles.quickInfo}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Precio desde</Text>
              <Text style={styles.infoValue}>${lowestPrice.toFixed(2)}</Text>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Disponibilidad</Text>
              <Text style={styles.infoValue}>{availableCount} farmacias</Text>
            </View>
          </View>
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Información del Producto</Text>
          <Card style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Principio Activo</Text>
              <Text style={styles.detailValue}>{mockMedicine.activeIngredient}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Dosificación</Text>
              <Text style={styles.detailValue}>{mockMedicine.dosage}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Presentación</Text>
              <Text style={styles.detailValue}>{mockMedicine.presentation}</Text>
            </View>
          </Card>

          <Text style={styles.sectionTitle}>Descripción</Text>
          <Text style={styles.description}>{mockMedicine.description}</Text>
        </View>

        <View style={styles.availabilitySection}>
          <Text style={styles.sectionTitle}>Disponibilidad en Farmacias</Text>
          {mockAvailability.map((item) => (
            <Card key={item.id} style={styles.pharmacyCard}>
              <TouchableOpacity onPress={() => handlePharmacyPress(item.id)}>
                <View style={styles.pharmacyHeader}>
                  <View style={styles.pharmacyInfo}>
                    <Text style={styles.pharmacyName}>{item.pharmacy}</Text>
                    <View style={styles.pharmacyLocation}>
                      <Ionicons name="location-outline" size={14} color="#6B7280" />
                      <Text style={styles.pharmacyAddress}>{item.address}</Text>
                    </View>
                  </View>
                  <View style={styles.pharmacyRight}>
                    <Text style={styles.distance}>{item.distance}</Text>
                  </View>
                </View>

                <View style={styles.pharmacyDetails}>
                  <View style={styles.pharmacyDetailItem}>
                    <Text style={styles.detailLabel}>Precio</Text>
                    <Text style={[styles.detailValue, { color: '#10B981', fontWeight: '700' }]}>
                      ${item.price.toFixed(2)}
                    </Text>
                  </View>
                  <View style={styles.pharmacyDetailItem}>
                    <Text style={styles.detailLabel}>Stock</Text>
                    <Text style={[styles.detailValue, { color: item.stock > 0 ? '#1F2937' : '#EF4444' }]}>
                      {item.stock > 0 ? `${item.stock} unidades` : 'Agotado'}
                    </Text>
                  </View>
                </View>

                {item.available ? (
                  <Button
                    title="Ver en Farmacia"
                    onPress={() => handlePharmacyPress(item.id)}
                    variant="outline"
                    style={styles.viewButton}
                  />
                ) : (
                  <View style={styles.unavailableBanner}>
                    <Text style={styles.unavailableText}>No disponible</Text>
                  </View>
                )}
              </TouchableOpacity>
            </Card>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Añadir a Favoritos"
          onPress={() => {}}
          variant="ghost"
          icon={<Ionicons name="heart-outline" size={20} color="#10B981" />}
          style={styles.favoriteButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  medicineInfo: {
    alignItems: 'center',
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  medicineIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  medicineName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  categoryBadge: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 16,
  },
  categoryText: {
    fontSize: 14,
    color: '#059669',
    fontWeight: '500',
  },
  quickInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
  },
  infoDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E5E7EB',
  },
  infoLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  detailsSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  detailsCard: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  detailLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 22,
  },
  availabilitySection: {
    padding: 16,
  },
  pharmacyCard: {
    marginBottom: 12,
  },
  pharmacyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  pharmacyInfo: {
    flex: 1,
  },
  pharmacyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  pharmacyLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  pharmacyAddress: {
    fontSize: 13,
    color: '#6B7280',
    marginLeft: 4,
  },
  pharmacyRight: {
    alignItems: 'flex-end',
  },
  distance: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
  },
  pharmacyDetails: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 24,
  },
  pharmacyDetailItem: {
    flex: 1,
  },
  viewButton: {
    marginTop: 4,
  },
  unavailableBanner: {
    backgroundColor: '#FEE2E2',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  unavailableText: {
    fontSize: 14,
    color: '#DC2626',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#FFFFFF',
  },
  favoriteButton: {
    flex: 1,
  },
});
