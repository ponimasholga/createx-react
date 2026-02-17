'use client'
import { createContext, useContext, useReducer, useEffect, ReactNode, useState, useCallback } from 'react'
import { cartService } from '@/lib/strapi/services/cart';
import { Cart } from '@/types/cart'

interface CartState {
  cart: Cart | null
  loading: boolean
  sessionId: string | null
}

interface CartContextProps {
  children: ReactNode
  locale?: string
}

const CartContext = createContext<any>(null)

export function CartProvider({ children, locale = 'ru' }: CartContextProps) {
  const [state, dispatch] = useReducer((state: CartState, action: any) => {
    switch (action.type) {
      case 'LOAD_SUCCESS':
        return { 
          ...state, 
          cart: action.payload, 
          sessionId: action.payload?.sessionId || state.sessionId,
          loading: false 
        }
      case 'LOADING':
        return { ...state, loading: true }
      case 'LOAD_ERROR':
        return { ...state, loading: false }
      default:
        return state
    }
  }, { cart: null, loading: true, sessionId: null })

  const [cartCount, setCartCount] = useState(0)

  const updateCartCount = (cart: Cart) => {
    const count = cart?.items?.reduce((sum: number, item: any) => 
      sum + (item.product?.cartQuantity || 0), 0
    ) || 0
    setCartCount(count)
  }

  useEffect(() => {
    const init = async () => {
      const sessionId = localStorage.getItem('cartSessionId') || crypto.randomUUID()
      localStorage.setItem('cartSessionId', sessionId)
      
      dispatch({ type: 'LOADING' })
      try {
        const cart = await cartService.getOrCreateCart(sessionId, locale)
        updateCartCount(cart)
        dispatch({ type: 'LOAD_SUCCESS', payload: cart })
      } catch (error) {
        dispatch({ type: 'LOAD_ERROR' })
      }
    }
    init()
  }, [locale])

  const isInCart = useCallback(async (productDocumentId: string) => {
    
    if (!productDocumentId || !state.cart?.documentId || state.loading) {
      console.log('⏳ Ждем корзину или нет productDocumentId')
      return { inCart: false, quantity: 0 }
    }
    
    try {
      return await cartService.isInCart(state.cart.documentId, productDocumentId, locale)
    } catch (error) {
      console.error('❌ isInCart error:', error)
      return { inCart: false, quantity: 0 }
    }
  }, [state.cart?.documentId, state.loading, locale])

  const addItem = async (productDocumentId: string, quantity: number = 1, price: number) => {
    if (!state.cart?.id || !productDocumentId) return
    
    console.log('addItem Context', state.cart.id)
    
    try {
      const updatedCart = await cartService.addItem(
        state.cart.id,
        state.cart.documentId, 
        productDocumentId, 
        quantity, 
        price,
        locale
      )
      
      updateCartCount(updatedCart)
      dispatch({ type: 'LOAD_SUCCESS', payload: updatedCart })
    } catch (error) {
      console.error('❌ addItem error:', error)
    }
  }

  const updateQuantity = async (productDocumentId: string, newQuantity: number) => {
    console.log('updateQuantity itemId:', productDocumentId, 'newQuantity:', newQuantity);

    if (!state.cart?.documentId) return;

    try {
      await cartService.updateQuantity(state.cart.documentId, productDocumentId, newQuantity);
      
      const sessionId = localStorage.getItem('cartSessionId');
      
      if (!sessionId) {
        console.error('❌ No sessionId in localStorage');
        return;
      }

      const refreshedCart = await cartService.findCart(sessionId, locale);
      
      console.log('✅ refreshedCart:', refreshedCart);
      
      dispatch({ type: 'LOAD_SUCCESS', payload: refreshedCart });
      updateCartCount(refreshedCart);

    } catch (error) {
      console.error('❌ updateQuantity error:', error);
    }
  };

  const clearCart = async (productsDocumentId: string[]) => {

    console.log('🧹 clearCart вызван', productsDocumentId);
    if (!state.cart?.documentId) {
      console.log('❌ Нет корзины для очистки');
      return;
    }

    try {
      await cartService.clearCart(state.cart.documentId, productsDocumentId )
      const sessionId = localStorage.getItem('cartSessionId');
      if (!sessionId) return;

      const refreshedCart = await cartService.findCart(sessionId, locale);
      dispatch({ type: 'LOAD_SUCCESS', payload: refreshedCart });

    } catch(error) {
      console.error('❌ clearCart error:', error);
    }
  }

  const value = {
    state,
    cart: state.cart,
    loading: state.loading,
    cartCount,
    addItem,
    isInCart,
    updateQuantity,
    clearCart
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
