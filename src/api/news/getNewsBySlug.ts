import { CommentType } from '@/types/comment'
import { newsFactory, StrapiNewsResponse } from '../strapi/factories/newsFactory'


export async function getNewsBySlug(slug: string, locale: string) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const url = `${strapiUrl}/api/news` +
    `?filters[slug][$eq]=${slug}` +
    `&populate[image]=true` +
    `&locale=${locale}` +
    `&populate[news_category]=true` +
    `&populate[content][on][content.text]=true` +
    `&populate[content][on][content.list][populate][items]=true`;

  const response = await fetch(url);
  
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error('Failed to fetch news item: ' + errorText);
  }

  const json = await response.json();
  
  if (!json.data || json.data.length === 0) {
    return null;
  }

  const item: StrapiNewsResponse = json.data[0];
  return newsFactory(item);
}