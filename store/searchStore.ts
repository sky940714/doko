import { create } from 'zustand';
import { Product } from '../types';
import { searchProducts } from '../data/mockProducts';

interface SearchState {
  query: string;
  results: Product[];
  isSearching: boolean;
  setQuery: (query: string) => void;
  search: (query: string) => void;
  clear: () => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  results: [],
  isSearching: false,
  setQuery: (query: string) => set({ query }),
  search: (query: string) => {
    set({ isSearching: true, query });
    setTimeout(() => {
      const results = searchProducts(query);
      set({ results, isSearching: false });
    }, 300);
  },
  clear: () => set({ query: '', results: [], isSearching: false }),
}));
