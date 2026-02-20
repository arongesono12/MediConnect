import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth, useUser } from '@clerk/clerk-expo';
import { Button, Input, Card } from '@/components/ui';
import { useAppStore } from '@/store/appStore';

const mockPharmacy = {
  name: 'Farmacia Central',
  address: 'Av. Principal 123, Lima',
  phone: '+51 999 999 001',
  email: 'central@mediconnect.com',
  horario: '24 horas',
  latitude: -12.0464,
  longitude: -77.0428,
};

export default function PharmacistProfileScreen() {
  const { logout } = useAppStore();
  const { signOut } = useAuth();
  const { user: clerkUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [is24Hours, setIs24Hours] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const handleLogout = async () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que deseas cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar Sesión',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
              logout();
              router.replace('/(auth)/login');
            } catch (error) {
              console.error('Logout error:', error);
            }
          },
        },
      ]
    );
  };

  // Get user name from Clerk
  const userName = clerkUser?.fullName || clerkUser?.firstName || 'Farmacia';

  const menuItems = [
    { icon: 'cube-outline', label: 'Gestionar Inventario', route: '/(pharmacist)/inventory' },
    { icon: 'receipt-outline', label: 'Mis Pedidos', route: '/(pharmacist)/orders' },
    { icon: 'analytics-outline', label: 'Estadísticas', route: '/pharmacist/stats' },
    { icon: 'time-outline', label: 'Horario de Atención', route: '/pharmacist/schedule' },
    { icon: 'location-outline', label: 'Ubicación', route: '/pharmacist/location' },
    { icon: 'person-outline', label: 'Datos de la Farmacia', route: '/pharmacist/edit' },
  ];

  const settingItems = [
    { icon: 'notifications-outline', label: 'Notificaciones', value: notifications, onToggle: setNotifications },
    { icon: 'time-outline', label: 'Abierto 24 horas', value: is24Hours, onToggle: setIs24Hours },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <Card style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.pharmacyIcon}>
              <Ionicons name="medical" size={40} color="#3B82F6" />
            </View>
            <Text style={styles.pharmacyName}>{mockPharmacy.name}</Text>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Farmacia Verificada</Text>
            </View>
          </View>

          <View style={styles.infoSection}>
            <View style={styles.infoItem}>
              <Ionicons name="location" size={18} color="#6B7280" />
              <Text style={styles.infoText}>{mockPharmacy.address}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="call" size={18} color="#6B7280" />
              <Text style={styles.infoText}>{mockPharmacy.phone}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="mail" size={18} color="#6B7280" />
              <Text style={styles.infoText}>{mockPharmacy.email}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="time" size={18} color="#6B7280" />
              <Text style={styles.infoText}>{mockPharmacy.horario}</Text>
            </View>
          </View>

          <Button
            title="Editar Información"
            onPress={() => setIsEditing(!isEditing)}
            variant="outline"
            style={styles.editButton}
          />
        </Card>

        {isEditing && (
          <Card style={styles.editCard}>
            <Text style={styles.editTitle}>Editar Información</Text>
            <Input
              label="Nombre de la Farmacia"
              value={mockPharmacy.name}
              placeholder="Nombre de la farmacia"
              leftIcon="business-outline"
            />
            <Input
              label="Dirección"
              value={mockPharmacy.address}
              placeholder="Dirección"
              leftIcon="location-outline"
            />
            <Input
              label="Teléfono"
              value={mockPharmacy.phone}
              placeholder="Teléfono"
              leftIcon="call-outline"
              keyboardType="phone-pad"
            />
            <Input
              label="Correo Electrónico"
              value={mockPharmacy.email}
              placeholder="Correo"
              leftIcon="mail-outline"
              keyboardType="email-address"
            />
            <View style={styles.editActions}>
              <Button
                title="Cancelar"
                onPress={() => setIsEditing(false)}
                variant="ghost"
                style={styles.cancelButton}
              />
              <Button
                title="Guardar"
                onPress={() => {
                  setIsEditing(false);
                  Alert.alert('Éxito', 'Información actualizada correctamente');
                }}
                style={styles.saveButton}
              />
            </View>
          </Card>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Gestión</Text>
          <Card style={styles.menuCard}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.menuItem,
                  index < menuItems.length - 1 && styles.menuItemBorder,
                ]}
              >
                <View style={styles.menuItemLeft}>
                  <View style={styles.menuIconContainer}>
                    <Ionicons name={item.icon as any} size={20} color="#3B82F6" />
                  </View>
                  <Text style={styles.menuItemLabel}>{item.label}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
              </TouchableOpacity>
            ))}
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Configuración</Text>
          <Card style={styles.menuCard}>
            {settingItems.map((item, index) => (
              <View
                key={index}
                style={[
                  styles.settingItem,
                  index < settingItems.length - 1 && styles.menuItemBorder,
                ]}
              >
                <View style={styles.menuItemLeft}>
                  <View style={styles.menuIconContainer}>
                    <Ionicons name={item.icon as any} size={20} color="#3B82F6" />
                  </View>
                  <Text style={styles.menuItemLabel}>{item.label}</Text>
                </View>
                <Switch
                  value={item.value}
                  onValueChange={item.onToggle}
                  trackColor={{ false: '#E5E7EB', true: '#3B82F6' }}
                  thumbColor="#FFFFFF"
                />
              </View>
            ))}
          </Card>
        </View>

        <Button
          title="Cerrar Sesión"
          onPress={handleLogout}
          variant="outline"
          icon={<Ionicons name="log-out-outline" size={20} color="#EF4444" />}
          style={styles.logoutButton}
          textStyle={styles.logoutButtonText}
        />

        <Text style={styles.versionText}>Versión 1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 16,
  },
  profileCard: {
    marginBottom: 16,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  pharmacyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  pharmacyName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '500',
  },
  infoSection: {
    gap: 12,
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1,
  },
  editButton: {
    marginTop: 8,
  },
  editCard: {
    marginBottom: 16,
  },
  editTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  editActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelButton: {
    flex: 1,
  },
  saveButton: {
    flex: 1,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  menuCard: {
    padding: 0,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuItemLabel: {
    fontSize: 15,
    color: '#1F2937',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  logoutButton: {
    marginTop: 8,
    borderColor: '#EF4444',
  },
  logoutButtonText: {
    color: '#EF4444',
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 16,
    marginBottom: 32,
  },
});
