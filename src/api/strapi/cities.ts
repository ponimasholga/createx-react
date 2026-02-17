import qs from 'qs';
import { cityType } from '@/types/strapi';


export async function getAdvantages(locale: string) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const query = qs.stringify(
    {
      locale,
      fields: ['name', 'slug', 'isActive', 'isPopular', 'coords'],
    },
    { encodeValuesOnly: true }
  );

  const response = await fetch(`${strapiUrl}/api/cities?${query}`);

  if (!response.ok) throw new Error('Failed to fetch cities');
  const json = await response.json();

  return json.data.map((item: cityType) => ({
    documentId: item.documentId,
    name: item.name,
    slug: item.slug,
    isActive: item.isActive,
    isPopular: item.isPopular,
    coords: item.coords,
  }));
}