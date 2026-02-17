import { CommentType, CommentAuthor, CommentStatus } from '@/types/comment';

export interface StrapiCommentResponse {
  id: number;
  content: string;
  content_variant: string;
  content_id: string;
  comment_status: string;
  status: string;
  isEdited: boolean;
  moderationReason?: string;
  editedAt?: string;
  createdAt: string;
  updatedAt: string;

  author?: {
    id: number;
    username: string;
    email: string;
    avatar?: {
      url: string;
    };
  };

  moderatedBy?: {
    id: number;
    username: string;
  } | null;
}

export function commentFactory(strapiComment: StrapiCommentResponse): CommentType {
  const { 
    id, 
    author, 
    moderatedBy, 
    content_variant,
    content_id,
    comment_status,
    ...rest 
  } = strapiComment;

  // Трансформируем автора
  const commentAuthor: CommentAuthor | undefined = author ? {
    id: author.id,
    username: author.username,
    email: author.email,
    avatar: author.avatar?.url,
  } : undefined;

  // Трансформируем модератора
  const commentModerator: CommentAuthor | undefined = moderatedBy ? {
    id: moderatedBy.id,
    username: moderatedBy.username,
    email: '',
  } : undefined;
  
  return {
    id,
    ...rest,
    content_variant: content_variant as 'news' | 'product',
    contentId: content_id,
    status: rest.status as CommentStatus,
    author: commentAuthor,
    moderatedBy: commentModerator,
  };
}

export function commentsFactory(strapiResponse: any): Comment[] {
  if (!strapiResponse?.data) return [];
  
  const dataArray = Array.isArray(strapiResponse.data) 
    ? strapiResponse.data 
    : [strapiResponse.data];
  
  return dataArray.map((item: StrapiCommentResponse) => 
    commentFactory(item)
  );
}