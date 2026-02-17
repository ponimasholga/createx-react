'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button/Button';
import { useCart } from '@/contexts/CartContext'
import { styles } from './QuantitySelector.styles';

export interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  className?: string;
  onChange?: (newQuantity: number) => void;
  size?: 'sm' | 'md';
  productDocumentId?: string;
}

export function QuantitySelector({
  value: initialValue,
  min = 1,
  max = 99,
  onChange,  // ✅ Основной способ передачи
  productDocumentId,  // ✅ Для обратной совместимости
  className = '',
  size = 'md'
}: QuantitySelectorProps) {
  const slots = styles({ size });
  const { updateQuantity, loading } = useCart();
  
  const [localValue, setLocalValue] = useState(initialValue);

  useEffect(() => {
    setLocalValue(initialValue);
  }, [initialValue]);

  const handleDecrease = () => {
    console.log('handleDecrease');
    if (localValue > min) {
      const newValue = localValue - 1;
      setLocalValue(newValue);
      
      onChange?.(newValue);
      if (productDocumentId) {
        updateQuantity(productDocumentId, newValue);
      }
    }
  };

  const handleIncrease = () => {
    console.log('handleIncrease');
    if (localValue < max) {
      const newValue = localValue + 1;
      setLocalValue(newValue);
      
      onChange?.(newValue);
      if (productDocumentId) {
        updateQuantity(productDocumentId, newValue);
      }
    }
  };

  return (
    <div className={slots.base()}>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleDecrease}
        disabled={localValue <= min || loading}
        className={slots.btn()}
        aria-label="Уменьшить количество"
      >
        <span className="text-lg">−</span>
      </Button>
      
      <input
        type="text"
        value={localValue}
        className={slots.input()}
        readOnly 
        aria-label="Количество товара"
      />
      
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleIncrease}
        disabled={localValue >= max || loading}
        className={slots.btn()}
        aria-label="Увеличить количество"
      >
        <span className="text-lg">+</span>
      </Button>
    </div>
  );
}
