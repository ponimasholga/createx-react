import qs from 'qs';
import { ProjectPreviewType } from '@/types/projects';

export async function getProjectsByCategory(
  locale: string, 
  categorySlug: string
): Promise<ProjectPreviewType[] | null> {
  const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL; 

  const query = qs.stringify(
    {
      filters: { 
        project_type: {
          slug: { $eq: categorySlug }
        }
      },
      populate: {
        gallery: {
          populate: ['image']
        },
        characteristics: true,
        project_type: true,
        preview_image: true,
      },
      locale: locale,
    },
    { encodeValuesOnly: true }
  );
  
  const response = await fetch(`${STRAPI_URL}/api/projects?${query}`);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error('Failed to fetch projects: ' + errorText);
  }
  
  const json = await response.json();
  const items = json.data || [];

  console.log("items !!!!", items, locale, categorySlug);

  if (!items || items.length === 0) return null;

  const projects = items.map((item: ProjectPreviewType): ProjectPreviewType => {

    return {
      documentId: item.documentId,
      slug: item.slug,
      title: item.title,
      type: item.type,
      preview_image: {
        url: `${STRAPI_URL}${item.preview_image?.url}`,
      }
    };
  });

  return projects;
}