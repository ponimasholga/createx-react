'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { FavoriteToggleButton } from './FavoriteToggleButton';

const meta: Meta<typeof FavoriteToggleButton> = {
  title: 'ui/kit/FavoriteToggleButton',
  component: FavoriteToggleButton,
};

export default meta;

type Story = StoryObj<typeof FavoriteToggleButton>;


export const Default: Story = {
  args: {
    productDocumentId: 'n8lijzlnh0k38ycoxmaerww4',
    isInitiallyFavorite: false,
    jwt: 'n8lijzlnh0k38ycoxmaerww4',
    locale: 'ru',
    size: 'md',
    isText: true,
  },
};