import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
}

export function Card({ children, style, onPress, variant = 'default' }: CardProps) {
  const cardStyles = [
    styles.card,
    variant === 'elevated' && styles.elevated,
    variant === 'outlined' && styles.outlined,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={cardStyles}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyles}>{children}</View>;
}

interface CategoryCardProps {
  name: string;
  icon: string;
  color: string;
  onPress: () => void;
}

export function CategoryCard({ name, icon, color, onPress }: CategoryCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.categoryCard}>
      <LinearGradient
        colors={[color, `${color}CC`]}
        style={styles.categoryGradient}
      >
        <Text style={styles.categoryIcon}>{icon}</Text>
        <Text style={styles.categoryName} numberOfLines={2}>{name}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

interface MedicineCardProps {
  name: string;
  price?: number;
  pharmacy?: string;
  distance?: string;
  available?: boolean;
  onPress: () => void;
  onFavoritePress?: () => void;
  isFavorite?: boolean;
}

export function MedicineCard({
  name,
  price,
  pharmacy,
  distance,
  available,
  onPress,
  onFavoritePress,
  isFavorite,
}: MedicineCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.medicineCard}>
      <View style={styles.medicineContent}>
        <View style={styles.medicineInfo}>
          <Text style={styles.medicineName} numberOfLines={2}>{name}</Text>
          {pharmacy && (
            <View style={styles.medicineDetail}>
              <Ionicons name="location-outline" size={14} color="#6B7280" />
              <Text style={styles.medicineDetailText}>{pharmacy}</Text>
            </View>
          )}
          {distance && (
            <View style={styles.medicineDetail}>
              <Ionicons name="navigate-outline" size={14} color="#6B7280" />
              <Text style={styles.medicineDetailText}>{distance}</Text>
            </View>
          )}
        </View>
        <View style={styles.medicineRight}>
          {price !== undefined && (
            <Text style={styles.medicinePrice}>${price.toFixed(2)}</Text>
          )}
          {available !== undefined && (
            <View style={[styles.availabilityBadge, available ? styles.available : styles.unavailable]}>
              <Text style={[styles.availabilityText, available ? styles.availableText : styles.unavailableText]}>
                {available ? 'Disponible' : 'Agotado'}
              </Text>
            </View>
          )}
          {onFavoritePress && (
            <TouchableOpacity onPress={onFavoritePress} style={styles.favoriteButton}>
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={24}
                color={isFavorite ? '#EF4444' : '#9CA3AF'}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

interface PharmacyCardProps {
  name: string;
  address: string;
  phone?: string;
  distance?: string;
  onPress: () => void;
  onCallPress?: () => void;
  onDirectionsPress?: () => void;
}

export function PharmacyCard({
  name,
  address,
  phone,
  distance,
  onPress,
  onCallPress,
  onDirectionsPress,
}: PharmacyCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.pharmacyCard}>
      <View style={styles.pharmacyHeader}>
        <View style={styles.pharmacyInfo}>
          <Text style={styles.pharmacyName} numberOfLines={1}>{name}</Text>
          <View style={styles.pharmacyDetail}>
            <Ionicons name="location-outline" size={14} color="#6B7280" />
            <Text style={styles.pharmacyAddress} numberOfLines={2}>{address}</Text>
          </View>
          {distance && (
            <View style={styles.pharmacyDetail}>
              <Ionicons name="navigate-outline" size={14} color="#10B981" />
              <Text style={styles.pharmacyDistance}>{distance}</Text>
            </View>
          )}
        </View>
      </View>
      <View style={styles.pharmacyActions}>
        {phone && onCallPress && (
          <TouchableOpacity onPress={onCallPress} style={styles.actionButton}>
            <Ionicons name="call-outline" size={20} color="#10B981" />
          </TouchableOpacity>
        )}
        {onDirectionsPress && (
          <TouchableOpacity onPress={onDirectionsPress} style={styles.actionButton}>
            <Ionicons name="navigate-outline" size={20} color="#10B981" />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  elevated: {
    shadowOpacity: 0.1,
    elevation: 4,
  },
  outlined: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryCard: {
    width: 80,
    height: 90,
    marginRight: 12,
  },
  categoryGradient: {
    flex: 1,
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryIcon: {
    fontSize: 28,
    marginBottom: 4,
  },
  categoryName: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  medicineCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  medicineContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  medicineInfo: {
    flex: 1,
    marginRight: 12,
  },
  medicineName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
  },
  medicineDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  medicineDetailText: {
    fontSize: 13,
    color: '#6B7280',
    marginLeft: 4,
  },
  medicineRight: {
    alignItems: 'flex-end',
  },
  medicinePrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10B981',
    marginBottom: 4,
  },
  availabilityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  available: {
    backgroundColor: '#D1FAE5',
  },
  unavailable: {
    backgroundColor: '#FEE2E2',
  },
  availabilityText: {
    fontSize: 12,
    fontWeight: '500',
  },
  availableText: {
    color: '#059669',
  },
  unavailableText: {
    color: '#DC2626',
  },
  favoriteButton: {
    padding: 4,
  },
  pharmacyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  pharmacyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pharmacyInfo: {
    flex: 1,
  },
  pharmacyName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 6,
  },
  pharmacyDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  pharmacyAddress: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
    flex: 1,
  },
  pharmacyDistance: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    marginLeft: 4,
  },
  pharmacyActions: {
    flexDirection: 'row',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
});
