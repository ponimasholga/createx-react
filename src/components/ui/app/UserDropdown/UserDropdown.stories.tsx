'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { UserDropdown } from './UserDropdown';

const meta: Meta<typeof UserDropdown> = {
  title: 'features/UserDropdown',
  component: UserDropdown,
};

export default meta;

type Story = StoryObj<typeof UserDropdown>;

export const Default: Story = {
  args: {
  },
};
  