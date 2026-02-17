'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ComparisonButton } from './ComparisonButton';

const meta: Meta<typeof ComparisonButton> = {
  title: 'ui/kit/ComparisonButton',
  component: ComparisonButton,
};

export default meta;

type Story = StoryObj<typeof ComparisonButton>;

export const Default: Story = {
  args: {
  },
};
