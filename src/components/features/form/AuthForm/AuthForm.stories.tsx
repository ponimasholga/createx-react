'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { RegisterForm } from '../RegisterForm/RegisterForm';

const meta: Meta<typeof RegisterForm> = {
  title: 'features/form/RegisterForm',
  component: RegisterForm,
};

export default meta;

type Story = StoryObj<typeof RegisterForm>;

export const Default: Story = {
    args: {
    },
};
  