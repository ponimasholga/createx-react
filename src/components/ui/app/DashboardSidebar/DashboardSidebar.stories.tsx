'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { DashboardSidebar } from './DashboardSidebar';

const meta: Meta<typeof DashboardSidebar> = {
  title: 'features/DashboardSidebar',
  component: DashboardSidebar,
};

export default meta;

type Story = StoryObj<typeof DashboardSidebar>;

export const Default: Story = {
  args: {
  },
};
  