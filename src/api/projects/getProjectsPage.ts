import qs from 'qs';
import { ReviewAttributes, ImageType } from '@/types/strapi';

export interface Page {
  title: string;
  description: string;
  poster: ImageType | null;
  reviews: ReviewAttributes[]
}

export async function getProjectsPage(): Promise<Page> {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const query = qs.stringify({
    populate: {
      poster: true,
      reviews: {
        populate: ['avatar'],
      },
    },
  }, { encodeValuesOnly: true });

  const res = await fetch(`${strapiUrl}/api/project-page?${query}`);

  if (!res.ok) throw new Error("Failed to fetch project-page data");

  const page = await res.json();

  return {
    title: page.data.title,
    description: page.data.description,
    poster: page.data.poster ? {
      id: page.data.poster.id,
      url: page.data.poster.url,
    } : null,
    reviews: page.data.reviews,
  };
}