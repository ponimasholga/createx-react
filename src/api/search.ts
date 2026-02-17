import { GLOBAL_SEARCH_QUERY } from '@/api/queries/globalSearch.query';

interface ServiceGraphQLItem {
  documentId: string;
  title: string;
  slug: string;
  description?: string;
  poster?: { url: string };
  icon?: { url: string };
}

interface NewsGraphQLItem {
  documentId: string;
  title: string;
  slug: string;
  text?: string;
  image?: { url: string };
  news_category?: { title: string };
}

interface ProjectGraphQLItem {
  documentId: string;
  title: string;
  slug: string;
  type?: string;
  preview_image?: { url: string };
}

interface ProductGraphQLItem {
  documentId: string;
  title: string;
  slug: string;
  description?: string;
  price?: number;
  category?: { title: string };
  images?: { url: string }[];
}

export interface SearchResult {
  documentId: string;
  title: string;
  slug: string;
  excerpt: string;
  image?: string;
  category?: string;
  price?: number;
  createdAt?: string;
  url: string;
  type: 'service' | 'news' | 'project' | 'product';
}

async function fetchGraphQL(query: string, variables?: any) {
  const response = await fetch(process.env.NEXT_PUBLIC_APP_STRAPI_URL_QRAPHQL!, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });

  const { data, errors } = await response.json();
  
  if (errors) throw new Error('GraphQL error');
  
  return data;
}

export async function globalSearch(query: string, limits = { services: 5, news: 5, projects: 5, products: 5 }): Promise<SearchResult[]> {
  if (!query || query.length < 2) return [];

  try {
    const data = await fetchGraphQL(GLOBAL_SEARCH_QUERY, { 
      query, 
      servicesLimit: limits.services,
      newsLimit: limits.news,
      projectsLimit: limits.projects,
      productsLimit: limits.products 
    });

    // ✅ Объединяем результаты из всех секций
    const allResults: SearchResult[] = [];

    // Services
    if (data.services) {
      allResults.push(...data.services.map((item: ServiceGraphQLItem) => ({
        documentId: item.documentId,
        title: item.title,
        slug: item.slug,
        excerpt: (item.description?.replace(/<[^>]*>/g, '') || item.title).substring(0, 150) + '...',
        image: item.poster?.url || item.icon?.url,
        category: undefined,
        type: 'service' as const,
        url: `/services/${item.slug}`
      })));
    }

    // News
    if (data.news) {
      allResults.push(...data.news.map((item: NewsGraphQLItem) => ({
        documentId: item.documentId,
        title: item.title,
        slug: item.slug,
        excerpt: (item.text?.replace(/<[^>]*>/g, '') || '').substring(0, 150) + '...',
        image: item.image?.url,
        category: item.news_category?.title,
        type: 'news' as const,
        url: `/news/${item.slug}`
      })));
    }

    // Projects
    if (data.projects) {
      allResults.push(...data.projects.map((item: ProjectGraphQLItem) => ({
        documentId: item.documentId,
        title: item.title,
        slug: item.slug,
        excerpt: item.type || item.title,
        image: item.preview_image?.url,
        category: undefined,
        type: item.type,
        url: `/projects/${item.slug}`
      })));
    }

    if (data.products) {
      allResults.push(...data.products.map((item: ProductGraphQLItem) => ({
        documentId: item.documentId,
        title: item.title,
        slug: item.slug,
        excerpt: (item.description?.replace(/<[^>]*>/g, '') || '').substring(0, 150) + '...',
        image: item.images?.[0]?.url,
        category: item.category?.title,
        price: item.price,
        type: 'product' as const,
        url: `/products/${item.slug}`
      })));
    }

    return allResults;

  } catch (error) {
    console.error('Global search error:', error);
    return [];
  }
}
export async function searchNews(query: string, limit = 10): Promise<SearchResult[]> {
  if (!query || query.length < 2) return [];

  try {
    const data = await fetchGraphQL(GLOBAL_SEARCH_QUERY, { query, limit });
    
    if (!data.news) return [];

    return data.news.map((item: NewsGraphQLItem) => ({
      documentId: item.documentId,
      title: item.title,
      slug: item.slug,
      excerpt: (item.text?.replace(/<[^>]*>/g, '') || '').substring(0, 150) + '...',
      image: item.image?.url,
      category: item.news_category?.title,
      type: 'news' as const,
      url: `/news/${item.slug}`
    }));

  } catch (error) {
    console.error('News search error:', error);
    return [];
  }
}
