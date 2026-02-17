// lib/products/utils.ts
import type { ProductPreview, ProductFull, Category, StrapiProductPreview } from '@/types/product'

/* ===== Формирует URL карточки товара =====*/

export function buildProductUrl(locale: string, product: StrapiProductPreview | ProductFull): string {
  const categorySlug = product.category?.slug
  
  if (categorySlug) {
    return `/${locale}/catalog/${categorySlug}/${product.slug}`
  }
  
  return `/${locale}/catalog/${product.slug}`
}

/**
 * Формирует URL коллекции
 */
export function buildCollectionUrl(locale: string, collection: any): string {
  return `/${locale}/catalog/collections/${collection?.attributes?.slug || collection?.slug}`
}

/**
 * Путь категорий (хлебные крошки)
 */
export function buildCategoryPath(category: Category | null): string[] {
  const path: string[] = []
  
  let current = category
  while (current) {
    path.unshift(current.slug)
    current = current.parent as Category
  }
  
  return path
}

/**
 * Полный URL с локалью
 */
export function buildFullProductUrl(locale: string, product: ProductPreview | ProductFull): string {
  return buildProductUrl(locale, product)
}

// ========== ФОРМИРОВАНИЕ ОСНОВГО СПИСКА КАТЕГОРИЙ =========

export async function getRootCategories(categories: Category[]): Promise<Category[]> {
  return categories.filter(cat => !cat.parent)
}


function flattenCategories(categories: Category[]): Category[] {
  const flat: Category[] = []
  
  function traverse(cats: Category[]) {
    for (const cat of cats) {
      flat.push(cat)
      if (cat.categories?.length) {
        traverse(cat.categories)
      }
    }
  }
  
  traverse(categories)
  return flat
}

export async function getAllCategories(locale: string): Promise<Category[]> {
  const categories = await getCategories(locale)
  return flattenCategories(categories)
}

/* ====== Формирует URL карточки товара =====*/
export function buildCategoryUrl(category: Category): string {
  const breadcrumbs = getCategoryBreadcrumbs(category)
  return `/catalog/${breadcrumbs.join('/')}`
}

function getCategoryBreadcrumbs(category: Category): string[] {
  const breadcrumbs: string[] = []
  let current: Category | null = category
  
  while (current) {
    breadcrumbs.unshift(current.slug)
    current = 'parent' in current && current.parent ? current.parent : null
  }
  
  return breadcrumbs
}