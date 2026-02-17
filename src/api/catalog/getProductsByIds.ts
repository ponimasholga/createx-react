import qs from 'qs';
import { CompareItemType } from '@/types/product';

export async function getProductsByIds(locale: string, documentIds: string[]) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  if (!documentIds || documentIds.length === 0) {
    console.log('No documentIds provided');
    return [];
  }

  const productQuery = qs.stringify(
    {
      locale,
      filters: {
        documentId: {
          $in: documentIds,
        },
      },
      fields: [
        'title',
        'description',
        'price',
        'slug',
        'article',
      ],
      populate: {
        images: { fields: ['url', 'alternativeText', 'documentId'] },
        category: {
          fields: ['slug', 'title', 'documentId'],
          populate: ['parent'],
        },
        attributes_value: {
          populate: '*'
        }
      },
    },
    { encodeValuesOnly: true }
  );

  const productUrl = `${strapiUrl}/api/products?${productQuery}`;

  try {
    const res = await fetch(productUrl, { 
      next: { revalidate: 3600 } 
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch products: ${res.status}`);
    }

    const data = await res.json();

    if (!data.data || data.data.length === 0) {
      console.log('No products found');
      return [];
    }

    const products = data.data.map((productData: any) => {
      const attributes = productData.attributes_value.map((attrValue: any) => {
        if (attrValue.__component !== 'special.product-attribute-value') {
          return null;
        }

        const attr = attrValue.attribute || {};
        return {
          id: attrValue.id,
          attributeId: attr.id,
          name: attr.name || 'Unknown',
          slug: attr.slug || '',
          type: attr.type || 'text',
          unit: attr.unit || '',
          value: attrValue.value_text ?? attrValue.value_number ?? attrValue.value_boolean,
          valueText: attrValue.value_text,
          valueNumber: attrValue.value_number,
          valueBoolean: attrValue.value_boolean,
        };
      }).filter(Boolean) || [];
      const image = `${strapiUrl}${productData.images[0].url}`;

      return {
        documentId: productData.documentId || productData.id,
        title: productData.title,
        slug: productData.slug,
        description: productData.description,
        article: productData.article,
        price: productData.price,
        attributes,
        image,
        category: productData.category ? {
          id: productData.category.id,
          documentId: productData.category.documentId,
          title: productData.category.title,
          slug: productData.category.slug,
        } : null,
      };
    });

    console.log('Processed products:', products.length);
    return products as CompareItemType[];
    
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}
