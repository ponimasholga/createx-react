import qs from 'qs';
import { CommentType } from '@/types/comment';

export interface GetCommentsParams {
  contentId: string | number;
  contentVariant: 'news' | 'product';
  status?: 'approved' | 'pending' | 'rejected';
  populateAuthor?: boolean;
}

export async function getComments({
  contentId,
  contentVariant,
  status,
  populateAuthor = true
}: GetCommentsParams): Promise<CommentType[]> {
  
  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  //console.log("🔍 Запрос комментариев для:", { 
    //contentId: contentId.toString(), 
    //contentVariant,
    //status 
  //});

  const query = qs.stringify({
    filters: {
      content_id: { $eq: contentId.toString() },
      content_variant: { $eq: contentVariant },
      ...(status && { comment_status: { $eq: status } }),
    },
    populate: {
      author: {
        populate: ['avatar'],
      },
    },
    sort: ['createdAt:desc'],
  }, { encodeValuesOnly: true });

  const response = await fetch(`${strapiUrl}/api/comments?${query}`);

  if (!response.ok) throw new Error('Failed to fetch partners');
  const json = await response.json();
  
  //console.log("🔍 Основной json:", json);
  //console.log("- Статус:", response.status);
 // console.log("- Найдено комментариев:", json.data?.length || 0);
  
  //if (json.data && json.data.length > 0) {
  //  console.log("- Первый комментарий:", {
  //    id: json.data[0].id,
   //   content: json.data[0].content,
   //   author: json.data[0].author,
   //   hasAvatar: !!json.data[0].author?.avatar
   // });
 //}
  
  if (!response.ok) {
    throw new Error(`Ошибка ${response.status}: ${JSON.stringify(json)}`);
  }
  
  if (!json.data) {
    return [];
  }

 return json.data.map((item: any) => {
    const author = item.author;
      
    return {
      id: item.id,
      content: item.content,
      content_variant: item.content_variant,
      content_id: item.content_id,
      comment_status: item.comment_status,
      isEdited: item.isEdited || false,
      moderationReason: item.moderationReason,
      editedAt: item.editedAt,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      author: author ? {
        id: author.id,
        username: author.username,
        email: author.email,
        avatar: `${strapiUrl}${author.avatar?.url || author.avatar?.data?.url}`
      } : undefined,
      moderatedBy: item.moderatedBy ? {
        id: item.moderatedBy.id,
        username: item.moderatedBy.username
      } : undefined
    };
  });
}