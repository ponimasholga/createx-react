'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { FeedbackFormSection } from './FeedbackFormSection';

const meta: Meta<typeof FeedbackFormSection> = {
  title: 'sections/FeedbackFormSection',
  component: FeedbackFormSection,
};

export default meta;

type Story = StoryObj<typeof FeedbackFormSection>;

export const Default: Story = {
  args: {
  },
};
