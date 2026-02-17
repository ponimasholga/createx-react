'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { FavoritesIcon } from './FavoritesIcon';

const meta: Meta<typeof FavoritesIcon> = {
  title: 'ui/kit/FavoritesIcon',
  component: FavoritesIcon,
};

export default meta;

type Story = StoryObj<typeof FavoritesIcon>;

export const Default: Story = {
  args: {
    count: 5
  },
};
