'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

import { Product } from '@/components/catalog/Product/Product';

import { SafeUser } from '@/lib/session';
import { ProductPreview } from '@/types/product';
import { strapiService } from '@/lib/strapi';
import { styles } from './UserFavorites.styles';

interface UserFavoritesProps {
  jwt: string;
  locale: string;
}

export function UserFavorites({ jwt, locale }: UserFavoritesProps) {
  const [favorites, setFavorites] = useState<ProductPreview[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const slots = styles();

  useEffect(() => {
    loadFavorites();
  }, [jwt]);

  const loadFavorites = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const favoritesData = await strapiService.getFavorites(jwt, locale);
      setFavorites(favoritesData || []);
      
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Неизвестная ошибка');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveFavorite = async (productId: number) => {
    try {
      setFavorites(prev => prev.filter(product => product.id !== productId));
      
      console.log(`Товар ${productId} удален из избранного`);
      
    } catch (error) {
      console.error('Error removing favorite:', error);
      // Возвращаем товар при ошибке
      loadFavorites();
    }
  };

  console.log("favorites", favorites)

  const handleClearFavorites = async () => {
    if (favorites.length === 0) return;
    
    if (!confirm(`Вы уверены, что хотите очистить все избранное? (${favorites.length} товаров)`)) {
      return;
    }
    
    try {
      await strapiService.clearAllFavorites(jwt);
      setFavorites([]);
      
      console.log('✅ Все избранное очищено');
      
    } catch (error) {
      console.error('❌ Ошибка очистки избранного:', error);
      setError('Не удалось очистить избранное');
      loadFavorites();
    }
  };

  if (isLoading) {
    return (
      <div className={slots.container()}>
        <div className={slots.loading()}>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-600">Загружаем избранное...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={slots.container()}>
        <div className={slots.header()}>
          <h1 className={slots.title()}>Избранное</h1>
        </div>
        <div className={slots.error()}>
          <p className="text-red-600">{error}</p>
          <button
            onClick={loadFavorites}
            className="mt-4 px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className={slots.container()}>
        
        <div className={slots.empty()}>
          <div className="text-center">
            <svg
              className="mx-auto h-16 w-16 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              Избранное пусто
            </h3>
            <p className="mt-2 text-gray-600">
              Добавляйте товары в избранное, чтобы вернуться к ним позже
            </p>
            <div className="mt-6">
              <Link
                href="/catalog"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark"
              >
                Перейти к товарам
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={slots.container()}>
      <div className={slots.actions()}>
        <span
          onClick={handleClearFavorites}
          className={slots.actionsLink()}
        >
          Очистить все
        </span>
      </div>

      <div className={slots.list()}>
        {favorites.map((product, index) => (
          <Product 
            key={index}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}