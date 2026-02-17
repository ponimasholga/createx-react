
import { BaseStrapiClient } from '@/lib/clients/strapi'
import { getStrapiFirst } from '@/lib/clients/strapi'
import { buildProductUrl } from '@/lib/products/utils'
import { 
  parseImages, 
  calculateDiscount, 
  calculateProductRating 
} from '@/lib/products/getProductsPreview'
import { ProductPreview } from '@/types/product'
import { CartItem } from '@/types/cart'

const POPULATE = {
  items: {
    populate: {
      product: {
        populate: {
          images: { fields: ['url', 'alternativeText'] },
          category: { fields: ['slug', 'title'] },
          reviews: { populate: '*' },
          brand: { fields: ['name', 'slug'] },
          attributes_value: {
            on: { 
              'special.product-attribute-value': {
                populate: { attribute: { fields: ['name', 'slug', 'type', 'unit'] }}
              }
            }
          }
        }
      }
    }
  }
}


export class CartService extends BaseStrapiClient {
  parseCart(cart: any, locale: string) {
    if (!cart?.items?.length) return cart
    
    cart.items = cart.items.map((item: any) => ({
      ...item,
      product: this.parseProduct(item.product || {}, item, locale)
    }))
    
    return cart
  }


  parseProduct(product: any, item: any, locale: string) {
    const attributes = this.parseAttributes(product.attributes_value || [])

    return {
      ...product,
      article: product.article,
      attributes,
      discount: this.calculateDiscount(product),
      images: parseImages(product.images || []),
      url: buildProductUrl(locale, product),
      reviews_count: product.reviews?.length || 0,
      rating: calculateProductRating(product.reviews) || 0,
      cartQuantity: item.quantity || 0,
      cartItemPrice: (item.price * item.quantity) || 0,
      cartItemOldPrice: (product.old_price * item.quantity) || 0,
      cartItemId: item.id
    }
  }


  parseAttributes(attributes_value: any[]) {
    return attributes_value
      ?.filter(v => v.__component === 'special.product-attribute-value')
      ?.map(v => ({
        id: v.id,
        attributeId: v.attribute?.id,
        label: v.attribute?.name || 'Unknown',
        slug: v.attribute?.slug || '',
        type: v.attribute?.type,
        unit: v.attribute?.unit || '',
        value: v.value_text ?? v.value_number ?? v.value_boolean
      })) || []
  }


  calculateDiscount(product: any) {
    const { price, old_price } = product
    return old_price && old_price > price 
      ? calculateDiscount(price, old_price) 
      : 0
  }


  async findCart(sessionId: string, locale: string) {
    return this.parseCart(
      await getStrapiFirst('carts', {
        filters: { sessionId: { $eq: sessionId } },
        locale,
        populate: POPULATE
      }),
      locale
    )
  }


  async createCart(sessionId: string, locale: string) {
    const cart = await this.request('/carts', {
      method: 'POST',
      body: JSON.stringify({
        data: { sessionId, total: 0, status_cart: 'active', locale }
      })
    })
    return this.parseCart(cart.data[0], locale)
  }


  async getOrCreateCart(sessionId: string, locale: string) {
    const cart = await this.findCart(sessionId, locale)
    return cart || this.createCart(sessionId, locale)
  }


  async isInCart(cartDocumentId: string, productDocumentId: string, locale = 'ru') {
    const cart = await getStrapiFirst('carts', {
      filters: { documentId: { $eq: cartDocumentId } },
      locale,
      populate: { items: { populate: 'product' } }
    })

    const item = (cart?.items || []).find(
      (item: any) => item.product?.documentId === productDocumentId
    )
    
    return { inCart: !!item, quantity: item?.quantity || 0 }
  }


  async addItem(cartId: number, cartDocumentId: string, productDocumentId: string, quantity = 1, price: number, locale = 'ru') {
    const cart = await getStrapiFirst('carts', {
      filters: { documentId: { $eq: cartDocumentId } },
      locale,
      populate: { items: { populate: 'product' } }
    })


    const items = cart?.items || []
    const existingItem = items.find((item: CartItem) => item.product?.documentId === productDocumentId)
    
    const updatedItems = existingItem 
      ? items.map((item: CartItem) => 
          item.product?.documentId === productDocumentId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      : [...items, {
          __component: 'cart.items',
          product: productDocumentId,
          quantity,
          price
        }]


    const newTotal = updatedItems.reduce((sum: number, item: CartItem) => 
      sum + (item.price * (item.quantity || 1)), 0
    )


    await this.request(`/api/carts/${cartId}`, {
      method: 'PUT',
      body: JSON.stringify({
        data: { items: updatedItems, total: newTotal }
      })
    })


    return this.findCart(cart.sessionId!, locale)
  }

  async clearCart(cartDocumentId: string, productsDocumentId: string[]) {
  console.log('cartDocumentId', cartDocumentId);
  console.log('productsDocumentId', productsDocumentId);
  
  try {
    await Promise.all(
      productsDocumentId.map(productDocumentId =>
        fetch(`/api/carts/${cartDocumentId}/items/${productDocumentId}`, {
          method: 'DELETE',
        }).then(res => {
          if (!res.ok) throw new Error(`Failed to delete item ${productDocumentId}`);
          return res.json();
        })
      )
    );
    
    const response = await fetch(`/api/carts/${cartDocumentId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        items: [], 
        total: 0 
      })
    });
    
    if (!response.ok) throw new Error('Failed to clear cart');
    
    return await response.json(); 
  } catch (error) {
    console.error('Error clearing cart:', error);
    throw error;
  }
}

  async updateQuantity(
    cartDocumentId: string,
    productDocumentId: string,
    quantity: number
  ) {
    console.log('updateQuantity Service !!!!!', cartDocumentId, productDocumentId, quantity);

    const cart = await getStrapiFirst('carts', {
      filters: { documentId: { $eq: cartDocumentId } },
      populate: { items: { populate: 'product' } },
    });


    const items = cart?.items || [];

    const updatedItems = items
      .map((item: any) =>
        item.product?.documentId === productDocumentId
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
      .filter((item: any) => item.quantity > 0);


    const newTotal = updatedItems.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    );
    
    const sanitizedItems = updatedItems.map((item: any) => {
      const {
        id: _itemId,
        documentId: _itemDocumentId,
        createdAt: _itemCreatedAt,
        updatedAt: _itemUpdatedAt,
        publishedAt: _itemPublishedAt,
        locale: _itemLocale,
        product,
        ...itemRest
      } = item;

      let productField: any = undefined;

      if (product?.documentId) {
        productField = {
          connect: [product.documentId],
        };
      }


      return {
        ...itemRest,
        ...(productField ? { product: productField } : {}),
      };
    });


    const payload = {
      data: {
        items: sanitizedItems,
        total: newTotal,
      },
    };


    console.log('payload to Strapi', JSON.stringify(payload, null, 2));
    await this.request(`/api/carts/${cartDocumentId}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });


    console.log('updateQuantity done');
  }
}
export const cartService = new CartService()