'use client';

import React from 'react';

import { CommentType } from '@/types/comment';

import { styles } from './CommentItem.styles';


export interface CommentItemProps {
  comment: CommentType;
  className?: string;
}

export function CommentItem({
  comment,
  className,
  }: CommentItemProps) {

  const slots = styles({});

  return (
    <div className={slots.base({className})}>
      <div className={slots.info()}>
        <div className={slots.author()}>
          { comment.author?.avatar && (
            <div></div>
          )}  
          { comment.author?.username && (
            <span>{comment.author?.username || 'Анонимный пользователь'}</span>
          )}  
        </div>
        <div className={slots.date()}>
          {comment.createdAt}
        </div>
      </div>
      <div className={slots.body()}>
        {comment.content}
      </div>
    </div>
  );
}
