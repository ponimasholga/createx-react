import qs from 'qs';

export async function getAdvantages() {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const query = qs.stringify(
    {
      fields: ['title', 'description'],
      populate: {
        icon: { fields: ['url'] }
      },
    },
    { encodeValuesOnly: true }
  );

  const response = await fetch(`${strapiUrl}/api/advantages?${query}`);

  if (!response.ok) throw new Error('Failed to fetch advantages');
  const json = await response.json();

  return json.data.map((item: any) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    icon: item.icon ? {
      id: item.icon.id,
      url: `${strapiUrl}${item.icon.url}`,
    } : null,
  }));
}