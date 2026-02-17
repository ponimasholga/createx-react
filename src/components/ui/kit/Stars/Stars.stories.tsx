'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Stars } from './Stars';

const meta: Meta<typeof Stars> = {
  title: 'ui/kit/Stars',
  component: Stars,
};

export default meta;

type Story = StoryObj<typeof Stars>;

export const Default: Story = {
  args: {
    rating: 2,
    size: 24,
  },
};
