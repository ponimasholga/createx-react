import qs from 'qs'
import type { StrapiLocale } from '@/types/strapi'

// ========== ПРОДУКТЫ: Превью (списки товаров) ==========
export const PRODUCT_PREVIEW_QUERY = {
  fields: ['title', 'slug', 'price', 'article', 'old_price'],
  populate: {
    images: { fields: ['url', 'alternativeText'] },
    category: { fields: ['slug', 'title'] },
    reviews: { populate: '*' },
    brand: { fields: ['name', 'slug'] },
    attributes_value: {
      on: { 
        'special.product-attribute-value': {
          populate: {
            attribute: {
              fields: ['name', 'slug', 'type', 'unit']
            }
          }
        }
      }
    }
  }
}

// ========== ПРОДУКТЫ: Полная страница ==========
export const PRODUCT_FULL_QUERY = {
  fields: ['title', 'description', 'price', 'old_price', 'slug', 'article', 'only_online'],
  populate: {
    images: { fields: ['url', 'alternativeText'] },
    category: { 
      fields: ['slug', 'title'], 
      populate: { 
        parent: { fields: ['title', 'slug'] } 
      } 
    },
    product_group: {
      populate: {
        variants: {
          fields: ['title', 'slug', 'price', 'old_price', 'article'],
          populate: { 
            images: { fields: ['url'] } 
          }
        }
      }
    },
    attributes_value: { populate: '*' },
    reviews: { populate: '*' },
    collection_product: {
      fields: ['title', 'slug'],
      populate: {
        products: {
          populate: {
            images: { fields: ['url'] },
            reviews: { populate: '*' },
            category: {
              fields: ['slug', 'title'],
              populate: { parent: { fields: ['title', 'slug'] } }
            }
          }
        }
      }
    }
  }
}

// ========== МАГАЗИНЫ ==========
export const STORES_QUERY = {
  fields: ['name', 'schedule', 'address'],
  populate: ['stocks', 'stocks.product', 'city'],
}

// ========== УТИЛИТЫ ==========
export function buildProductQuery(
  slug: string, 
  locale: StrapiLocale, 
  queryType: 'preview' | 'full' = 'full'
) {
  const baseQuery = {
    locale,
    filters: { 
      slug: { $eq: slug } 
    },
    ...(queryType === 'preview' ? PRODUCT_PREVIEW_QUERY : PRODUCT_FULL_QUERY)
  }
  return qs.stringify(baseQuery, { encodeValuesOnly: true })
}

export function buildStoresQuery(
  slug: string, 
  locale: StrapiLocale
) {
  return qs.stringify({
    locale,
    filters: {
      stocks: {
        product: { slug: { $eq: slug } }
      }
    },
    ...STORES_QUERY
  }, { encodeValuesOnly: true })
}

// ========== ДЛЯ КАТЕГОРИЙ ==========
export const CATEGORIES_QUERY = {
  fields: ['title', 'slug'],
  populate: {
    parent: { fields: ['title', 'slug'] },
    children: { 
      fields: ['title', 'slug'], 
      populate: ['parent'] 
    }
  }
}
