'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { CompareItem } from './CompareItem';

const meta: Meta<typeof CompareItem> = {
  title: 'features/CompareItem',
  component: CompareItem,
};

export default meta;

type Story = StoryObj<typeof CompareItem>;

export const Default: Story = {
  args: {
    item: {
      documentId: 'asdasd',
      title: 'Плед Inspire Flandria 200x220 см микрофибра цвет серо-коричневый Fossil 3',
      article: '123123',
      price: 1704,
      slug: ''
    }
  },
};
  