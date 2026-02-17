'use client';

import React from 'react';
import { styles } from './Comments.styles';
import { Comment } from '@/components/ui/kit/Comment/Comment';
import { CommentType } from '@/types/comment'

export interface CommentsProps {
  items: CommentType[],
  showModerationStatus?: boolean;
  className: string;
}

export function Comments({
    items,
    showModerationStatus = false,
    className
  }: CommentsProps) {

  const slots = styles();

  console.log("id before filter", items);

  const approvedComments = items.filter(comment => 
    comment.comment_status === 'approved'
  );
  
  const pendingComments = items.filter(comment => 
    comment.comment_status === 'pending'
  );

  const displayedComments = showModerationStatus ? items : approvedComments;

  return (
    <section className={slots.base({className})}>
      <div className={slots.wrap()}>
        <h2 className={slots.heading()}>
          Комментарии ({approvedComments.length})
          {pendingComments.length > 0 && (
            <span className="ml-2 text-sm font-normal text-amber-600">
              + {pendingComments.length} на модерации
            </span>
          )}
        </h2>
          <div className={slots.list()}>
            {items.map((item, index) => (
              <Comment
                className={slots.item()}
                key={index}
                comment={item}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
