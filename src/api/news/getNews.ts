import { NewsResponse, NewsType } from '@/types/strapi';

interface GetNewsParams {
  categoryId?: string;
  page?: number;
  pageSize?: number;
}

export async function getNews(params: GetNewsParams = {}, locale: string): Promise<NewsResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;
  
  if (!baseUrl) {
    throw new Error('STRAPI_URL environment variable is not defined');
  }
  
  const { categoryId, page = 1, pageSize = 6 } = params;
  
  try {
    let url = `${baseUrl}/api/news?`;
    
    url += 'populate=*';

    url += `&locale=${locale}`; 
    
    if (categoryId && categoryId !== 'all') {
      url += `&filters[news_category][documentId][$eq]=${categoryId}`;
    }
   
    url += `&pagination[page]=${page}&pagination[pageSize]=${pageSize}`;

    url += '&sort[0]=publishDate:desc';
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Response error:', errorText);
      throw new Error(`Failed to fetch news: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();

    if (!data.data) {
      console.error('Unexpected response structure:', data);
      return {
        data: [],
        meta: {
          pagination: {
            page: 1,
            pageSize: 6,
            pageCount: 0,
            total: 0
          }
        }
      };
    }

    return {
      data: data.data.map((item: NewsType) => ({
        documentId: item.documentId,
        title: item.title,
        slug: item.slug,
        text: item.text,
        publishDate: item.publishDate,
        news_category: {
          documentId: item.news_category.documentId,
          title: item.news_category.title
        },
        image: item.image ? {
          url: `${baseUrl}${item.image.url}`,
        } : null,
      })),
      meta: data.meta
    };
  } catch (error) {
    
    console.error('Error fetching news:', error);

    return {
      data: [],
      meta: {
        pagination: {
          page: 1,
          pageSize: 6,
          pageCount: 0,
          total: 0
        }
      }
    };
  }
}