
export async function getServices(locale: string) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  if (!strapiUrl) {
    throw new Error('Strapi URL is not defined in environment variables');
  }

  console.log('locale', locale)

  const response = await fetch(`${strapiUrl}/api/services?populate=*&locale=${locale}`);
  if (!response.ok) throw new Error('Failed to fetch core values');
  const json = await response.json();

  return json.data.map((item: any) => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
    description: item.description,
    poster: item.poster ? {
      id: item.poster.id,
      url: item.poster.url,
    } : null,
    icon: item.icon ? {
      id: item.icon.id,
      url: item.icon.url,
    } : null,
    icon_white: item.icon_white ? {
      id: item.icon_white.id,
      url: item.icon_white.url,
    } : null,
  }));
}