import { GET_SERVICE_DETAIL_PAGE_QUERY } from '@/api/queries/getServiceDetailPage.query';

export async function getServicesBySlug(locale: string, slug: string) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  try {
    const response = await fetch(`${strapiUrl}/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        query: GET_SERVICE_DETAIL_PAGE_QUERY,
        variables: {
          locale: locale || 'ru',
          slug: slug,
        }
      }),
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      console.error('HTTP Error:', response.status, response.statusText);
      return {
        bannerData: null,
        howsData: [],
      };
    }

    const result = await response.json();
    const { data, errors } = result;

    if (errors && !data) {
      console.error('GraphQL errors with no data:', errors);
      return {
        bannerData: null,
        howsData: [],
      };
    }

    const service = data?.services?.[0];
    
    if (!service) {
      console.warn(`Service with slug "${slug}" not found`);
      return {
        bannerData: null,
        howsData: [],
      };
    }

    return {
      bannerData: { 
        title: service?.title || '',
        page_description: service?.page_description || '', 
        poster: {
          url: service?.poster_detail_page?.url 
            ? `${strapiUrl}${service.poster_detail_page.url}`
            : ''
        },
      },
      howsData: errors ? [] : (service?.hows || []),
    };

  } catch (error) {
    console.error('Failed to fetch service detail page data:', error);
    return {
      bannerData: null,
      howsData: [],
    };
  }
}