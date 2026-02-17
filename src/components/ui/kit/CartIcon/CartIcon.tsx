'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCartIcon } from '@heroicons/react/24/outline'

import { useCart } from '@/contexts/CartContext'

import { styles } from './CartIcon.styles';

export interface CartIconProps {
  autoRefresh?: boolean;
}

export function CartIcon({ autoRefresh = true }: CartIconProps) {
  const { cartCount, cart } = useCart();
  const [localCount, setLocalCount] = useState(0);

  const slots = styles();

  useEffect(() => {
    setLocalCount(cartCount);
  }, [cart]);

  return (
    <Link 
      href="/cart"
      className={slots.base()}
    >
      <ShoppingCartIcon className={slots.icon()}/>
    
      {localCount > 0 && (
        <span className={slots.count()}>
          {localCount}
        </span>
      )}
    </Link>
  );
}