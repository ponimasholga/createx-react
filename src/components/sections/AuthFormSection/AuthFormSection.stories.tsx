'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { AuthFormSection } from './AuthFormSection';

const meta: Meta<typeof AuthFormSection> = {
  title: 'sections/AuthFormSection',
  component: AuthFormSection,
};

export default meta;

type Story = StoryObj<typeof AuthFormSection>;

export const Default: Story = {
  args: {
  },
};
