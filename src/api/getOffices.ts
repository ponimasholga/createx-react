import qs from 'qs';

export async function getOffices() {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const qs = require('qs');
  const query = qs.stringify(
    {
      fields: ['title', 'address', 'map', 'phone', 'email', 'schedule']
    },
    { encodeValuesOnly: true }
  );

  const response = await fetch(`${strapiUrl}/api/offices?${query}`);

  if (!response.ok) throw new Error('Failed to fetch offices');
  
  const json = await response.json();

  return json.data.map((item: any) => ({
    id: item.id,
    title: item.title,
    map: item.map,
    address: item.address,
    phone: item.phone,
    email: item.email,
    schedule: item.phone,
  }));
}