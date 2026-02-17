'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { CopyToClipboard } from './CopyToClipboard';

const meta: Meta<typeof CopyToClipboard> = {
  title: 'ui/kit/CopyToClipboard',
  component: CopyToClipboard,
};

export default meta;

type Story = StoryObj<typeof CopyToClipboard>;

export const Default: Story = {
  args: {
    content: 'Текст'
  },
};