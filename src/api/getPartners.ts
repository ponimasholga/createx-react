import qs from 'qs';

export async function getPartners() {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const qs = require('qs');
  const query = qs.stringify(
    {
      fields: ['name'],
      populate: {
        logo: { fields: ['url'] }
      },
    },
    { encodeValuesOnly: true }
  );

  const response = await fetch(`${strapiUrl}/api/partners?${query}`);

  if (!response.ok) throw new Error('Failed to fetch partners');
  const json = await response.json();

  return json.data.map((item: any) => ({
    id: item.id,
    name: item.name,
    logo: item.logo ? {
      id: item.logo.id,
      url: `${strapiUrl}${item.logo.url}`,
    } : null,
  }));
}