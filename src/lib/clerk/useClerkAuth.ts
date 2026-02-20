import { useUser, useAuth } from '@clerk/clerk-expo';
import { useAppStore } from '@/store/appStore';
import { useEffect } from 'react';
import { UserRole } from '@/types';

export function useClerkAuth() {
  const { isSignedIn, user: clerkUser } = useUser();
  const { signOut } = useAuth();
  const { setUser, logout, user: appUser } = useAppStore();

  useEffect(() => {
    if (isSignedIn && clerkUser) {
      // Sync Clerk user with app store
      const role = (clerkUser.publicMetadata.role as UserRole) || 'client';
      const syncedUser = {
        id: clerkUser.id,
        email: clerkUser.primaryEmailAddress?.emailAddress || '',
        name: clerkUser.fullName || clerkUser.firstName || 'Usuario',
        role,
        created_at: clerkUser.createdAt?.toISOString() || new Date().toISOString(),
        updated_at: clerkUser.updatedAt?.toISOString() || new Date().toISOString(),
      };
      setUser(syncedUser);
    }
  }, [isSignedIn, clerkUser, setUser]);

  const handleSignOut = async () => {
    await signOut();
    logout();
  };

  const updateUserRole = async (role: UserRole) => {
    // This would typically call your backend to update the user's role
    // For now, we'll just update the metadata locally
    if (clerkUser) {
      await clerkUser.update({
        unsafeMetadata: { ...clerkUser.unsafeMetadata, role },
      });
      
      const updatedUser = {
        id: clerkUser.id,
        email: clerkUser.primaryEmailAddress?.emailAddress || '',
        name: clerkUser.fullName || clerkUser.firstName || 'Usuario',
        role,
        created_at: clerkUser.createdAt?.toISOString() || new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      setUser(updatedUser);
    }
  };

  return {
    isSignedIn,
    user: appUser,
    clerkUser,
    signOut: handleSignOut,
    updateUserRole,
  };
}
