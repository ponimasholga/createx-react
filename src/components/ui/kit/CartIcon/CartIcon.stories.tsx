'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { CartIcon } from './CartIcon';

const meta: Meta<typeof CartIcon> = {
  title: 'ui/kit/CartIcon',
  component: CartIcon,
};

export default meta;

type Story = StoryObj<typeof CartIcon>;

export const Default: Story = {
  args: {
  },
};
