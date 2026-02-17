import { 
  ProjectType
} from '@/types/projects';

import { GET_PROJECT_PAGE_QUERY } from '@/api/queries/getProjectPage';

export async function getProjectsPage(locale: string) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  try {
    const response = await fetch(`${strapiUrl}/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        query: GET_PROJECT_PAGE_QUERY,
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

    return {
      bannerData: { 
        title: data.projectPage?.title || '',
        description: data.projectPage?.description || '', 
        poster: {
          url: `${strapiUrl}${data.projectPage.poster.url}`
        },
        reviews: data.projectPage?.reviews 
      },
      projectsTypeData: data.projectTypes.map((item: ProjectType) => ({
        documentId: item.documentId,
        title: item.title,
        slug: item.slug,
        poster: {
          url: `${strapiUrl}${item.poster?.url}`,
        },
      })),
      reviewsData: data.projectPage?.reviews.map((item: any) => ({
        name: item.name,
        post: item.post,
        type: item.type,
        description: item.description,
        avatar: item.avatar,
      })) || [],
    };
  } catch (error) {
    console.error('Failed to fetch projects page data:', error);
    return {
      bannerData: null,
      reviews: [],
    };
  }
}