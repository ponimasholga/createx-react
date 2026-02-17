'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { SideMenu } from './SideMenu';

const meta: Meta<typeof SideMenu> = {
  title: 'ui/kit/SideMenu',
  component: SideMenu,
};

export default meta;

type Story = StoryObj<typeof SideMenu>;

export const Default: Story = {
  args: {
  },
};
