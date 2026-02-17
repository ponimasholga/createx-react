'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/Button/Button';
import { QuantitySelector } from '../QuantitySelector/QuantitySelector';
import { useTranslations } from 'next-intl';
import { useCart } from '@/contexts/CartContext'
import { styles } from './AddToCartButton.styles';

export interface AddToCartButtonProps {
  productDocumentId: string;
  price: number;
  className?: string;
}

export function AddToCartButton({
  productDocumentId,
  price,
  className = '',
}: AddToCartButtonProps) {
  const [loading, setLoading] = useState(false);
  const { state, addItem, isInCart } = useCart()
  const [itemStatus, setItemStatus] = useState({ inCart: false, quantity: 0 })

  const t = useTranslations('common');
  const slots = styles();

  // ✅ ФИКС: Защита + useCallback
  const checkInCart = useCallback(async () => {
    if (!productDocumentId) {
      console.log('❌ Нет productDocumentId')
      return
    }
    
    const status = await isInCart(productDocumentId)
    setItemStatus(status)
  }, [productDocumentId, isInCart])

  const handleAddToCart = async () => {
    if (!productDocumentId) return
    console.log('AddToCartButtonProps productDocumentId', productDocumentId)
    setLoading(true)
    await addItem(productDocumentId, 1, price)
    setLoading(false)
  };

  useEffect(() => {
    if (productDocumentId && state.cart?.documentId && !state.loading) {
      checkInCart()
    }
  }, [productDocumentId, state.cart?.documentId, state.loading, checkInCart])

  const buttonText = t('buy');

  return (
    <div className={slots.base()}>
      {!itemStatus.inCart ? (
        <Button 
          buttonClassName={className}
          onClick={handleAddToCart}
          disabled={loading}
        >
          {buttonText}
        </Button>
      ) : (
        <div className={slots.quantityWrap()}>
          <QuantitySelector 
            min={1} 
            max={99} 
            value={itemStatus.quantity}
            productDocumentId={productDocumentId}
          />
          <Link className={slots.linkInCart()} href="/cart">
            <ArrowRight className={slots.icon()}/>
          </Link>
        </div>  
      )}
    </div>
  );
}
