import qs from 'qs';
import { HeroBannerAttributes } from '@/types/strapi';

export interface Page {
  banner_slides: HeroBannerAttributes[];
}

export async function getMainPage(): Promise<Page> {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const query = qs.stringify({
    populate: {
      banner_slides: {
        populate: ['poster']
      }
    },
  }, { encodeValuesOnly: true });

  const res = await fetch(`${strapiUrl}/api/main-page?${query}`);

  if (!res.ok) throw new Error("Failed to fetch main-page data");

  const page = await res.json();



  return {
    banner_slides: page.data.banner_slides
  };
}
