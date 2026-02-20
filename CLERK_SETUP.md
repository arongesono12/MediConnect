# Configuración de Clerk en MediConnect

## Resumen

Se ha implementado Clerk como sistema de autenticación para MediConnect, proporcionando:

- ✅ Autenticación segura con email/contraseña
- ✅ Verificación de correo electrónico
- ✅ Sincronización de estado entre Clerk y Zustand
- ✅ Selección de rol (Paciente/Farmacéutico)
- ✅ Protección de rutas basada en autenticación
- ✅ UI profesional y moderna con animaciones

## Archivos Creados/Modificados

### Nuevos Archivos

1. **`src/lib/clerk/cache.ts`** - Configuración de almacenamiento de tokens
2. **`src/lib/clerk/clerkProvider.tsx`** - Provider de Clerk
3. **`src/lib/clerk/useClerkAuth.ts`** - Hook personalizado para Clerk
4. **`src/lib/clerk/index.ts`** - Exportaciones del módulo
5. **`app/(auth)/verify-email.tsx`** - Pantalla de verificación de email

### Archivos Actualizados

1. **`app/_layout.tsx`** - Integración de ClerkProvider y protección de rutas
2. **`app/(auth)/login.tsx`** - Login con Clerk + mejoras UI
3. **`app/(auth)/register.tsx`** - Registro con Clerk + mejoras UI
4. **`app/(auth)/role-selection.tsx`** - Selección de rol mejorada
5. **`app/(auth)/_layout.tsx`** - Layout de autenticación
6. **`app/(client)/_layout.tsx`** - Protección de rutas de cliente
7. **`app/(pharmacist)/_layout.tsx`** - Protección de rutas de farmacéutico
8. **`app/(client)/profile.tsx`** - Logout con Clerk
9. **`app/(pharmacist)/profile.tsx`** - Logout con Clerk
10. **`src/components/ui/Input.tsx`** - Mejoras en inputs (errores, helper text)

## Configuración Requerida

### 1. Crear cuenta en Clerk

1. Ve a https://dashboard.clerk.dev
2. Crea una cuenta o inicia sesión
3. Crea una nueva aplicación
4. Selecciona "Expo" como framework

### 2. Obtener Publishable Key

1. En el dashboard de Clerk, ve a "API Keys"
2. Copia el valor de "Publishable key"
3. Pégalo en tu archivo `.env`:

```bash
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxx
```

### 3. Configurar Email Verification (Opcional pero recomendado)

1. En el dashboard de Clerk, ve a "Email, Phone, Username"
2. Habilita "Email verification" si deseas que los usuarios verifiquen su email

### 4. Configurar User Metadata

El rol del usuario (client/pharmacist) se almacena en `unsafeMetadata`. 
Para personalizar esto más adelante, puedes:

1. Ir a "User & Authentication" > "Metadata"
2. Configurar campos personalizados si es necesario

## Dependencias Instaladas

```bash
npm install @clerk/clerk-expo expo-secure-store
```

## Características Implementadas

### Autenticación

- **Login**: Email y contraseña con validación en tiempo real
- **Registro**: Creación de cuenta con validación de contraseña fuerte
- **Verificación de Email**: Soporte para verificación por código
- **Recuperación de Contraseña**: Listo para implementar (usando Clerk)

### UI/UX Mejorada

- **Animaciones**: Fade in, slide up, shake en errores
- **Gradientes**: Fondos con gradientes profesionales
- **Validación**: Mensajes de error claros y en tiempo real
- **Estados de Carga**: Indicadores de carga en botones
- **Feedback Visual**: Sombras, elevación, transiciones suaves

### Selección de Rol

Los usuarios pueden seleccionar entre:
- **Paciente**: Buscar medicamentos, farmacias, favoritos
- **Farmacéutico**: Gestionar inventario, pedidos, estadísticas

El rol se almacena en Clerk y se sincroniza con Zustand.

## Flujo de Autenticación

1. Usuario abre app → Redirigido a login si no está autenticado
2. Login exitoso → Verificación de email (si está habilitada)
3. Primera vez → Selección de rol
4. Rol seleccionado → Redirección a panel correspondiente
5. Logout → Limpieza de sesión Clerk + estado local

## Próximos Pasos Sugeridos

1. **OAuth**: Agregar inicio de sesión con Google/Apple
2. **Biometría**: Habilitar Face ID / Touch ID
3. **Perfiles**: Permitir editar información del usuario
4. **Notificaciones**: Configurar push notifications
5. **Analytics**: Integrar analytics de Clerk

## Troubleshooting

### Error: "Missing Publishable Key"

Asegúrate de que `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` esté configurado en `.env`

### Error: "Cannot find module '@clerk/clerk-expo'"

```bash
npm install @clerk/clerk-expo
```

### Sesión no persiste

Asegúrate de que `expo-secure-store` esté configurado correctamente:

```bash
npx expo install expo-secure-store
```

## Recursos

- [Documentación Clerk Expo](https://clerk.com/docs/quickstarts/expo)
- [Clerk Dashboard](https://dashboard.clerk.dev)
- [Ejemplos de Clerk](https://github.com/clerk/clerk-expo-starter)

## Soporte

Para problemas con Clerk:
- Discord: https://discord.gg/clerk
- Documentación: https://clerk.com/docs
- Soporte: support@clerk.dev
