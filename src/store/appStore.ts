import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Pharmacy, LocationCoords, Category, Medicine, InventoryItem, SearchFilters } from '@/types';

const isWeb = typeof window !== 'undefined' && typeof localStorage !== 'undefined';

const webStorage = {
  getItem: async (name: string): Promise<string | null> => {
    return localStorage.getItem(name);
  },
  setItem: async (name: string, value: string): Promise<void> => {
    localStorage.setItem(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    localStorage.removeItem(name);
  },
};

interface AppState {
  user: User | null;
  pharmacy: Pharmacy | null;
  isAuthenticated: boolean;
  userLocation: LocationCoords | null;
  categories: Category[];
  favorites: string[];
  searchHistory: string[];
  selectedFilters: SearchFilters;
  isLoading: boolean;
  error: string | null;
  setUser: (user: User | null) => void;
  setPharmacy: (pharmacy: Pharmacy | null) => void;
  setUserLocation: (location: LocationCoords | null) => void;
  setCategories: (categories: Category[]) => void;
  addFavorite: (medicineId: string) => void;
  removeFavorite: (medicineId: string) => void;
  addToSearchHistory: (query: string) => void;
  clearSearchHistory: () => void;
  setFilters: (filters: SearchFilters) => void;
  clearFilters: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      pharmacy: null,
      isAuthenticated: false,
      userLocation: null,
      categories: [
        { id: '1', name: 'Analgésicos', icon: '💊', color: '#FF6B6B' },
        { id: '2', name: 'Antibióticos', icon: '🦠', color: '#4ECDC4' },
        { id: '3', name: 'Vitaminas', icon: '💊', color: '#45B7D1' },
        { id: '4', name: 'Antialérgicos', icon: '🤧', color: '#96CEB4' },
        { id: '5', name: 'Antiinflamatorios', icon: '🔥', color: '#FFEAA7' },
        { id: '6', name: 'Medicamentos Infantil', icon: '👶', color: '#DDA0DD' },
        { id: '7', name: 'Cuidado Personal', icon: '🧴', color: '#98D8C8' },
        { id: '8', name: 'Primeros Auxilios', icon: '🩹', color: '#F7DC6F' },
      ],
      favorites: [],
      searchHistory: [],
      selectedFilters: {},
      isLoading: false,
      error: null,

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      
      setPharmacy: (pharmacy) => set({ pharmacy }),
      
      setUserLocation: (location) => set({ userLocation: location }),
      
      setCategories: (categories) => set({ categories }),
      
      addFavorite: (medicineId) => {
        const { favorites } = get();
        if (!favorites.includes(medicineId)) {
          set({ favorites: [...favorites, medicineId] });
        }
      },
      
      removeFavorite: (medicineId) => {
        const { favorites } = get();
        set({ favorites: favorites.filter((id) => id !== medicineId) });
      },
      
      addToSearchHistory: (query) => {
        const { searchHistory } = get();
        const filtered = searchHistory.filter((q) => q !== query);
        set({ searchHistory: [query, ...filtered].slice(0, 10) });
      },
      
      clearSearchHistory: () => set({ searchHistory: [] }),
      
      setFilters: (filters) => set({ selectedFilters: { ...get().selectedFilters, ...filters } }),
      
      clearFilters: () => set({ selectedFilters: {} }),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      setError: (error) => set({ error }),
      
      logout: () => set({
        user: null,
        pharmacy: null,
        isAuthenticated: false,
        favorites: [],
        searchHistory: [],
      }),
    }),
    {
      name: 'mediconnect-storage',
      storage: createJSONStorage(() => (isWeb ? webStorage : AsyncStorage)),
      partialize: (state) => ({
        user: state.user,
        pharmacy: state.pharmacy,
        isAuthenticated: state.isAuthenticated,
        favorites: state.favorites,
        searchHistory: state.searchHistory,
        categories: state.categories,
      }),
    }
  )
);
