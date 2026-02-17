// hooks/useSelectedDeliveryPoint.ts
'use client';

import { useState, useEffect } from 'react';
import { PickupPoint } from '@/types/strapi';

interface SavedDeliveryPoint {
  point: PickupPoint;
  timestamp: number;
  deliveryMethod: 'pickup' | 'delivery';
  deliveryAddress?: {
    address: string;
    apartment?: string;
    floor?: string;
    entrance?: string;
  };
}

export function useSelectedDeliveryPoint() {
  const [savedPoint, setSavedPoint] = useState<SavedDeliveryPoint | null>(null);

  // Загружаем из localStorage при инициализации
  useEffect(() => {
    try {
      const item = window.localStorage.getItem('selected_delivery_point');
      if (item) {
        const parsed = JSON.parse(item);
        
        // Проверяем, не устарели ли данные (старше 7 дней)
        const isExpired = Date.now() - parsed.timestamp > 7 * 24 * 60 * 60 * 1000;
        
        if (!isExpired) {
          setSavedPoint(parsed);
        } else {
          // Очищаем устаревшие данные
          window.localStorage.removeItem('selected_delivery_point');
        }
      }
    } catch (error) {
      console.error('Ошибка чтения сохраненного пункта доставки:', error);
    }
  }, []);

  const savePoint = (
    point: PickupPoint, 
    deliveryMethod: 'pickup' | 'delivery',
    deliveryAddress?: {
      address: string;
      apartment?: string;
      floor?: string;
      entrance?: string;
    }
  ) => {
    const data: SavedDeliveryPoint = {
      point,
      timestamp: Date.now(),
      deliveryMethod,
      deliveryAddress
    };
    
    try {
      window.localStorage.setItem('selected_delivery_point', JSON.stringify(data));
      setSavedPoint(data);
    } catch (error) {
      console.error('Ошибка сохранения пункта доставки:', error);
    }
  };

  const clearSavedPoint = () => {
    try {
      window.localStorage.removeItem('selected_delivery_point');
      setSavedPoint(null);
    } catch (error) {
      console.error('Ошибка очистки сохраненного пункта:', error);
    }
  };

  return {
    savedPoint,
    savePoint,
    clearSavedPoint
  };
}