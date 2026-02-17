import { 
  HeroBannerAttributes, ProjectPreviewType, NewsType, 
  ServicePreviewAttributes, FactType, CoreValueType
} from '@/types/strapi';
import { GET_HOMEPAGE_QUERY } from '@/api/queries/getHomePage.query';
import { comment } from 'postcss';

export async function getHomePage(locale: string) {
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;
  try {
    const response = await fetch(`${strapiUrl}/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        query: GET_HOMEPAGE_QUERY,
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
      bannerData: data.mainPage.banner_slides.map((item: HeroBannerAttributes) => ({
        title: item.title,
        description: item.description,
        poster: item.poster
      })),
      coreValuesData: data.mainPage.our_core_values.map((item: CoreValueType) => ({
        label: item.label,
        description: item.description,
        icon: item.icon ? {
          url: `${strapiUrl}${item.icon.url}`,
        } : null,
      })),
      servicesData: data.services.map((item: ServicePreviewAttributes) => ({
        title: item.title,
        slug: item.slug,
        icon: {
          url: `${strapiUrl}${item.icon.url}`,
        },
        icon_white: {
          url: `${strapiUrl}${item.icon_white.url}`,
        },    
        poster: {
          url: `${strapiUrl}${item.poster.url}`,
        },
      })),
      factsData: data.facts.map((item: FactType) => ({
        documentId: item.documentId,
        title: item.title,
        color: item.color,
        fullValue: item.fullValue,
        value: item.value,
        symbol: item.symbol,
      })),
      newsData: data.news.map((item: NewsType) => ({
        documentId: item.documentId,
        title: item.title,
        slug: item.slug,
        text: item.text,
        poster: item.image,
        publishDate: item.publishDate,
        news_category: {
          documentId: item.news_category.documentId,
          title: item.news_category.title
        },
      })),
      similarProjectsData: data.projects.map((item: ProjectPreviewType) => ({
        documentId: item.documentId,
        title: item.title,
        type: item.type,
        slug: item.slug,
        preview_image: {
          url: `${strapiUrl}${item.preview_image?.url}`,
        },
        project_type: item.project_type
      })),
      videoData: data.mainPage.video_block ? {
        autoplay: data.mainPage.video_block?.autoplay || false,
        title: data.mainPage.video_block?.title || '',
        description: data.mainPage.video_block?.description || '',        
        src: {
          url: `${strapiUrl}${data.mainPage.video_block.src?.url}`,
        },
        controls: data.mainPage.video_block?.controls,
        poster: {
          url: `${strapiUrl}${data.mainPage.video_block.poster.url}`,
        },
      } : null,
    };

  } catch (error) {
    console.error('Failed to fetch home page data:', error);
    return {
      bannerData: [],
      newsData: [],
      similarProjectsData: [],
      coreValuesData: [],
      videoData: null,
      servicesData: [],
      factsData: [],
    };
  }
}
