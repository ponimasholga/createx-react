'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ForgotPasswordForm } from '../ForgotPasswordForm/ForgotPasswordForm';

const meta: Meta<typeof ForgotPasswordForm> = {
  title: 'features/form/ForgotPasswordForm',
  component: ForgotPasswordForm,
};

export default meta;

type Story = StoryObj<typeof ForgotPasswordForm>;

export const Default: Story = {
    args: {
    },
};
  