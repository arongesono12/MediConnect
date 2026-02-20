import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '@clerk/clerk-expo';
import { Button } from '@/components/ui';
import { useAppStore } from '@/store/appStore';
import { UserRole } from '@/types';

const { width } = Dimensions.get('window');

export default function RoleSelectionScreen() {
  const { user: clerkUser } = useUser();
  const { setUser } = useAppStore();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(false);
  
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(50)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
  };

  const handleContinue = async () => {
    if (!selectedRole || !clerkUser) return;

    setLoading(true);
    try {
      // Update Clerk user metadata with role
      await clerkUser.update({
        unsafeMetadata: { 
          ...clerkUser.unsafeMetadata, 
          role: selectedRole 
        },
      });

      // Update local store
      const syncedUser = {
        id: clerkUser.id,
        email: clerkUser.primaryEmailAddress?.emailAddress || '',
        name: clerkUser.fullName || clerkUser.firstName || 'Usuario',
        role: selectedRole,
        created_at: clerkUser.createdAt?.toISOString() || new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      setUser(syncedUser);

      // Navigate based on role
      if (selectedRole === 'pharmacist') {
        router.replace('/(pharmacist)');
      } else {
        router.replace('/(client)');
      }
    } catch (error) {
      console.error('Error setting role:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient 
      colors={['#10B981', '#059669', '#047857']} 
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Animated.View 
        style={[
          styles.content,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <View style={styles.header}>
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>¡Bienvenido!</Text>
            <Text style={styles.userName}>
              {clerkUser?.firstName || 'Usuario'}
            </Text>
          </View>
          <Text style={styles.title}>¿Cómo usarás MediConnect?</Text>
          <Text style={styles.subtitle}>
            Selecciona tu rol para personalizar tu experiencia
          </Text>
        </View>

        <View style={styles.cardsContainer}>
          <TouchableOpacity
            style={[
              styles.roleCard,
              selectedRole === 'client' && styles.roleCardSelected,
            ]}
            onPress={() => handleRoleSelect('client')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={selectedRole === 'client' ? ['#10B981', '#059669'] : ['#F0FDF4', '#FFFFFF']}
              style={[
                styles.cardGradient,
                selectedRole === 'client' && styles.cardGradientSelected,
              ]}
            >
              <View style={styles.cardHeader}>
                <View style={[
                  styles.iconContainer,
                  selectedRole === 'client' && styles.iconContainerSelected,
                ]}>
                  <Ionicons 
                    name="heart" 
                    size={28} 
                    color={selectedRole === 'client' ? '#FFFFFF' : '#10B981'} 
                  />
                </View>
                {selectedRole === 'client' && (
                  <View style={styles.checkmarkContainer}>
                    <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
                  </View>
                )}
              </View>

              <Text style={[
                styles.roleTitle,
                selectedRole === 'client' && styles.roleTitleSelected,
              ]}>
                Soy Paciente
              </Text>
              <Text style={[
                styles.roleDescription,
                selectedRole === 'client' && styles.roleDescriptionSelected,
              ]}>
                Busco medicamentos, farmacias cercanas y gestiono mis pedidos
              </Text>

              <View style={styles.featuresList}>
                {[
                  { icon: 'search', text: 'Buscar medicamentos' },
                  { icon: 'location', text: 'Farmacias cercanas' },
                  { icon: 'cart', text: 'Pedidos rápidos' },
                  { icon: 'heart', text: 'Favoritos' },
                ].map((feature, index) => (
                  <View key={index} style={styles.featureItem}>
                    <Ionicons 
                      name={feature.icon as any} 
                      size={16} 
                      color={selectedRole === 'client' ? '#D1FAE5' : '#10B981'} 
                    />
                    <Text style={[
                      styles.featureText,
                      selectedRole === 'client' && styles.featureTextSelected,
                    ]}>
                      {feature.text}
                    </Text>
                  </View>
                ))}
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.roleCard,
              selectedRole === 'pharmacist' && styles.roleCardSelected,
            ]}
            onPress={() => handleRoleSelect('pharmacist')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={selectedRole === 'pharmacist' ? ['#3B82F6', '#2563EB'] : ['#EFF6FF', '#FFFFFF']}
              style={[
                styles.cardGradient,
                selectedRole === 'pharmacist' && styles.cardGradientSelected,
              ]}
            >
              <View style={styles.cardHeader}>
                <View style={[
                  styles.iconContainer,
                  styles.pharmacyIconContainer,
                  selectedRole === 'pharmacist' && styles.pharmacyIconContainerSelected,
                ]}>
                  <Ionicons 
                    name="medical" 
                    size={28} 
                    color={selectedRole === 'pharmacist' ? '#FFFFFF' : '#3B82F6'} 
                  />
                </View>
                {selectedRole === 'pharmacist' && (
                  <View style={styles.checkmarkContainer}>
                    <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
                  </View>
                )}
              </View>

              <Text style={[
                styles.roleTitle,
                selectedRole === 'pharmacist' && styles.roleTitleSelected,
              ]}>
                Soy Farmacéutico
              </Text>
              <Text style={[
                styles.roleDescription,
                selectedRole === 'pharmacist' && styles.roleDescriptionSelected,
              ]}>
                Administro mi farmacia, inventario y atiendo pedidos de clientes
              </Text>

              <View style={styles.featuresList}>
                {[
                  { icon: 'cube', text: 'Gestión de inventario' },
                  { icon: 'stats-chart', text: 'Estadísticas y reportes' },
                  { icon: 'list', text: 'Gestión de pedidos' },
                  { icon: 'business', text: 'Perfil de farmacia' },
                ].map((feature, index) => (
                  <View key={index} style={styles.featureItem}>
                    <Ionicons 
                      name={feature.icon as any} 
                      size={16} 
                      color={selectedRole === 'pharmacist' ? '#DBEAFE' : '#3B82F6'} 
                    />
                    <Text style={[
                      styles.featureText,
                      selectedRole === 'pharmacist' && styles.featureTextSelected,
                    ]}>
                      {feature.text}
                    </Text>
                  </View>
                ))}
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomContainer}>
          <Button
            title="Continuar"
            onPress={handleContinue}
            loading={loading}
            disabled={!selectedRole}
            style={styles.continueButton}
            textStyle={styles.continueButtonText}
            size="large"
          />

          <TouchableOpacity 
            onPress={() => router.replace('/(client)')}
            style={styles.skipButton}
          >
            <Text style={styles.skipButtonText}>Decidir más tarde</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 30,
  },
  header: {
    marginBottom: 28,
  },
  welcomeContainer: {
    marginBottom: 16,
  },
  welcomeText: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  userName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
  },
  cardsContainer: {
    gap: 16,
    flex: 1,
  },
  roleCard: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  roleCardSelected: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    transform: [{ scale: 1.02 }],
  },
  cardGradient: {
    padding: 20,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  cardGradientSelected: {
    borderColor: 'transparent',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainerSelected: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  pharmacyIconContainer: {
    backgroundColor: '#DBEAFE',
  },
  pharmacyIconContainerSelected: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  checkmarkContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 6,
  },
  roleTitleSelected: {
    color: '#FFFFFF',
  },
  roleDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 14,
    lineHeight: 20,
  },
  roleDescriptionSelected: {
    color: 'rgba(255, 255, 255, 0.9)',
  },
  featuresList: {
    gap: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  featureText: {
    fontSize: 13,
    color: '#4B5563',
    fontWeight: '500',
  },
  featureTextSelected: {
    color: 'rgba(255, 255, 255, 0.95)',
  },
  bottomContainer: {
    marginTop: 24,
    gap: 12,
  },
  continueButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
  },
  continueButtonText: {
    color: '#059669',
    fontWeight: '700',
  },
  skipButton: {
    alignSelf: 'center',
    paddingVertical: 12,
  },
  skipButtonText: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.85)',
    fontWeight: '600',
  },
});
