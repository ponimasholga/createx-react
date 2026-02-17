// hooks/useCart.ts
'use client'; // ← КРИТИЧНО для Next.js

import { useState, useEffect, useCallback, useRef } from 'react';
import { cartService } from '@/lib/strapi/services/cart';
import type { Cart, CartItem, AddToCartPayload } from '@/types/cart';

interface UseCartReturn {
  cart: Cart | null;
  isLoading: boolean;
  isSyncing: boolean;
  itemCount: number;
  total: number;
  addItem: (payload: AddToCartPayload) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
}

export function useCart(): UseCartReturn {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const syncTimeoutRef = useRef<NodeJS.Timeout>();
  const lastCartRef = useRef<Cart | null>(null);

  useEffect(() => {
    if (sessionId) return;
    
    const newSessionId = localStorage.getItem('cart_session') || 
      `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    localStorage.setItem('cart_session', newSessionId);
    setSessionId(newSessionId);
  }, [sessionId]);

  useEffect(() => {
    if (!sessionId) return;

    const loadCart = async () => {
      console.log('loadCart' !!!!!!)
      try {
        setIsLoading(true);
        const loadedCart = await cartService.getOrCreateCart(sessionId)
        console.log('loadedCart !!!!!!!')
        setCart(loadedCart);
        lastCartRef.current = loadedCart;
      } catch (error) {
        console.error('Failed to load cart:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCart();
  }, [sessionId]);

  const syncToServer = useCallback(async (currentCart: Cart) => {
    if (isSyncing || !currentCart?.documentId) return;

    setIsSyncing(true);
    try {
      await cartService.updateCart(currentCart.documentId, {
        items: currentCart.items,
        total: currentCart.total,
        version: currentCart.version,
      });
      lastCartRef.current = currentCart;
    } catch (error) {
      console.error('Sync failed:', error);
      if (lastCartRef.current) {
        setCart(lastCartRef.current);
      }
    } finally {
      setIsSyncing(false);
    }
  }, [isSyncing]);

  useEffect(() => {
    if (!cart?.documentId) return;

    if (syncTimeoutRef.current) {
      clearTimeout(syncTimeoutRef.current);
    }

    syncTimeoutRef.current = setTimeout(() => {
      syncToServer(cart);
    }, 300);

    return () => {
      if (syncTimeoutRef.current) {
        clearTimeout(syncTimeoutRef.current);
      }
    };
  }, [cart, syncToServer]);

  // 5. CRUD методы (оптимистичные обновления)
  const addItem = useCallback(async (payload: AddToCartPayload) => {
    if (!cart) return;

    try {
      const product = await cartService.getProduct(payload.productId);
      
      const newItem: CartItem = {
        id: `${payload.productId}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        productId: payload.productId,
        quantity: payload.quantity || 1,
        priceAtAdd: product.price,
        addedAt: new Date().toISOString(),
        variantId: payload.variantId,
        productSnapshot: {
          name: product.name || '',
          slug: product.slug || '',
          price: product.price,
          image: product.image?.url || '',
        },
      };

      setCart(prevCart => {
        if (!prevCart) return prevCart;

        const existingIndex = prevCart.items.findIndex(
          item => item.productId === payload.productId && 
                 item.variantId === payload.variantId
        );
        
        let newItems: CartItem[];
        if (existingIndex > -1) {
          newItems = prevCart.items.map((item, i) =>
            i === existingIndex 
              ? { ...item, quantity: item.quantity + (payload.quantity || 1) }
              : item
          );
        } else {
          newItems = [...prevCart.items, newItem];
        }
        
        const newTotal = newItems.reduce((sum, item) => 
          sum + item.priceAtAdd * item.quantity, 0
        );

        return {
          ...prevCart,
          items: newItems,
          total: newTotal,
        };
      });
    } catch (error) {
      console.error('Failed to add item:', error);
    }
  }, [cart]);

  const removeItem = useCallback((itemId: string) => {
    setCart(prevCart => {
      if (!prevCart) return prevCart;
      
      const newItems = prevCart.items.filter(item => item.id !== itemId);
      const newTotal = newItems.reduce((sum, item) => 
        sum + item.priceAtAdd * item.quantity, 0
      );
      
      return {
        ...prevCart,
        items: newItems,
        total: newTotal,
      };
    });
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    setCart(prevCart => {
      if (!prevCart) return prevCart;
      
      const newItems = prevCart.items
        .map(item => 
          item.id === itemId 
            ? { ...item, quantity: Math.max(1, quantity) }
            : item
        )
        .filter(item => item.quantity > 0);
      
      const newTotal = newItems.reduce((sum, item) => 
        sum + item.priceAtAdd * item.quantity, 0
      );
      
      return {
        ...prevCart,
        items: newItems,
        total: newTotal,
      };
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart(prevCart => 
      prevCart ? { ...prevCart, items: [], total: 0 } : null
    );
  }, []);

  // 6. Вычисляемые значения
  const itemCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;
  const total = cart?.total || 0;

  return {
    cart,
    isLoading: isLoading || !cart,
    isSyncing,
    itemCount,
    total,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };
}
