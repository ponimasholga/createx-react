'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ReviewStars } from './ReviewStars';

const meta: Meta<typeof ReviewStars> = {
  title: 'UI/ReviewStars',
  component: ReviewStars,
  tags: ['autodocs'],
  argTypes: {
  },
};

export default meta;

type Story = StoryObj<typeof ReviewStars>;

export const Primary: Story = {
  args: {
    size: 24,
    rating: 0,
    onRatingChange: {
      action: 'onRatingChange',
    },
  },
};