export interface Information {
  phone: string;
  email: string;
  address: string;
  description: string;
}
    
export async function getInformation(locale: string): Promise<Information> {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;
  const res = await fetch(`${strapiUrl}/api/information?locale=${locale}`);
  if (!res.ok) throw new Error("Failed to fetch contacts");

  const item = await res.json();

  return {
    phone: item.data.phone,
    email: item.data.email,
    address: item.data.address,
    description: item.data.description,
  };
}
    