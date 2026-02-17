'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { LanguageSwitcher } from './LanguageSwitcher';

const meta: Meta<typeof LanguageSwitcher> = {
  title: 'ui/kit/LanguageSwitcher',
  component: LanguageSwitcher,
};

export default meta;

type Story = StoryObj<typeof LanguageSwitcher>;

export const Default: Story = {
  args: {
  },
};
