'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { UserSettings } from './UserSettings';

const meta: Meta<typeof UserSettings> = {
  title: 'lk/UserSettings',
  component: UserSettings,
};

export default meta;

type Story = StoryObj<typeof UserSettings>;

export const Default: Story = {
  args: {
  },
};
