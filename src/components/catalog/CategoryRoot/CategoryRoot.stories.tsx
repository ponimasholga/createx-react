'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { CategoryRoot } from '../CategoryRoot/CategoryRoot';

const meta: Meta<typeof CategoryRoot> = {
  title: 'catalog/CategoryRoot',
  component: CategoryRoot,
};

export default meta;

type Story = StoryObj<typeof CategoryRoot>;

export const Default: Story = {
  args: {
    locale: 'ru',
    categoryRoot: {
      documentId: 'iuwieruiweur',
      title: 'Новогодние ёлки',
      url: '/',
      slug: '',
      image: {
        url: '/'
      },
      categories: [

      ]
    }
  },
};
  