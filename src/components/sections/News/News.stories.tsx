'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { News } from './News';

const meta: Meta<typeof News> = {
  title: 'sections/News',
  component: News,
};

export default meta;

type Story = StoryObj<typeof News>;

export const Default: Story = {
  args: {
    item: {
      title: 'Quality',
    }
  },
};
