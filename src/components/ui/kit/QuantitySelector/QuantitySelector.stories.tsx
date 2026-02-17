'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { QuantitySelector } from './QuantitySelector';

const meta: Meta<typeof QuantitySelector> = {
  title: 'ui/kit/QuantitySelector',
  component: QuantitySelector,
};

export default meta;

type Story = StoryObj<typeof QuantitySelector>;

export const Default: Story = {
  args: {
  },
};
