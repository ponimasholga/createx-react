'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Category } from '../Category/Category';

const meta: Meta<typeof Category> = {
  title: 'features/Category',
  component: Category,
};

export default meta;

type Story = StoryObj<typeof Category>;

export const Default: Story = {
  args: {
    category: {
      id: 1,
      title: 'Новогодние ёлки',
      slug: '/',
      image: {
        url: ''
      } 
    },
  },
};
  