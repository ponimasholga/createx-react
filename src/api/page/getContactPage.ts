import { GET_CONTACT_PAGE_QUERY } from '@/api/queries/getContactPage.query';

export interface Office {
  id: number;
  title: string;
  address: string;
  map: string;
  phone: string;
  email: string;
  schedule: string;
}

export interface ContactPage {
  title: string;
  description: string;
  banner: { id: number; url: string } | null;
  offices: Office[];
}

export async function getContactPage(locale: string = 'ru') {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;
  try {
    const response = await fetch(`${strapiUrl}/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        query: GET_CONTACT_PAGE_QUERY,
        variables: { locale: locale }
      }),
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { data, errors } = await response.json();

    console.log('data CONTACTPAge', data)

    if (errors) {
      console.error('GraphQL errors:', errors);
      throw new Error('GraphQL query failed');
    }

    return {
      title: data.contactPage.title,
      description: data.contactPage.description,
      banner: data.contactPage.banner ? {
        url: `${strapiUrl}${data.contactPage.banner.url}`
      } : null,
      offices: data.offices.map((office: Office) => ({
        id: office.id,
        title: office.title,
        map: office.map,
        address: office.address,
        phone: office.phone,
        email: office.email,
        schedule: office.schedule,
      }))
    };

  } catch (error) {
    console.error('Failed to fetch home page data:', error);
    return {
      title: 'Контакты',
      description: 'Свяжитесь с нами',
      banner: null,
      offices: []
    };
  }
}