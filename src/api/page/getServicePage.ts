import qs from 'qs';
import { QuoteAttributes, ImageType } from '@/types/strapi';

export interface Page {
  title: string;
  description: string;
  poster: ImageType | null;
}

export async function getServicePage(locale: string): Promise<Page> {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const query = qs.stringify({
    locale,
    populate: {
      poster: true,
    },
  }, { encodeValuesOnly: true });

  const res = await fetch(`${strapiUrl}/api/service-page?${query}`);

  if (!res.ok) throw new Error("Failed to fetch service-page data");

  const page = await res.json();

  return {
    title: page.data.title,
    description: page.data.description,
    poster: page.data.poster ? {
      url: page.data.poster.url,
    } : null,
  };
}
