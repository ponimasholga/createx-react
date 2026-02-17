// components/ui/kit/FavoriteToggleButton/FavoriteToggleButton.tsx
'use client';

import React from 'react';
import { Heart } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { useFavorites } from '@/contexts/FavoritesContext';
import { styles } from './FavoriteToggleButton.styles';

export interface FavoriteToggleButtonProps {
  productDocumentId: string;
  size?: 'sm' | 'md' | 'lg';
  isText?: boolean;
  className?: string;
  showLoading?: boolean;
}

export function FavoriteToggleButton({
  productDocumentId,
  size = 'md',
  isText = true,
  className = '',
  showLoading = true
}: FavoriteToggleButtonProps) {

  const { 
    toggleFavorite, 
    isFavorite, favorites, favoritesCount, isLoading, error, refreshFavorites
  } = useFavorites();
  const [localLoading, setLocalLoading] = React.useState(false);


  const isProductFavorite = isFavorite(productDocumentId);
  const isCurrentlyLoading = isLoading || localLoading;

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (localLoading || isLoading) return;
    
    setLocalLoading(true);
    
    try {
      await toggleFavorite(productDocumentId);
    } catch (err) {
      console.error('Error toggling favorite:', err);
    } finally {
      setLocalLoading(false);
    }
  };
  
  const iconSizes = {
    sm: 18,
    md: 24,
    lg: 30
  };

  const slots = styles();
  const t = useTranslations('common');

  return (
    <div>
      <div className="fixed bottom-4 right-4 bg-white p-4 border rounded shadow-lg z-50">
      <h3 className="font-bold">Отладка избранного:</h3>
      <div>Количество: {favoritesCount}</div>
      <div>Загрузка: {isLoading ? 'Да' : 'Нет'}</div>
      <div>Ошибка: {error || 'Нет'}</div>
      <div>Товаров: {favorites.length}</div>
      <button 
        onClick={refreshFavorites}
        className="mt-2 px-3 py-1 bg-blue-500 text-white rounded"
      >
        Обновить
      </button>
    </div>
    <button 
      className={slots.base()}
      onClick={handleToggle}
      disabled={isCurrentlyLoading}
      aria-label={isProductFavorite ? t('favorites_remove') : t('favorites_add')}
      title={isProductFavorite ? t('favorites_remove') : t('favorites_add')}
    >
      <div className="relative">
        <Heart 
          size={iconSizes[size]} 
          className={
            isProductFavorite 
              ? ` fill-primary text-primary` 
              : ` text-gray-400 hover:primary transition-colors`
          }
        />
        
        {showLoading && isCurrentlyLoading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin" />
          </span>
        )}
      </div>
      
      {isText && (
        <div className={slots.name()}>
          {isProductFavorite ? t('favorites_remove') : t('favorites_add')}
        </div>
      )}
    </button>
    </div>
  );
}