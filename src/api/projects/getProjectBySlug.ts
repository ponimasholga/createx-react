import qs from 'qs';
import { 
  ProjectDetailType, ProjectAttributeType, 
  ProjectAttributeResponseType, GalleryType, LayoutType 
} from '@/types/projects';

const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

export async function getProjectBySlug(projectSlug: string, locale:string): Promise<ProjectDetailType | null> {


  const query = qs.stringify(
    {
      locale,
      filters: { 
        slug: { $eq: projectSlug } 
      },
      fields: [
        'title',
        'description',
        'slug',
      ],
      populate: {
        gallery: { fields: ['url'] },
        layouts: {
          populate: '*'
        },
        attributes: {
          populate: '*',
        },
      },
    },
    
    { encodeValuesOnly: true }
  );
  

  const response = await fetch(`${strapiUrl}/api/projects?${query}`);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error('Failed to fetch project: ' + errorText);
  }
  const json = await response.json();
  const ProjectData = json.data?.[0];

  console.log('ProjectData detailPorjects', ProjectData, response, json)

  if (!ProjectData) return null;

  const gallery = ProjectData.gallery.map((image: GalleryType) => {
    return {
      url: `${strapiUrl}${image.url}`
    };
  })

  const layouts = ProjectData.layouts.map((layout: LayoutType) => {
    console.log('layout', layout)
    return {
      id: layout.id,
      image: {
        url: `${strapiUrl}${layout.image.url}`
      },
      label: layout.label
    };
  })

  const attributes = ProjectData.attributes?.map((attribute: ProjectAttributeResponseType) => {
    if ( attribute.__component !== 'special.project-attribute-value') {
      return null;
    }

    console.log('attrValue', attribute)
      const attr = attribute.attribute_project || {};

      return {
        id: attr.id,
        name: attr.name,
        slug: attr.slug,
        unit: attr.unit,
        value: attribute.value
      };
    })

  return {
    documentId: ProjectData.documentId,
    id: ProjectData.id,
    slug: ProjectData.slug,
    title: ProjectData.title,
    attributes,
    gallery,
    layouts,
    description: ProjectData.description,
  };
}