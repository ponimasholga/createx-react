'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { DeliveryModal } from '../DeliveryModal/DeliveryModal';

const meta: Meta<typeof DeliveryModal> = {
  title: 'features/DeliveryModal',
  component: DeliveryModal,
};

export default meta;

type Story = StoryObj<typeof DeliveryModal>;

export const Default: Story = {
  args: {
  },
};
  