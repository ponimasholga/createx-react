import qs from 'qs';

export async function getTeam() {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const qs = require('qs');
  const query = qs.stringify(
    {
      fields: ['name', 'post'],
      populate: {
        photo: { fields: ['url'] },
        social_links: { fields: ['url', 'type'] },
      },
    },
    { encodeValuesOnly: true }
  );

  const response = await fetch(`${strapiUrl}/api/teams?${query}`);

  if (!response.ok) throw new Error('Failed to fetch core values');
  const json = await response.json();



  return json.data.map((item: any) => ({
    id: item.id,
    name: item.name,
    post: item.post,
    photo: item.photo
    ? {
        id: item.photo.id,
        url: item.photo.url,
      }
    : null,
    social_links: Array.isArray(item.social_links)
    ? item.social_links.map((link: any) => ({
        id: link.id,
        url: link.url,
        type: link.type,
      }))
    : [],
  }));
}