'use client'
import { createContext, useContext, useReducer, useEffect, useMemo, ReactNode } from 'react'
import { favoritesService } from '@/lib/strapi/services/favorites'
import { 
  FavoritesContextType, 
  FavoritesProviderProps, 
  ProductMinimal 
} from '@/types/favorites'

type FavoritesAction =
  | { type: 'LOADING' }
  | { type: 'LOAD_SUCCESS'; payload: ProductMinimal[] }
  | { type: 'LOAD_ERROR'; payload: string }
  | { type: 'RESET' }

interface FavoritesState {
  favorites: ProductMinimal[] | null
  loading: boolean
  error: string | null
}

const initialState: FavoritesState = {
  favorites: null,
  loading: true,
  error: null
}

function favoritesReducer(state: FavoritesState, action: FavoritesAction): FavoritesState {
  switch (action.type) {
    case 'LOADING':
      return { ...state, loading: true, error: null }
    case 'LOAD_SUCCESS':
      return { 
        ...state, 
        favorites: action.payload, 
        loading: false, 
        error: null 
      }
    case 'LOAD_ERROR':
      return { ...state, loading: false, error: action.payload }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

const FavoritesContext = createContext<FavoritesContextType | null>(null)

export function FavoritesProvider({ 
  children, 
  jwt, 
  locale,
  userId
}: FavoritesProviderProps) {
  
  const [state, dispatch] = useReducer(favoritesReducer, initialState)

  // Все actions типизированы
  const addFavorite = async (documentId: string) => {
    dispatch({ type: 'LOADING' })
    // TODO: реализация
  }

  const removeFavorite = async (documentId: string) => {
    dispatch({ type: 'LOADING' })
    // TODO: реализация
  }

  const toggleFavorite = (documentId: string) => {
    // TODO: логика toggle
  }

  const clearFavorites = async () => {
    dispatch({ type: 'LOADING' })
    // TODO: реализация
  }

  const refreshFavorites = async () => {
    dispatch({ type: 'LOADING' })
    // TODO: перезагрузка
  }

  const isFavorite = (documentId: string): boolean => {
    return state.favorites?.some(fav => fav.id === parseInt(documentId)) || false
  }

  // MEMOIZED value - критично!
  const value = useMemo<FavoritesContextType>(() => ({
    favorites: state.favorites || [],
    favoritesCount: state.favorites?.length || 0,
    isLoading: state.loading,
    error: state.error,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
    refreshFavorites,
    isFavorite
  }), [state.favorites, state.loading, state.error])


  useEffect(() => {
    if (!jwt || !userId) {
      dispatch({ type: 'RESET' })
      return
    }
    
    const loadFavorites = async () => {
      dispatch({ type: 'LOADING' })
      console.log(userId, jwt, locale)
      try {
        const favorites = await favoritesService.getFavorites(userId, jwt, locale)
        dispatch({ type: 'LOAD_SUCCESS', payload: favorites })
      } catch (error) {
        dispatch({ type: 'LOAD_ERROR', payload: 'Failed to load favorites' })
      }
    }

    loadFavorites()
  }, []) // Пока пустые - исправим дальше

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }
  return context
}
