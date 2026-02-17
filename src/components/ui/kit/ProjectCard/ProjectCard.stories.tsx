'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ProjectCard } from './ProjectCard';

const meta: Meta<typeof ProjectCard> = {
  title: 'ui/kit/ProjectCard',
  component: ProjectCard,
};

export default meta;

type Story = StoryObj<typeof ProjectCard>;

export const Default: Story = {
  args: {
    item: {
      title: 'Cubes Building',
      type: 'Business Centers',
      slug: '',
      preview_image: {
        id: 1,
        url: '/public/image/slider/image.jpg'
      }
    }
  },
};
