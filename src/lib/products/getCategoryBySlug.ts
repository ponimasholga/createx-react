import { getStrapiFirst, getStrapi } from '@/lib/clients/strapi'
import type { Category } from '@/types/product'

export async function getCategoryBySlug(
  slug: string, 
  locale: string
): Promise<{
  category: Category | null
  breadcrumbs: string[]
  childCategories: Category[]
}> {

const categoryData = await getStrapiFirst('categories', {
  locale,
  filters: { slug: { $eq: slug } },
  populate: {
    parent: {
      fields: ['title', 'slug'],
    },
    categories : {
      fields: ['title', 'slug'],
      populate: ['parent']
    }
  },
  fields: ['title', 'slug']
})

if (!categoryData) {
  return {
    category: null,
    breadcrumbs: [],
    childCategories: []
  }
}

  const breadcrumbs: string[] = []
  let current = categoryData
  
  while (current) {
    breadcrumbs.unshift(current.slug)
    current = current.parent?.data
  }

  const category: Category = {
    id: categoryData.id,
    documentId: categoryData.documentId || '',
    title: categoryData.title,
    slug: categoryData.slug,
    parent: categoryData.parent?.data || null
  }

  const childCategories: Category[] = (categoryData.children?.data || [])
    .map((child: any) => ({
      id: child.id,
      documentId: child.documentId || '',
      title: child.title,
      slug: child.slug,
      parent: null
    }))

  return {
    category,
    breadcrumbs,
    childCategories
  }
}

export async function getRootCategories(locale: string): Promise<Category[]> {
  const result = await getStrapi('categories', {
    locale: locale as any,
    filters: { parent: { $null: true } },
    fields: ['title', 'slug'],
    populate: { children: { fields: ['title', 'slug'] } }
  })

  return result.data.map((cat: any) => ({
    id: cat.id,
    documentId: cat.documentId || '',
    title: cat.title,
    slug: cat.slug,
    parent: null
  }))
}

export async function getAllCategories(locale: string): Promise<Category[]> {
  const result = await getStrapi('categories', {
    locale: locale as any,
    fields: ['title', 'slug'],
    populate: { parent: { fields: ['title', 'slug'] } },
    pagination: { pageSize: 100 }
  })

  return result.data.map((cat: any) => ({
    id: cat.id,
    documentId: cat.documentId || '',
    title: cat.title,
    slug: cat.slug,
    parent: cat.parent?.data || null
  }))
}

export function buildCategoryUrl(locale: string, breadcrumbs: string[]): string {
  return `/${locale}/catalog/${breadcrumbs.join('/')}`
}
