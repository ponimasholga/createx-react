'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { SimilarProjects } from './SimilarProjects';

const meta: Meta<typeof SimilarProjects> = {
  title: 'sections/SimilarProjects',
  component: SimilarProjects,
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof SimilarProjects>;


export const Default: Story = {
  args: {
    projects: [
      {
        documentId: '1',
        title: 'Cubes Building',
        type: 'Business Centers',
        slug: '',
        preview_image: {
          url: '/public/image/slider/image.jpg'
        }
      },
      {
        documentId: '2',
        title: 'Cubes Building',
        type: 'Business Centers',
        slug: '',
        preview_image: {
          url: '/public/image/slider/image.jpg'
        }
      },
      {
        documentId: '3',
        title: 'Cubes Building',
        type: 'Business Centers',
        slug: '',
        preview_image: {
          id: 1,
          url: '/public/image/slider/image.jpg'
        }
      },
      {
        documentId: '4',
        title: 'Cubes Building',
        type: 'Business Centers',
        slug: '',
        preview_image: {
          id: 1,
          url: '/public/image/slider/image.jpg'
        }
      },
    ]
  },
};