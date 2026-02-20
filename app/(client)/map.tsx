import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PharmacyCard } from '@/components/ui';

const mockPharmacies = [
  { id: '1', name: 'Farmacia Central', address: 'Av. Principal 123', phone: '+51 999 999 001', latitude: -12.0464, longitude: -77.0428 },
  { id: '2', name: 'Farmacia Salud', address: 'Calle Secundaria 456', phone: '+51 999 999 002', latitude: -12.0474, longitude: -77.0438 },
  { id: '3', name: 'Farmacia 24hrs', address: 'Plaza Central 789', phone: '+51 999 999 003', latitude: -12.0454, longitude: -77.0418 },
  { id: '4', name: 'Farmacia del Pueblo', address: 'Av. Los Álamos 321', phone: '+51 999 999 004', latitude: -12.0484, longitude: -77.0448 },
  { id: '5', name: 'Botica Salud', address: 'Jr. San Martín 654', phone: '+51 999 999 005', latitude: -12.0444, longitude: -77.0408 },
];

export default function MapScreen() {
  const [selectedPharmacy, setSelectedPharmacy] = useState<typeof mockPharmacies[0] | null>(null);
  const [userLocation, setUserLocation] = useState({ latitude: -12.0464, longitude: -77.0428 });

  const handlePharmacySelect = (pharmacy: typeof mockPharmacies[0]) => {
    setSelectedPharmacy(pharmacy);
  };

  const handleCall = (phone: string) => {
    console.log('Calling:', phone);
  };

  const handleDirections = (pharmacy: typeof mockPharmacies[0]) => {
    console.log('Getting directions to:', pharmacy.name);
  };

  return (
    <View style={styles.container}>
      <View style={styles.mapPlaceholder}>
        <View style={styles.mapContent}>
          <Ionicons name="map" size={64} color="#10B981" />
          <Text style={styles.mapText}>Mapa de Farmacias</Text>
          <Text style={styles.mapSubtext}>
            Ubicación: {userLocation.latitude.toFixed(4)}, {userLocation.longitude.toFixed(4)}
          </Text>
          
          <View style={styles.pharmacyMarkers}>
            {mockPharmacies.map((pharmacy) => (
              <TouchableOpacity
                key={pharmacy.id}
                style={[
                  styles.marker,
                  selectedPharmacy?.id === pharmacy.id && styles.markerSelected,
                ]}
                onPress={() => handlePharmacySelect(pharmacy)}
              >
                <Ionicons
                  name="medical"
                  size={20}
                  color={selectedPharmacy?.id === pharmacy.id ? '#FFFFFF' : '#10B981'}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.listContainer}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Farmacias Cercanas</Text>
          <View style={styles.locationBadge}>
            <Ionicons name="location" size={14} color="#10B981" />
            <Text style={styles.locationText}>5 encontradas</Text>
          </View>
        </View>

        {mockPharmacies.map((pharmacy) => (
          <PharmacyCard
            key={pharmacy.id}
            name={pharmacy.name}
            address={pharmacy.address}
            phone={pharmacy.phone}
            distance={`${(Math.random() * 3).toFixed(1)} km`}
            onPress={() => handlePharmacySelect(pharmacy)}
            onCallPress={() => handleCall(pharmacy.phone)}
            onDirectionsPress={() => handleDirections(pharmacy)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  mapPlaceholder: {
    height: 250,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapContent: {
    alignItems: 'center',
  },
  mapText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginTop: 8,
  },
  mapSubtext: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  pharmacyMarkers: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },
  marker: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  markerSelected: {
    backgroundColor: '#10B981',
  },
  listContainer: {
    flex: 1,
    padding: 16,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '500',
  },
});
