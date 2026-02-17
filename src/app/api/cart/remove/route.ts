import { NextRequest, NextResponse } from 'next/server';
import { cartSessionManager } from '@/lib/session/cart-session';
import { cartService } from '@/lib/strapi/services/cart';

export async function POST(request: NextRequest) {
  console.log('deleteFormCartId: Начало Удаления из корзину productId')
  try {
    const body = await request.json();
    const { productId } = body;
    console.log('✅ Данные для удаления:', productId);

    if(!productId) {
      return NextResponse.json(
        { success: false, error: 'Не указан productId' },
        { status: 400 }
      )
    }

    const { session } = await cartSessionManager.getOrCreateSession(request);

    if (!session.sessionId) {
      return NextResponse.json(
        { success: false, error: 'Нет активной сессии' },
        { status: 401 }
      );
    }

    const cart = await cartService.findCartBySession(session.sessionId);
    
    if (!cart?.documentId) {
      return NextResponse.json(
        { success: false, error: 'Корзина не найдена' },
        { status: 404 }
      );
    }

    console.log('🛒 Корзина до удаления:', {
      id: cart.documentId,
      itemsCount: cart.items?.length || 0
    });

    const filteredItems = cart.items.filter(item => {
      if (item.productId !== productId) return true;

      console.log('Удаляю товар', item.productId);
       return false;
    });
    
    console.log('filteredItems ==== ', filteredItems)

    if (filteredItems.length === cart.items?.length) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Товар не найден в корзине'
        },
        { status: 404 }
      );
    }

    console.log('🗑️ Удалено товаров:', (cart.items?.length || 0) - filteredItems.length);

    const updatedCart = await cartService.updateCart(cart.documentId, {
      items: filteredItems,
      total: filteredItems.reduce((sum, item) => sum + (item.priceAtAdd * item.quantity), 0),
      lastActivity: new Date().toISOString(),
      version: (cart.version || 0) + 1,
    });

    console.log('✅ Корзина обновлена:', {
      id: updatedCart.documentId,
      itemsCount: updatedCart.items?.length || 0,
      total: updatedCart.total
    });

    return NextResponse.json({
      success: true,
      message: 'Товар удален из товара',
      cart: {
        id: updatedCart.documentId,
        items: updatedCart.items || [],
        total: updatedCart.total || 0,
        itemCount: updatedCart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0,
        version: updatedCart.version || 1,
      }
    })
  }
   
  catch (error) {
    console.error('❌ POST /api/cart/remove - Ошибка:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Не удалось удалить товар из корзины',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
} 