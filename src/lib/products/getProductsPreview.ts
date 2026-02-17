
import { getStrapi } from '@/lib/clients/strapi'
import { PRODUCT_PREVIEW_QUERY } from '@/lib/products/queries'

import { buildProductUrl } from '@/lib/products/utils'

import type { 
  ProductFull, 
  ProcessedImage, 
  ProductAttribute,
  ProductPreview,
  StrapiProductPreview,
  ProductReview,
  Store,
  Category 
} from '@/types/product'


const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL || ''

export function parseImages(strapiImages: any[]): ProcessedImage[] {
  return strapiImages.map((img: any) => ({
    id: img.id || 0,
    documentId: img.documentId || '',
    url: img?.url ? `${STRAPI_URL}${img.url}` : '',
    alt: img?.alternativeText || 'Изображение продукта'
  }))
}

export const calculateProductRating = (reviews: ProductReview[]): number => {
  if (!reviews.length) return 0

  const rating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  return Number(rating.toFixed(1))
}

export const calculateDiscount = (basePrice: number, oldPrice?: number) => {
  if (!oldPrice || oldPrice <= basePrice) return 0;
  return Math.round(((oldPrice - basePrice) / oldPrice) * 100);
};

export async function getProductPreviews(params: {
  categorySlug?: string
  search?: string
  limit?: number
  page?: number
  sort?: string
  locale: string
}): Promise<{
  products: ProductPreview[]
  total: number
  pageCount: number
}> {
  const {
    categorySlug,
    search,
    limit = 20,
    page = 1,
    sort = 'price:asc',
    locale
  } = params

  const filters: any = {}
  
  if (categorySlug) {
    filters.category = { slug: { $eq: categorySlug } }
  }
  
  if (search) {
    filters.$or = [
      { title: { $containsi: search } },
      { article: { $containsi: search } }
    ]
  }

  const query = {
    locale,
    filters,
    pagination: { page, pageSize: limit },
    sort,
    ...PRODUCT_PREVIEW_QUERY
  }

  const result = await getStrapi('products', query)
  
  const products: ProductPreview[] = result.data.map((product: StrapiProductPreview) => {
    const attributes = product.attributes_value?.map((attrValue: any) => {
      if (
        attrValue.__component !== 'special.product-attribute-value'
      ) {
        return null;
      }

      const attr = attrValue.attribute || {};

      return {
        id: attrValue.id,
        attributeId: attr.id,
        label: attr.name || 'Unknown',
        slug: attr.slug || '',
        type: attr.type,
        unit: attr.unit || '',
        value:
          attrValue.value_text ??
          attrValue.value_number ??
          attrValue.value_boolean,
        valueText: attrValue.value_text,
        valueNumber: attrValue.value_number,
        valueBoolean: attrValue.value_boolean,
      };
    })

    return {
      id: product.id,
      documentId: product.documentId,
      title: product.title,
      description: product.description, 
      slug:  product.slug,
      brand: product.brand,
      price: product?.price || 0,
      old_price: product?.old_price || 0,
      attributes: attributes,
      discount: product?.old_price ? calculateDiscount(product?.price, product?.old_price) 
        : 0,
      images: parseImages(product?.images || []),
      url: buildProductUrl(locale, product),
      reviews_count: product?.reviews.length || 0,
      rating: calculateProductRating(product?.reviews)|| 0
    }
  })

  return {
    products,
    total: result?.meta?.pagination.total || 0,
    pageCount: result?.meta?.pagination.pageCount
  }
}

export async function getCatalogProducts(
  categorySlug: string,
  page = 1,
  limit = 20,
  locale: string
) {
  return getProductPreviews({ 
    categorySlug, 
    page, 
    limit, 
    locale 
  })
}

export async function getFeaturedProducts(limit = 8, locale: string) {
  const result = await getProductPreviews({ 
    limit, 
    sort: 'price:asc',
    locale 
  })
  return result.products
}

export async function getRelatedProducts(
  categorySlug: string,
  excludeSlug: string,
  limit = 4,
  locale: string
) {
  const result = await getProductPreviews({ 
    categorySlug, 
    limit, 
    locale 
  })
  return result.products.filter(p => p.slug !== excludeSlug)
}

export async function getSearchProducts(search: string, locale: string) {
  return getProductPreviews({ 
    search, 
    limit: 20,
    locale 
  })
}

export async function getSliderProducts(limit = 5, locale: string) {
  const result = await getProductPreviews({ 
    limit, 
    sort: 'createdAt:desc',
    locale 
  })
  return result.products
}

export async function getAllProductSlugs(locale: string): Promise<string[]> {
  const result = await getStrapi('products', {
    locale,
    fields: ['slug', 'category.slug'],
    pagination: { pageSize: 1000 }
  })
  
  return result.data.map((p: any) => 
    p.attributes.category?.data?.attributes?.slug 
      ? `${p.attributes.category.data.attributes.slug}/${p.attributes.slug}`
      : p.attributes.slug
  )
}
