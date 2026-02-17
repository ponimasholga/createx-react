// /app/api/cart/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { cartSessionManager } from '@/lib/session/cart-session';
import { cartService } from '@/lib/strapi/services/cart';
import { CartItem } from '@/types/cart'; 

export async function GET(request: NextRequest) {
  try {
    const { session } = await cartSessionManager.getOrCreateSession(request);
    
    if (!session.sessionId) {
      return NextResponse.json({
        success: true,
        cart: null,
        message: 'No active cart session'
      });
    }
    
    const cart = await cartService.findCartBySession(session.sessionId);
    
    if (!cart) {
      return NextResponse.json({
        success: true,
        cart: null,
        message: 'Cart not found'
      });
    }
    
    let itemsArray = [];
    let itemCount = 0;
    

    if (typeof cart.items === 'string') {
      try {
        itemsArray = JSON.parse(cart.items);
      } catch (parseError) {
        console.error('❌ Failed to parse items JSON:', parseError);
        itemsArray = [];
      }
    }
    // Если items уже массив
    else if (Array.isArray(cart.items)) {
      itemsArray = cart.items;
    }
    // Если items undefined или null
    else {
      itemsArray = [];
    }
    
    // Вычисляем количество товаров
    itemCount = itemsArray.reduce((sum: number, item:CartItem) => sum + (item.quantity || 0), 0);
    
    return NextResponse.json({
      success: true,
      cart: {
        documentId: cart.documentId,
        items: itemsArray, // Используем распаршенный массив
        total: cart.total || 0,
        itemCount,
        version: cart.version || 1,
      }
    });
    
  } catch (error) {
    console.error('GET /api/cart error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to get cart'
      },
      { status: 500 }
    );
  }
}