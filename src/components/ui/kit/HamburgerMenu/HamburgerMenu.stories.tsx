'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { HamburgerMenu } from './HamburgerMenu';

const meta: Meta<typeof HamburgerMenu> = {
  title: 'ui/kit/HamburgerMenu',
  component: HamburgerMenu,
};

export default meta;

type Story = StoryObj<typeof HamburgerMenu>;

export const Default: Story = {
  args: {
  },
};
