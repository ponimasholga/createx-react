
import { buildProductUrl } from '@/lib/products/utils'

import type { 
  ProductFull, 
  ProcessedImage, 
  ProductAttribute,
  ProductPreview,
  StrapiProductPreview,
  ProductReview,
  Store,
  Category,
  CategoryChildren
} from '@/types/product'

import {buildCategoryUrl} from '@/lib/products/utils'

const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL || ''

const calculateProductRating = (reviews: ProductReview[]): number => {
  if (!reviews.length) return 0

  const rating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  return Number(rating.toFixed(1))
}

const calculateDiscount = (basePrice: number, oldPrice?: number) => {
  if (!oldPrice || oldPrice <= basePrice) return 0;
  return Math.round(((oldPrice - basePrice) / oldPrice) * 100);
};

export function parseProduct(locale: string, productData: any): ProductFull {
  return {
    documentId: productData.documentId || '',
    title: productData?.title || '',
    slug: productData?.slug || '',
    description: productData?.description || '',
    article: productData?.article || '',
    price: productData?.price || 0,
    only_online: productData.only_online,
    old_price: productData?.old_price || 0,
    discount: productData?.old_price ? calculateDiscount(productData?.price, productData?.old_price) 
      : 0,
    images: parseImages(productData?.images || []),
    attributes: parseAttributes(productData?.attributes_value || []),
    reviews: productData?.reviews || [],
    category: parseCategory(productData?.category),
    rating: calculateProductRating(productData?.reviews),
    productGroup: productData?.product_group ? {
      id: productData.product_group.id || 0,
      documentId: productData.product_group.documentId || '',
      name: productData.product_group?.name || '',
      slug: productData.product_group?.slug || '',
      variants: [],
      allVariants: []
    } : null,
    collectionProducts: productData.collection_product?.products 
      ? parsePreviewProduct(locale, productData.collection_product.products) 
      : []
  }
}

export function parseImages(strapiImages: any[]): ProcessedImage[] {
  return strapiImages.map((img: any) => ({
    id: img.id || 0,
    documentId: img.documentId || '',
    url: img?.url ? `${STRAPI_URL}${img.url}` : '',
    alt: img?.alternativeText || 'Изображение продукта'
  }))
}

export function parsePreviewProduct(locale: string, strapiProducts: StrapiProductPreview[]): ProductPreview[] {
  return strapiProducts.map((previewProduct: StrapiProductPreview) => ({
    id: previewProduct.id,
    documentId: previewProduct.documentId,
    title: previewProduct.title,
    description: previewProduct.description, 
    slug:  previewProduct.slug,
    price: previewProduct?.price || 0,
    old_price: previewProduct?.old_price || 0,
    discount: previewProduct?.old_price ? calculateDiscount(previewProduct?.price, previewProduct?.old_price) 
      : 0,
    images: parseImages(previewProduct?.images || []),
    url: buildProductUrl(locale, previewProduct),
    reviews_count: previewProduct?.reviews.length || 0,
    rating: calculateProductRating(previewProduct?.reviews)|| 0
  }))
}

export function parseAttributes(strapiAttributes: any[]): ProductAttribute[] {
  const attributes: ProductAttribute[] = []
  
  for (const attrValue of strapiAttributes) {
    const component = attrValue?.__component
    if (component !== 'special.product-attribute-value') {
      continue
    }

    const attr = attrValue.attribute || {}
    const valueData = attrValue

    attributes.push({
      id: attrValue.id || 0,
      attributeId: attr.id || 0,
      name: attr.name || 'Неизвестно',
      slug: attr.slug || '',
      type: attr.type || 'text',
      unit: attr.unit || undefined,
      value: valueData.value_text || valueData.value_number || valueData.value_boolean || '',
      valueText: valueData.value_text || null,
      valueNumber: valueData.value_number || null,
      valueBoolean: valueData.value_boolean || null
    })
  }
  
  return attributes
}

export function parseCategory(strapiCategory: Category): Category | null {
  if (!strapiCategory) return null
  
  return {
    id: strapiCategory.id || 0,
    documentId: strapiCategory.documentId || '',
    title: strapiCategory?.title || '',
    slug: strapiCategory?.slug || '',
    parent: strapiCategory?.parent || null
  }
}

export function parseStores(strapiStores: Store[]): Store[] {
  return strapiStores.map((store: any) => ({
    id: store.id || 0,
    documentId: store.documentId || '',
    name: store?.name || '',
    schedule: store?.schedule || '',
    address: store?.address || '',
    city: store?.city?.data || null,
    stocks: store?.stocks?.data || []
  }))
}

// ========== УТИЛИТЫ ПАРСИНГА  КАТЕГОРИИ ==========

export function parseParent(parentData: any): Category['parent'] | null {
  if (!parentData) return null
  
  return {
    id: parentData.id,
    documentId: parentData.documentId || '',
    title: parentData.title,
    slug: parentData.slug,
    parent: null,
    categories: []
  }
}

export function parseCategories(categoriesData: Category[]): Category[] {
  console.log('parseCategories categoriesData', categoriesData)
  return categoriesData.map((child: Category) => ({
    id: child.id,
    documentId: child.documentId || '',
    title: child.title,
    slug: child.slug,
    image: {
      url: `${STRAPI_URL}${child.image.url}`
    },
    url: buildCategoryUrl(child),
    parent: null,
    categories: []
  }))
}
