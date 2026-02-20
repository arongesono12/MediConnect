import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, Card, MedicineCard } from '@/components/ui';

const mockPharmacy = {
  id: '1',
  name: 'Farmacia Central',
  address: 'Av. Principal 123, Lima',
  phone: '+51 999 999 001',
  email: 'central@mediconnect.com',
  horario: '24 horas',
  latitude: -12.0464,
  longitude: -77.0428,
  rating: 4.5,
  reviews: 128,
};

const mockMedicines = [
  { id: '1', name: 'Paracetamol 500mg', price: 5.99, stock: 150, available: true },
  { id: '2', name: 'Ibuprofeno 400mg', price: 8.50, stock: 85, available: true },
  { id: '3', name: 'Vitamina C 1000mg', price: 6.50, stock: 200, available: true },
  { id: '4', name: 'Loratadina 10mg', price: 4.99, stock: 12, available: true },
  { id: '5', name: 'Amoxicilina 500mg', price: 12.99, stock: 0, available: false },
];

export default function PharmacyDetailScreen() {
  const { id } = useLocalSearchParams();

  const handleCall = () => {
    console.log('Calling pharmacy');
  };

  const handleDirections = () => {
    console.log('Getting directions');
  };

  const handleMedicinePress = (medicineId: string) => {
    router.push(`/medicine/${medicineId}`);
  };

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

        <View style={styles.pharmacyInfo}>
          <View style={styles.pharmacyIcon}>
            <Ionicons name="medical" size={48} color="#10B981" />
          </View>
          <Text style={styles.pharmacyName}>{mockPharmacy.name}</Text>
          
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={18} color="#F59E0B" />
            <Text style={styles.rating}>{mockPharmacy.rating}</Text>
            <Text style={styles.reviews}>({mockPharmacy.reviews} reseñas)</Text>
          </View>

          <View style={styles.infoCards}>
            <TouchableOpacity style={styles.infoCard} onPress={handleDirections}>
              <Ionicons name="navigate" size={24} color="#10B981" />
              <Text style={styles.infoCardText}>Cómo Llegar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.infoCard} onPress={handleCall}>
              <Ionicons name="call" size={24} color="#10B981" />
              <Text style={styles.infoCardText}>Llamar</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Información</Text>
          <Card style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Ionicons name="location" size={20} color="#6B7280" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Dirección</Text>
                <Text style={styles.detailValue}>{mockPharmacy.address}</Text>
              </View>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="call" size={20} color="#6B7280" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Teléfono</Text>
                <Text style={styles.detailValue}>{mockPharmacy.phone}</Text>
              </View>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="mail" size={20} color="#6B7280" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Correo</Text>
                <Text style={styles.detailValue}>{mockPharmacy.email}</Text>
              </View>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="time" size={20} color="#6B7280" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Horario</Text>
                <Text style={styles.detailValue}>{mockPharmacy.horario}</Text>
              </View>
            </View>
          </Card>
        </View>

        <View style={styles.mapSection}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map" size={40} color="#10B981" />
            <Text style={styles.mapText}>Mapa de Ubicación</Text>
            <Text style={styles.mapCoords}>
              Lat: {mockPharmacy.latitude}, Lng: {mockPharmacy.longitude}
            </Text>
          </View>
        </View>

        <View style={styles.medicinesSection}>
          <Text style={styles.sectionTitle}>Medicamentos Disponibles</Text>
          <Text style={styles.medicinesCount}>
            {mockMedicines.filter(m => m.available).length} disponibles • {mockMedicines.filter(m => !m.available).length} agotados
          </Text>
          
          {mockMedicines.map((medicine) => (
            <MedicineCard
              key={medicine.id}
              name={medicine.name}
              price={medicine.price}
              available={medicine.available}
              onPress={() => handleMedicinePress(medicine.id)}
            />
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Ver en Mapa"
          onPress={handleDirections}
          variant="outline"
          icon={<Ionicons name="map" size={20} color="#10B981" />}
          style={styles.footerButton}
        />
        <Button
          title="Llamar"
          onPress={handleCall}
          icon={<Ionicons name="call" size={20} color="#FFFFFF" />}
          style={styles.footerButton}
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
  pharmacyInfo: {
    alignItems: 'center',
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  pharmacyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  pharmacyName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 4,
  },
  reviews: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
  },
  infoCards: {
    flexDirection: 'row',
    gap: 12,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  infoCardText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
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
  detailsCard: {},
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 12,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 15,
    color: '#1F2937',
  },
  mapSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  mapPlaceholder: {
    height: 150,
    backgroundColor: '#E5E7EB',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginTop: 8,
  },
  mapCoords: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  medicinesSection: {
    padding: 16,
    paddingBottom: 100,
  },
  medicinesCount: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  footerButton: {
    flex: 1,
  },
});
