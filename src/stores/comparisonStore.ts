import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { COMPARISON_CONFIG } from '@/types/comparison';

interface ComparisonStore {
  documentIds: string[];
  
  addToComparison: (documentId: string) => void;
  removeFromComparison: (documentId: string) => void;
  clearComparison: () => void;
  setProductDocumentIds: (documentIds: string[]) => void;
  
  isInComparison: (documentId: string) => boolean;
  getCount: () => number;
  hasReachedLimit: () => boolean;
  getProductDocumentIds: () => string[];
}

export const useComparisonStore = create<ComparisonStore>()(
  persist(
    (set, get) => ({
      documentIds: [],
      
      addToComparison: (documentId: string) => {
        const currentIds = get().documentIds;
        
        if (currentIds.length >= COMPARISON_CONFIG.MAX_ITEMS) {
          console.warn(`Достигнут лимит сравнения: ${COMPARISON_CONFIG.MAX_ITEMS} товара`);
          return false;
        }
        
        if (currentIds.includes(documentId)) {
          console.warn('Товар уже в сравнении');
          return false;
        }
        
        set({ documentIds: [...currentIds, documentId] });
        return true;
      },
      
      removeFromComparison: (documentId: string) => {
        set(state => ({
          documentIds: state.documentIds.filter(id => id !== documentId)
        }));
      },
      
      clearComparison: () => {
        set({ documentIds: [] });
      },
      
      setProductDocumentIds: (ids: string[]) => {
        const uniqueIds = Array.from(new Set(ids)).slice(0, COMPARISON_CONFIG.MAX_ITEMS);
        set({ documentIds: uniqueIds });
      },
      
      isInComparison: (documentId: string) => {
        return get().documentIds.includes(documentId);
      },
      
      getCount: () => {
        return get().documentIds.length;
      },
      
      hasReachedLimit: () => {
        return get().documentIds.length >= COMPARISON_CONFIG.MAX_ITEMS;
      },
      
      getProductDocumentIds: () => {
        return [...get().documentIds];
      },
    }),
    {
      name: COMPARISON_CONFIG.STORAGE_KEY,
      version: 1,
      migrate: (persistedState: any, version: number) => {
        if (version === 0) {
          return { documentIds: persistedState?.documentIds || [] };
        }
        return persistedState;
      },
    }
  )
);

export const useComparisonIds = () => 
  useComparisonStore(state => state.documentIds);

export const useComparisonCount = () => 
  useComparisonStore(state => state.getCount());

export const useIsInComparison = (documentId?: string) => 
  useComparisonStore(state => documentId ? state.isInComparison(documentId) : false);

export const useHasReachedLimit = () => 
  useComparisonStore(state => state.hasReachedLimit());

export const useComparisonActions = () => 
  useComparisonStore(state => ({
    addToComparison: state.addToComparison,
    removeFromComparison: state.removeFromComparison,
    clearComparison: state.clearComparison,
    setProductDocumentIds: state.setProductDocumentIds,
  }));