import { NextRequest, NextResponse } from 'next/server';
import { cartSessionManager } from '@/lib/session/cart-session';
import { cartService } from '@/lib/strapi/services/cart';
import { validateRequest, AddToCartSchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  console.log('🛍️ POST /api/cart/add - Начало');
  try {
    // 1. Валидация входных данных
    const validation = await validateRequest(request, AddToCartSchema);
    if (!validation.success) {
      return validation.response;
    }
    
    const { productId, quantity, variantId } = validation.data;
    
    // Гарантируем что productId будет string
    const productIdStr = typeof productId === 'number' ? String(productId) : productId;
    
    console.log('✅ Данные валидны:', { 
      productId: productIdStr, 
      quantity, 
      variantId 
    });
    
    // 2. Получаем сессию
    const { session } = await cartSessionManager.getOrCreateSession(request);
    console.log('🔐 Сессия:', session.sessionId.substring(0, 8) + '...');
    
    console.log('3. Получаем или создаем корзину')
    let cart = await cartService.findCartBySession(session.sessionId);
    if (!cart) {
      console.log('📦 Корзины нет, создаем новую...');
      cart = await cartService.createCart({
        sessionId: session.sessionId,
        items: [],
        ipAddress: session.ipAddress,
        userAgent: session.userAgent,
      });
    }
    
    console.log('🛒 Текущая корзина ID:', cart.documentId, 'Товаров:', cart.items?.length || 0);
    
    // Проверяем что documentId есть
    if (!cart.documentId) {
      throw new Error('Cart has no documentId');
    }
    
    console.log('4. Получаем информацию о товаре для productSnapshot')
    console.log('📋 Получаю информацию о товаре:', productIdStr);
    
    let productSnapshot = null;
    try {
      const product = await cartService.getProduct(productIdStr);
      console.log('🔍 Полная информация о товаре:', JSON.stringify(product, null, 2));
      
      // Получаем изображение (первое изображение из массива)
      let imageUrl = null;
      if (product.images && Array.isArray(product.images) && product.images.length > 0) {
        // Формат Strapi v5: product.images[0].url
        imageUrl = product.images[0].url || 
                  product.images[0]?.formats?.thumbnail?.url ||
                  product.images[0]?.formats?.small?.url;
      }
      
      productSnapshot = {
        name: product.title || product.name || `Товар ${productIdStr}`,
        slug: product.slug || `product-${productIdStr}`,
        image: `${strapiUrl}${imageUrl}`,
        price: product.price || 0,
        description: product.description || undefined,
        attributes: product.attributes || undefined,
        category: product.category?.title || undefined,
        size: product.size || undefined,
        article: product.article || undefined,
      };
      console.log('✅ Информация о товаре получена:', productSnapshot.name);
    } catch (error) {
      console.warn('⚠️ Не удалось получить информацию о товаре, использую заглушку');
      productSnapshot = {
        name: `Товар ${productIdStr}`,
        slug: `product-${productIdStr}`,
        price: 0,
      };
    }
    
    console.log(' 5. Получаем актуальную цену');
    console.log('💰 Получаю цену товара:', productIdStr);
    const price = await cartService.getProductPrice(productIdStr);
    console.log('✅ Цена товара:', price);
    
    // 6. Создаем объект товара с расширенной информацией
    const newItem = {
      productId: productIdStr, 
      quantity,
      priceAtAdd: price,
      addedAt: new Date().toISOString(),
      variantId: variantId || undefined,
      productSnapshot,
      // Дополнительные поля для удобства отображения
      name: productSnapshot.name, // Дублируем для быстрого доступа
      image: productSnapshot.image,
      price: productSnapshot.price,
    };
    
    // 7. Проверяем лимиты и дубликаты
    const existingItemIndex = cart.items?.findIndex(
      item => item.productId === newItem.productId && item.variantId === newItem.variantId
    ) ?? -1;
    
    let updatedItems = [...(cart.items || [])];
    
    if (existingItemIndex >= 0) {
      // Обновляем количество существующего товара
      const newQuantity = updatedItems[existingItemIndex].quantity + quantity;
      
      // Проверяем лимит (макс 10 штук)
      if (newQuantity > 10) {
        return NextResponse.json({
          success: false,
          error: 'Превышен лимит',
          message: `Максимальное количество товара: 10 штук. У вас уже ${updatedItems[existingItemIndex].quantity}`
        }, { status: 400 });
      }
      
      updatedItems[existingItemIndex] = {
        ...updatedItems[existingItemIndex],
        quantity: newQuantity,
        addedAt: new Date().toISOString(),
        priceAtAdd: price, // Обновляем цену на актуальную
        // Обновляем snapshot если данные изменились
        productSnapshot: {
          ...updatedItems[existingItemIndex].productSnapshot,
          price: price, // Обновляем цену в snapshot
        }
      };
      console.log('📝 Обновлен существующий товар, новое количество:', newQuantity);
    } else {
      // Проверяем лимит уникальных товаров (макс 50)
      if (updatedItems.length >= 50) {
        return NextResponse.json({
          success: false,
          error: 'Корзина переполнена',
          message: 'Максимальное количество разных товаров в корзине: 50'
        }, { status: 400 });
      }
      
      // Добавляем новый товар
      updatedItems.push(newItem);
      console.log('🆕 Добавлен новый товар');
    }
    
    // 8. Обновляем корзину в Strapi
    console.log('🔄 Обновляю корзину в Strapi...');
    
    // Передаем cart.documentId (string)
    const updatedCart = await cartService.updateCart(cart.documentId, {
      items: updatedItems,
      total: updatedItems.reduce((sum, item) => sum + (item.priceAtAdd * item.quantity), 0),
      lastActivity: new Date().toISOString(),
      version: (cart.version || 0) + 1,
    });
    
    console.log('✅ Корзина обновлена, новый тотал:', updatedCart.total);
    
    // 9. Сохраняем documentId в сессии если еще нет
    if (updatedCart.documentId && !session.cartId) {
      // Передаем documentId как cartId в сессию
      await cartSessionManager.updateSessionCartId(updatedCart.documentId);
    }
    
    // 10. Возвращаем успешный ответ
    return NextResponse.json({
      success: true,
      message: 'Товар добавлен в корзину',
      cart: {
        id: updatedCart.documentId,
        items: updatedItems.map(item => ({
          ...item,
          // Добавляем вычисляемые поля для удобства
          subtotal: item.priceAtAdd * item.quantity,
          name: item.productSnapshot.name,
          image: item.productSnapshot.image,
          price: item.productSnapshot.price,
        })),
        total: updatedCart.total,
        itemCount: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
        version: updatedCart.version || 1,
      },
      addedItem: existingItemIndex >= 0 ? updatedItems[existingItemIndex] : newItem,
      action: existingItemIndex >= 0 ? 'updated' : 'added',
    });
    
  } catch (error) {
    console.error('❌ POST /api/cart/add - Ошибка:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Не удалось добавить товар в корзину',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}