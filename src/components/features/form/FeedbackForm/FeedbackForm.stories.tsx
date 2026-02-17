'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { FeedbackForm } from '../FeedbackForm/FeedbackForm';

const meta: Meta<typeof FeedbackForm> = {
  title: 'features/form/FeedbackForm',
  component: FeedbackForm,
};

export default meta;

type Story = StoryObj<typeof FeedbackForm>;

export const Default: Story = {
    args: {
      title: 'A quick way to discuss details'
    },
};
  