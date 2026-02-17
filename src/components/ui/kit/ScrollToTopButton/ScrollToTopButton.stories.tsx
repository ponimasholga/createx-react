'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ScrollToTopButton } from './ScrollToTopButton';

const meta: Meta<typeof ScrollToTopButton> = {
  title: 'ui/kit/ScrollToTopButton',
  component: ScrollToTopButton,
};

export default meta;

type Story = StoryObj<typeof ScrollToTopButton>;

export const Default: Story = {
  args: {
  },
};
