'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ComparisonCounter } from './ComparisonCounter';

const meta: Meta<typeof ComparisonCounter> = {
  title: 'ui/kit/ComparisonCounter',
  component: ComparisonCounter,
};

export default meta;

type Story = StoryObj<typeof ComparisonCounter>;

export const Default: Story = {
  args: {
  },
};
