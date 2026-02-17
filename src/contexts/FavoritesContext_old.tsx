'use client';

import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { favoritesService } from '@/lib/strapi/services/favorites';
import { ProductPreview } from '@/types/product';
import { FavoritesContextType, FavoritesProviderProps } from '@/types/favorites';

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<FavoritesProviderProps> = ({ 
  children, 
  jwt, 
  locale 
}) => {
  const [favorites, setFavorites] = useState<ProductPreview[]>([]);
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadFavorites = useCallback(async () => {
    if (!jwt) {
      setFavorites([]);
      setFavoritesCount(0);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const userFavorites = await strapiService.getFavorites(jwt, locale);
      setFavorites(userFavorites);
      setFavoritesCount(userFavorites.length);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load favorites');
      console.error('Error loading favorites:', err);
    } finally {
      setIsLoading(false);
    }
  }, [jwt, locale]);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const refreshFavorites = useCallback(async () => {
    await loadFavorites();
  }, [loadFavorites]);

  const isFavorite = useCallback((documentId: string) => {
    return favorites.some(item => item.documentId === documentId);
  }, [favorites]);


  const addFavorite = useCallback(async (documentId: string) => {
    if (!jwt) {
      setError('User not authenticated. Please login.');
      console.warn('Attempted to add favorite without JWT');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      console.log('Adding favorite with documentId:', documentId);
      
      const result = await strapiService.toggleFavorite(documentId, jwt, locale);
      
      console.log('Toggle favorite result:', result);
      
      if (result.success) {
        // Успешно - обновляем данные
        await loadFavorites();
      } else {
        console.error('Strapi service error:', result.message);
        throw new Error(result.message || 'Failed to update favorites');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add favorite';
      setError(errorMessage);
      console.error('Error in addFavorite:', {
        error: err,
        documentId,
        jwt: jwt.substring(0, 20) + '...'
      });
      
      // Показываем пользователю понятное сообщение
      if (errorMessage.includes('Product not found')) {
        setError('Товар не найден');
      } else if (errorMessage.includes('User not found') || errorMessage.includes('Unauthorized')) {
        setError('Пожалуйста, войдите в систему заново');
      } else {
        setError('Не удалось добавить в избранное. Попробуйте еще раз.');
      }
      
      // Всегда перезагружаем актуальные данные
      await loadFavorites();
    } finally {
      setIsLoading(false);
    }
  }, [jwt, locale, loadFavorites]);

  // Функция удаления из избранного
  const removeFavorite = useCallback(async (documentId: string) => {
    if (!jwt) {
      setError('User not authenticated');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Оптимистичное обновление UI
      setFavorites(prev => prev.filter(item => item.documentId !== documentId));
      
      const result = await strapiService.toggleFavorite(documentId, jwt, locale);
      
      if (!result.success) {
        throw new Error(result.message || 'Failed to remove favorite');
      }
      
      // После успеха обновляем счетчик
      setFavoritesCount(prev => Math.max(0, prev - 1));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to remove favorite';
      setError(errorMessage);
      console.error('Error removing favorite:', err);
      // При ошибке загружаем актуальные данные с сервера
      await loadFavorites();
    } finally {
      setIsLoading(false);
    }
  }, [jwt, locale, loadFavorites]);

  // Функция переключения избранного
  const toggleFavorite = useCallback(async (documentId: string) => {
    if (!jwt) {
      setError('User not authenticated');
      return;
    }

    if (isFavorite(documentId)) {
      await removeFavorite(documentId);
    } else {
      await addFavorite(documentId);
    }
  }, [jwt, isFavorite, addFavorite, removeFavorite]);

  // Функция очистки всех избранных
  const clearFavorites = useCallback(async () => {
    if (!jwt) {
      setError('User not authenticated');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await strapiService.clearAllFavorites(jwt);
      
      // Оптимистичное обновление UI
      setFavorites([]);
      setFavoritesCount(0);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to clear favorites';
      setError(errorMessage);
      console.error('Error clearing favorites:', err);
    } finally {
      setIsLoading(false);
    }
  }, [jwt]);

  // Значение контекста
  const contextValue: FavoritesContextType = {
    favorites,
    favoritesCount,
    isLoading,
    error,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
    refreshFavorites,
    isFavorite
  };

  return (
    <FavoritesContext.Provider value={contextValue}>
      {children}
    </FavoritesContext.Provider>
  );
};


export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext);
  
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  
  return context;
};