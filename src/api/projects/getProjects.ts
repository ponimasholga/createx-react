import { ProjectPreviewType } from '@/types/strapi';

const INITIAL_LOAD_COUNT = 12;    // Первая загрузка
const LOAD_MORE_COUNT = 9;        // По кнопке "Загрузить еще"
const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL; 

export async function getProjects() {

  const response = await fetch(`${STRAPI_URL}/api/projects?populate=*`);
  if (!response.ok) throw new Error('Failed to fetch core values');
  const json = await response.json();
  
  return json.data.map((item: any) => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
    type: item.type,
    category: item.category,
    preview_image: item.preview_image ? {
      id: item.preview_image.id,
      src: `${STRAPI_URL}${item.preview_image?.url}`,
    } : null,
  }));
}

export async function getInitialProjects(limit: number = INITIAL_LOAD_COUNT): Promise<{
  projects: ProjectPreviewType[];
  totalCount: number;
}> {
  const response = await fetch(
    `${STRAPI_URL}/api/projects?populate=*&pagination[limit]=${limit}&sort[0]=createdAt:desc`
  );

  if (!response.ok) throw new Error('Failed to fetch core values');
  const json = await response.json();
  return {
    projects: json.data.map(transformProject),
    totalCount: json.meta.pagination.total
  };
}

function transformProject(item: ProjectPreviewType): ProjectPreviewType {
  return {
    documentId: item.documentId,
    slug: item.slug,
    title: item.title,
    type: item.type,
    project_type: item.project_type ? {
      id: item.project_type.id,
      label: item.project_type.label,
    } : undefined,
    preview_image: {
      url: `${STRAPI_URL}${item.preview_image?.url}`,
    },
  };
}