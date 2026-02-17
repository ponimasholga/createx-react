'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { SettingsToggle } from './SettingsToggle';

const meta: Meta<typeof SettingsToggle> = {
  title: 'ui/kit/SettingsToggle',
  component: SettingsToggle,
};

export default meta;

type Story = StoryObj<typeof SettingsToggle>;

export const Default: Story = {
  args: {
  },
};
