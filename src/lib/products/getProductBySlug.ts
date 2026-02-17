import { getStrapiFirst, getStrapi } from '@/lib/clients/strapi'
import { PRODUCT_FULL_QUERY, STORES_QUERY } from '@/lib/products/queries'

import { parseProduct, parseStores } from './parsers'
import type { GetProductParams, GetProductResult, Store } from '@/types/product'

export async function getProductBySlug({
  slug,
  locale
}: GetProductParams): Promise<GetProductResult | null> {
  
  const productData = await getStrapiFirst('products', {
    locale: locale as any,
    filters: { slug: { $eq: slug } },
    ...PRODUCT_FULL_QUERY
  })

  if (!productData) {
    console.log(`Продукт не найден: ${slug}`)
    return null
  }

  const storesData = await getStrapi('stores', {
    locale,
    filters: { stocks: { product: { slug: { $eq: slug } } } },
    ...STORES_QUERY
  })

  const product = parseProduct(locale, productData)
  const stores = storesData.data || []

  console.log('storesData', storesData.data, product)
  
  return { product, stores }
}
