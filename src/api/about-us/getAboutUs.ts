import qs from 'qs';
import { QuoteAttributes, ImageType, HistoryAttributes } from '@/types/strapi';

export interface Page {
  title: string;
  description: string;
  quote: QuoteAttributes;
  poster: ImageType | null;
  history: HistoryAttributes[];
}

export async function getAboutUs(): Promise<Page> {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const query = qs.stringify({
    populate: {
      quote: true,
      poster: true,
      history: {
        populate: {
          gallery: {
            populate: ['image_url'],
          },
        },
      },
    },
  }, { encodeValuesOnly: true });

  const res = await fetch(`${strapiUrl}/api/about-us?${query}`);

  if (!res.ok) throw new Error("Failed to fetch about-us data");

  const page = await res.json();

  return {
    title: page.data.title,
    description: page.data.description,
    quote: page.data.quote,
    poster: page.data.poster ? {
      id: page.data.poster.id,
      url: page.data.poster.url,
    } : null,
    history: page.data.history || [] 
  };
}
