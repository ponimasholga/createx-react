// types/comment.ts
export type CommentVariants = 'comment' | 'review';
export type ContentVariants = 'news' | 'product';
export type CommentStatus = 'pending' | 'approved' | 'rejected';

export interface CommentAuthor {
  id: number;
  username: string;
  email: string;
  avatar?: string;
  jwtToken?: string;
}

export interface CommentImage {
  id: number;
  url: string;
  name: string;
  size: number;
  file?: File;
}

export interface Comment {
  id: number;
  documentId?: string;
  content: string;
  comment_status: CommentStatus;
  moderationReason?: string;
  editedAt?: string;
  content_variant: ContentVariants; // 'news' | 'product'
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  content_id: string;
  
  type?: CommentVariants;           // 'comment' | 'review' - новое!
  rating?: number;              // 1-5 ★ - только для отзывов
  isEdited?: boolean;           // Редактировался ли
  verifiedPurchase?: boolean;   // Проверенная покупка
  helpfulCount?: number;        // Полезность
  
  // Связи (пока нет в Strapi, но можем добавить или хранить ID)
  author?: CommentAuthor;       // Автор комментария
  authorId?: number;            // ID автора (для связи)
  images?: CommentImage[];      // Изображения
  moderatedBy?: CommentAuthor;  // Модератор
}

export interface StrapiCommentCreate {
  content: string;
  content_variant: ContentVariants;
  content_id: string;
  comment_status: CommentStatus;
  type?: CommentVariants;
  rating?: number;
  authorId?: number;
  isEdited?: boolean;
  verifiedPurchase?: boolean;
}

export interface CommentFormData {
  content: string;
  rating?: number;
  images?: File[];
}