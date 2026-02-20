import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSignUp } from '@clerk/clerk-expo';
import { Button } from '@/components/ui';

export default function VerifyEmailScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleVerify = async () => {
    if (!isLoaded || code.length !== 6) return;

    setLoading(true);
    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (completeSignUp.status === 'complete') {
        await setActive({ session: completeSignUp.createdSessionId });
        router.push('/(auth)/role-selection');
      } else {
        Alert.alert('Error', 'No se pudo verificar el código');
      }
    } catch (err: any) {
      console.error('Verification error:', err);
      Alert.alert(
        'Error de verificación',
        err.errors?.[0]?.message || 'Código inválido'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!isLoaded) return;

    setResendLoading(true);
    try {
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      Alert.alert('Éxito', 'Se ha enviado un nuevo código a tu correo');
    } catch (err: any) {
      Alert.alert('Error', err.errors?.[0]?.message || 'No se pudo reenviar el código');
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <LinearGradient 
      colors={['#10B981', '#059669', '#047857']} 
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <Animated.View 
          style={[
            styles.content,
            { opacity: fadeAnim }
          ]}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.iconContainer}>
            <LinearGradient
              colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
              style={styles.iconGradient}
            >
              <Ionicons name="mail-unread" size={48} color="#FFFFFF" />
            </LinearGradient>
          </View>

          <Text style={styles.title}>Verifica tu correo</Text>
          <Text style={styles.subtitle}>
            Hemos enviado un código de verificación a tu correo electrónico
          </Text>

          <View style={styles.form}>
            <Text style={styles.codeLabel}>Ingresa el código de 6 dígitos</Text>
            
            <View style={styles.codeContainer}>
              <TextInput
                style={styles.codeInput}
                value={code}
                onChangeText={setCode}
                placeholder="000000"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={6}
                autoFocus
              />
            </View>

            <Button
              title="Verificar"
              onPress={handleVerify}
              loading={loading}
              disabled={code.length !== 6}
              style={styles.verifyButton}
              size="large"
            />

            <TouchableOpacity 
              onPress={handleResendCode}
              disabled={resendLoading}
              style={styles.resendButton}
            >
              <Text style={styles.resendText}>
                {resendLoading ? 'Reenviando...' : '¿No recibiste el código? Reenviar'}
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 24,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginTop: 40,
    marginBottom: 24,
  },
  iconGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.85)',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  form: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  codeLabel: {
    fontSize: 15,
    color: '#374151',
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  codeContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  codeInput: {
    fontSize: 36,
    fontWeight: '700',
    color: '#1F2937',
    letterSpacing: 8,
    textAlign: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    minWidth: 180,
  },
  verifyButton: {
    marginBottom: 16,
  },
  resendButton: {
    alignSelf: 'center',
    paddingVertical: 8,
  },
  resendText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
  },
});
