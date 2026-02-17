export interface StrapiNewsResponse {
  id: number;
  documentId: string;
  title: string;
  text?: string;
  publishDate: string;
  image?: any;
  news_category?: any;
  comments?: any[];
  content?: any[];
}

export interface NewsItem {
  id: number;
  documentId: string;
  title: string;
  text?: string;
  publishDate: string;
  news_category: any;
  comments: any[];
  image: any;
  content?: any[];
}

export const newsFactory = (item: StrapiNewsResponse): NewsItem => {
  return {
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    text: item.text,
    publishDate: item.publishDate,
    news_category: item.news_category || null,
    comments: item.comments || [],
    image: item.image || null, 
    content: item.content || [],
  };
};