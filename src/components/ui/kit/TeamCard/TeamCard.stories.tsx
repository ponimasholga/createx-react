'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { TeamCard } from './TeamCard';

const meta: Meta<typeof TeamCard> = {
  title: 'ui/kit/TeamCard',
  component: TeamCard,
};

export default meta;

type Story = StoryObj<typeof TeamCard>;

export const Default: Story = {
  args: {
    item: {
      name: 'Courtney Alexander',
      post: 'CEO, Co-Founder',
      photo: {
        id: 1,
        url: ''
      },
      social_links: []
    },
  },
};
