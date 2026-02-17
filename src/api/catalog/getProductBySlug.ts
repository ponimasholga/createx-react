import qs from 'qs';

export async function getProductBySlug(slug: string, locale: string) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const productQuery = qs.stringify(
    {
      locale,
      filters: {
        slug: {
          $eq: slug,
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
        images: { fields: ['url', 'alternativeText'] },
        category: {
          fields: ['slug', 'title'],
          populate: ['parent'],
        },
        product_group: {
          populate: {
            variants: {
              fields: [
                'title',
                'slug',
                'price',
                'article',
              ],
              populate: {
                images: { fields: ['url'] },
              },
            },
          },
        },
        attributes_value: {
          populate: '*'
        },
        reviews: {
          populate: '*'
        },
        collection_product: {
          fields: ['title', 'slug'],
          populate: {
            products: {
              populate: {
                images: { fields: ['url'] },
                reviews: {
                  populate: '*',
                },
                category: {
                  fields: ['slug', 'title'],
                  populate: ['parent'],
                },
              },
            },
          },
        },
      },
    },
    { encodeValuesOnly: true }
  );

  const productUrl = `${strapiUrl}/api/products?${productQuery}`;

  try {
    const res = await fetch(productUrl, { next: { revalidate: 3600 } });

    if (!res.ok) {
      throw new Error(`Failed to fetch product: ${res.status}`);
    }

    const data = await res.json();

    if (!data.data || data.data.length === 0) {
      console.log(`No product found with slug: ${slug}`);
      return null;
    }
   
    const productData = data.data[0];

    console.log('productData collection_product !!!!!!', productData.collection_product.products)
    
    const attributes = productData.attributes_value?.map((attrValue: any) => {
      if (
        attrValue.__component !== 'special.product-attribute-value'
      ) {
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
        value:
          attrValue.value_text ??
          attrValue.value_number ??
          attrValue.value_boolean,
        valueText: attrValue.value_text,
        valueNumber: attrValue.value_number,
        valueBoolean: attrValue.value_boolean,
      };
    })

    const images =
      productData.images?.map((img: any) => ({
        id: img.id,
        documentId: img.documentId,
        url: `${strapiUrl}${img.url}`,
        alt: img.alternativeText || productData.title,
      })) || [];

    const variants =
      productData.product_group?.variants?.map((variant: any) => {
        const firstImage =
          variant.images && variant.images.length > 0
            ? `${strapiUrl}${variant.images[0].url}`
            : null;

        return {
          id: variant.id,
          documentId: variant.documentId,
          title: variant.title,
          slug: variant.slug,
          price: variant.price,
          article: variant.article,
          firstImage,
          images:
            variant.images?.map((img: any) => ({
              id: img.id,
              url: `${strapiUrl}${img.url}`,
            })) || [],
        };
      }) || [];

    const product = {
      documentId: productData.documentId,
      title: productData.title,
      slug: productData.slug,
      description: productData.description,
      article: productData.article,
      price: productData.price,
      attributes,
      collection_product: productData.collection_product,
      reviews: productData.reviews, 
      images,
      category: productData.category
        ? {
            id: productData.category.id,
            documentId: productData.category.documentId,
            title: productData.category.title,
            slug: productData.category.slug,
            parent: productData.category.parent,
          }
        : null,
      product_group: productData.product_group
        ? {
            id: productData.product_group.id,
            documentId: productData.product_group.documentId,
            name: productData.product_group.name,
            slug: productData.product_group.slug,
            variants: variants.filter((v: any) => v.slug !== productData.slug),
            allVariants: variants,
          }
        : null,
    };

    const storesQuery = qs.stringify(
      {
        locale,
        filters: {
          stocks: {
            product: {
              slug: {
                $eq: slug,
              },
            },
          },
        },
        fields: ['name', 'schedule', 'address'],
        populate: ['stocks', 'stocks.product', 'city'],
      },
      { encodeValuesOnly: true }
    );

    const storesUrl = `${strapiUrl}/api/stores?${storesQuery}`;
    const storesRes = await fetch(storesUrl, { next: { revalidate: 3600 } });

    if (!storesRes.ok) {
      throw new Error(`Failed to fetch stores: ${storesRes.status}`);
    }

    const storesData = await storesRes.json();

    const stores =
      storesData.data?.map((store: any) => ({
        id: store.id,
        documentId: store.documentId,
        name: store.name,
        schedule: store.schedule,
        address: store.address,
        city: store.city || null,
        stocks: store.stocks || [],
      })) || [];

    return {
      product,
      stores,
    };
  } catch (error) {
    console.error('Error fetching product or stores:', error);
    return null;
  }
}