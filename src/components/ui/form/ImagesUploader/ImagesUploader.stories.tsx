'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ImagesUploader } from './ImagesUploader';

const meta: Meta<typeof ImagesUploader> = {
  title: 'UI/form/ImagesUploader',
  component: ImagesUploader,
  tags: ['autodocs'],
  argTypes: {
  },
};

export default meta;

type Story = StoryObj<typeof ImagesUploader>;

export const Primary: Story = {
  args: {
    label: 'Ваше имя'
  },
};