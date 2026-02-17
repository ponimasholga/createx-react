import { getStrapiFirst, getStrapi } from '@/lib/clients/strapi'
import type { Category } from '@/types/product'
import { parseParent, parseCategories } from '@/lib/products/parsers'
import { getRootCategories }  from '@/lib/products/utils' 
import { file } from 'zod'

const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL

export async function getCategories(locale: string): Promise<Category[]> {
  const result = await getStrapi('categories', {
    locale,
    fields: ['title', 'slug'],
    populate: {
      parent: {
        fields: ['title', 'slug'],
      },
      image: { fields: ['url'] },
      categories: {
        fields: ['title', 'slug'],
        populate: {
          categories: {
            fields: ['title', 'slug'],
          },
          image: {
            fields: ['url']
          }
        }
      }
    },
  })

  console.log("result.data", result.data)

  const RootCategories = result.data.map((cat: Category) => ({
    id: cat.id,
    documentId: cat.documentId || '',
    title: cat.title,
    slug: cat.slug,
    image: {
      url: `${STRAPI_URL}${cat.image.url}`
    },
    parent: parseParent(cat.parent),
    url: '',
    categories: parseCategories(cat.categories)
  }))

  return getRootCategories(RootCategories)
}





