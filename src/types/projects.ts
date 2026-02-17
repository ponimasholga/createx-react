export interface ProjectDetailType {
  id: string;
  documentId: string;
  slug: string;
  title: string;
  description: string;
  attributes: ProjectAttributeType[];
  gallery: GalleryType[];
  layouts: LayoutType[];
}

export interface ProjectAttributeType {
  id: string;
  name: string;
  slug: string;
  value: string;
  unit: string;
  gallery: GalleryType[];
}

export interface LayoutType {
  id: string;
  label: string;
  image: {
    url: string;
  }
}

export interface GalleryType {
  url: string
}

export interface ProjectAttributeResponseType {
  id: string;
  name: string;
  __component: string;
  attribute_project: ProjectAttributeType;
  value: string;
}

export type ProjectPreviewType = {
  documentId: string;
  title: string;
  type: string;
  slug: string;
  preview_image: { url: string };
  project_type?: {
    id: number;
    label: string;
  };
};
