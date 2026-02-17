import qs from 'qs';

import { AttributeValueType } from '@/types/product'

export async function getProducts(locale: string, categoryId?: string) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const query = qs.stringify(
    {
      locale,
      fields: ['title', 'description', 'price', 'slug', 'article'],
      populate: {
        images: { fields: ['url'] },
        category: {
          fields: ['slug', 'title'],
          populate: ['parent']
        },
        product_group: {
          populate: {
            variants: {
              fields: ['title', 'slug', 'price', 'article'],
              populate: {
                images: { fields: ['url'] }
              }
            }
          }
        },
        reviews: {
          populate: '*'
        },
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
      },
      filters: categoryId ? {
        category: {
          id: { $eq: categoryId }
        }
      } : undefined,
    },
    { encodeValuesOnly: true }
  );

  const response = await fetch(`${strapiUrl}/api/products?${query}`);
  if (!response.ok) throw new Error('Failed to fetch products');

  const json = await response.json();

  return json.data.map((item: any) => {
    const mainImage = item.images && item.images.length > 0 
      ? `${strapiUrl}${item.images[0].url}`
      : null;

    const variants = item.product_group?.variants?.map((variant: any) => {
      const variantFirstImage = variant.images && variant.images.length > 0
        ? `${strapiUrl}${variant.images[0].url}`
        : null;
      
      return {
        id: variant.id,
        documentId: variant.documentId,
        title: variant.title,
        slug: variant.slug,
        price: variant.price,
        article: variant.article,
        firstImage: variantFirstImage,
        attributes: item.attributes_value,
        images: variant.images?.map((img: any) => ({
          id: img.id,
          url: `${strapiUrl}${img.url}`,
        })) || []
      };
    }) || [];

    return {
      id: item.id,
      documentId: item.documentId,
      title: item.title,
      description: item.description,
      price: item.price,
      slug: item.slug,
      reviews: item.reviews || [],
      article: item.article,
      firstImage: mainImage,
      images: item.images?.map((img: any) => ({
        id: img.id,
        url: `${strapiUrl}${img.url}`,
      })) || [],
      category: item.category ? {
        id: item.category.id,
        slug: item.category.slug,
        title: item.category.title,
        parent: item.category.parent
      } : null,
      product_group: item.product_group ? {
        id: item.product_group.id,
        documentId: item.product_group.documentId,
        name: item.product_group.name,
        slug: item.product_group.slug,
        variants: variants
      } : null
    };
  });
}