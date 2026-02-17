'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { AuthForm } from '../AuthForm/AuthForm';

const meta: Meta<typeof AuthForm> = {
  title: 'features/form/AuthForm',
  component: AuthForm,
};

export default meta;

type Story = StoryObj<typeof AuthForm>;

export const Default: Story = {
    args: {
    },
};
  