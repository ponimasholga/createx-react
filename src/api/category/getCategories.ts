// api/category/getCategories.ts
import { GET_CATEGORY_QUERY } from '@/api/queries/getCategories.query';
import { CategoryType, CategoryChildrenType } from '@/types/product'; 

export async function getCategories(locale: string = 'ru'): Promise<CategoryType[]> {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;
  try {
    const response = await fetch(`${strapiUrl}/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        query: GET_CATEGORY_QUERY,
        variables: { locale: locale }
      }),
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { data, errors } = await response.json();

    if (errors) {
      console.error('GraphQL errors:', errors);
      throw new Error('GraphQL query failed');
    }

    if (!data.categories || !Array.isArray(data.categories)) {
      console.error('Invalid categories data:', data);
      return [];
    }
    
    return data.categories.map((category: any) => {
      const children: CategoryChildrenType[] = category.categories?.map((child: any) => ({
        documentId: child.documentId,
        title: child.title,
        slug: child.slug
      })) || [];
      
      const categoryProducts = category.products?.map((product: any) => ({
        documentId: product.documentId,
        title: product.title,
        description: product.description,
        slug: product.slug,
        price: product.price,
        reviews: product.reviews,
        article: product.article,
        images: product.images?.map((img: any) => ({
          url: `${strapiUrl}${img.url}`,
        })) || [],
        category: {
          documentId: category.documentId,
          title: category.title,
          slug: category.slug
        }
      })) || [];
      
      return {
        documentId: category.documentId,
        title: category.title,
        slug: category.slug,
        image: category.image ? {
          url: `${strapiUrl}${category.image.url}` 
        } : null,
        parentId: category.parent?.documentId || null,
        parent: category.parent ? {
          documentId: category.parent.documentId,
          title: category.parent.title,
          slug: category.parent.slug
        } : null,
        categories: children,
        products: categoryProducts, // Развернутые продукты
        url: '',
        level: 0
      };
    });

  } catch (error) {
    console.error('Failed to fetch getCategories:', error);
    return [];
  }
}