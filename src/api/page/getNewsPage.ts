import { ImageType, NewsCategory, NewsType } from '@/types/strapi';

import { GET_NEWS_PAGE_QUERY } from '@/api/queries/getNewsPage.query';

export interface Page {
  title: string;
  description: string;
  poster: ImageType | null;
}

export async function getNewsPage(locale: string) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;
  
  try {
    const response = await fetch(`${strapiUrl}/graphql`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        query: GET_NEWS_PAGE_QUERY,
        variables: {
          locale: locale || 'ru'
        }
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

    console.log('GraphQL response:', data);
    
    const newsData = data.news || [];
    
    return {
      bannerData: {
        title: data.newsPage.title,
        description: data.newsPage.description,
        poster: {
          url: `${strapiUrl}${data.newsPage.poster?.url}`,
        }
      },
      newsCategoriesData: data.newsCategories.map((item: NewsCategory) => ({
        documentId: item.documentId,
        title: item.title
      })),
      newsData: newsData.map((item: NewsType) => ({
        documentId: item.documentId,
        title: item.title,
        text: item.text,
        slug: item.slug,
        publishDate: item.publishDate,
        image: {
          url: `${strapiUrl}${item.image?.url}`,
        },
        news_category: {
          documentId: item.news_category.documentId,
          title: item.news_category.title
        }
      })),
    }
  } catch(error) {
    console.error('GraphQL errors:', error);
    return {
      bannerData: null,
      newsCategoriesData: [],
      newsData: []
    }
  }
}
