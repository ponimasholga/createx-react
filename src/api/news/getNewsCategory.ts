import { NewsCategory } from '@/types/strapi';

export async function getNewsCategory(): Promise<NewsCategory[]> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;
  
  if (!baseUrl) {
    throw new Error('STRAPI_URL environment variable is not defined');
  }
  
  try {
    const response = await fetch(`${baseUrl}/api/news-categories`, {
      next: { revalidate: 3600 }
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Categories response error:', errorText);
      throw new Error(`Failed to fetch categories: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();

    return data.data.map((item: any) => ({
      id: item.id,
      title: item.title
    }));
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}