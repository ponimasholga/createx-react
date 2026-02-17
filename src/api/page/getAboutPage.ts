import { 
  AdvantageType, CoreValueType, TeamType
} from '@/types/strapi';

import { GET_ABOUT_PAGE_QUERY } from '@/api/queries/getAboutPage.query';

export async function getAboutPage(locale: string) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;
  try {
    const response = await fetch(`${strapiUrl}/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        query: GET_ABOUT_PAGE_QUERY,
        variables: {
          locale: locale || 'ru'
        }
      }),
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { data, errors } = await response.json();

    if (errors) {
      console.error('GraphQL errors:', errors);
      throw new Error('GraphQL query failed');
    }

    console.log('data !!!!!!!!!!!!!!!',data)

    return {
      bannerData: {
        title: data.aboutUs.title,
        description: data.aboutUs.description,
        poster: {
          url: `${strapiUrl}${data.aboutUs.poster?.url}`,
        }
      },
      quoteData: {
        text: data.aboutUs.quote.text,
        name: data.aboutUs.quote.name,
        post: data.aboutUs.quote.post,
        avatar: {
          url: data.aboutUs.quote.avatar.url,
        }
      },
      coreValuesData: data.ourValues.map((item: CoreValueType) => ({
        documentId: item.documentId,
        title: item.title,
        description: item.description,
        icon: {
          url: `${strapiUrl}${item.icon?.url}`,
        }
      })),
      teamsData: data.teams.map((item: TeamType) => ({
        documentId: item.documentId,
        name: item.name,
        post: item.post,
        photo: {
          url: `${strapiUrl}${item.photo?.url}`,
        },
        social_links: item.social_links,
      })),
      advantagesData: data.advantages.map((item: AdvantageType) => ({
        documentId: item.documentId,
        title: item.title,
        description: item.description,
        icon: {
          url: `${strapiUrl}${item.icon?.url}`,
        }
      })),
    };

  } catch (error) {
    console.error('Failed to fetch about page data:', error);
    return {
      bannerData: null
    };
  }
}