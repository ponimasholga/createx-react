import qs from 'qs';

export async function getCoreValues() {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const qs = require('qs');
  const query = qs.stringify(
    {
      fields: ['title', 'description', 'position'],
      populate: {
        icon: { fields: ['url'] }
      },
    },
    { encodeValuesOnly: true }
  );

  const response = await fetch(`${strapiUrl}/api/our-values?${query}`);

  if (!response.ok) throw new Error('Failed to fetch our-values');
  const json = await response.json();

  return json.data.map((item: any) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    position: item.position,
    icon: item.icon ? {
      id: item.icon.id,
      url: `${strapiUrl}${item.icon.url}`,
    } : null,
  }));
}