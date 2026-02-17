import { 
  Comment, 
  CreateCommentInputType, 
  UpdateCommentInputType, 
  CommentFiltersType,
  CommentsResponseType,
  CommentResponseType 
} from '@/types/comment';

const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL || 'http://localhost:1337';

