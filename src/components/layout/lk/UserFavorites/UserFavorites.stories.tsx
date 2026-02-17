'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { UserFavorites } from './UserFavorites';

const meta: Meta<typeof UserFavorites> = {
  title: 'lk/UserFavorites',
  component: UserFavorites,
};

export default meta;

type Story = StoryObj<typeof UserFavorites>;

export const Default: Story = {
  args: {
  },
};
