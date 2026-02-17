import  { ProductFull } from '@/types/product'

export interface ProductSnapshot {
  name: string;
  slug: string;
  image?: string;
  price: number;
  description?: string;
  attributes?: any;
  category?: string;
  color?: string;
  size?: string;
  article?: string;
}

export interface cartProduct extends ProductFull {
  cartQuantity: number;
  cartItemPrice: number;
  cartItemId: number;
}

export interface CartItem {
  id: number;
  quantity: string;
  price: number;
  product: cartProduct;
  cartQuantity: string;
}

export interface Cart {
  id: number
  productDocumentId: string;
  status_cart: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
  lastActivity: string;
  sessionId: string;
  expiresAt: string;
  total: number;
  ipAddress: string;
  userAgent: string;
  cartHash: string;
  guestId: string;
  version: string;
  items: CartItem[]
}

export interface CartSessionData {
  sessionId: string;
  cartId?: string;
  userId?: string;
  createdAt: string;
  expiresAt: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface CartSessionCookie {
  hash: string;
  data: string;
}

export interface AddToCartPayload {
  productId: string;
  quantity?: number;
  variantId?: string;
}