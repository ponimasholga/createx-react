
export async function getFilterItems() {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const response = await fetch(`${strapiUrl}/api/project-types?populate=*`);
  if (!response.ok) throw new Error('Failed to fetch core values');
  const json = await response.json();
  
  return json.data.map((item: any) => ({
    id: item.id,
    label: item.label,
    icon_white: item.icon_white ? {
      id: item.icon_white.id,
      url: item.icon_white.url,
    } : null,
    icon_default: item.icon_default ? {
      id: item.icon_default.id,
      url: item.icon_default.url,
    } : null,
  }));
}