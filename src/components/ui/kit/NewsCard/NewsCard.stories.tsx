'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { NewsCard } from './NewsCard';

const meta: Meta<typeof NewsCard> = {
  title: 'ui/kit/NewsCard',
  component: NewsCard,
};

export default meta;

type Story = StoryObj<typeof NewsCard>;

export const Default: Story = {
  args: {
    item: {
      id: 1,
      slug: '',
      title: 'How to Build Climate Change-Resilient Infrastructure',
      text: 'Ipsum aliquet nisi, hendrerit rhoncus quam tortor, maecenas faucibus. Tincidunt aliquet sit vel, venenatis nulla. Integer bibendum turpis convallis...',
      news_category: { id:1, title: 'Industry News'},
      publishDate: 'June 24, 2020',
      image: {
        id: 1,
        url: ''
      },
      comments: [
        {
          id: 8,
          name: 'Devon Lane',
          date: '2025-10-01',
          message: 'Phasellus varius faucibus ultrices odio in. Massa neque dictum natoque ornare rutrum malesuada et phasellus. Viverra natoque nulla cras vel nisl proin senectus. Tortor sed eleifend ante tristique felis sed urna aliquet. Suspendisse fames egestas sed duis purus diam et.'
        },
        {
          id: 9,
          name: 'Devon Lane',
          date: '2025-10-28',
          message: 'Phasellus varius faucibus ultrices odio in. Massa neque dictum natoque ornare rutrum malesuada et phasellus. Viverra natoque nulla cras vel nisl proin senectus. Tortor sed eleifend ante tristique felis sed urna aliquet. Suspendisse fames egestas sed duis purus diam et.'
        }
      ]
    }
  },
};
