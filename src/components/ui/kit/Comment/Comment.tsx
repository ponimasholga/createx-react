'use client';

import React from 'react';

import { CommentType } from '@/types/comment';

import { styles } from './Comment.styles';

export interface CommentProps {
  comment: CommentType;
  className?: string;
}

export function Comment({
  comment,
  className,
  }: CommentProps) {

  const slots = styles({});

  return (
    <div className={slots.base({className})}>
      <div className={slots.info()}>
        {comment.author && (
          <div className={slots.author()}>
            {comment.author.avatar && (
              <img
                src={comment.author.avatar}
                alt="Avatar"
                className="w-8 h-8 rounded-full mr-3"
              />
            )}
            <div className={slots.name()}>
              {comment.author?.username}
            </div>
          </div>
        )}
      </div>
      <div className={slots.body()}>
        {comment.content}
      </div>
    </div>
  );
}
