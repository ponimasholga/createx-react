'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Product } from './Product';

const meta: Meta<typeof Product> = {
  title: 'features/Product',
  component: Product,
};

export default meta;

type Story = StoryObj<typeof Product>;

export const Default: Story = {
    args: {
      items: [
        {
          id: 1,
          title: 'How to Build Climate Change-Resilient Infrastructure',
          text: 'Ipsum aliquet nisi, hendrerit rhoncus quam tortor, maecenas faucibus. Tincidunt aliquet sit vel, venenatis nulla. Integer bibendum turpis convallis...',
          news_category: { id:1, title: 'Industry News'},
          publishDate: 'June 24, 2020',
          image: {
            id: 1,
            url: ''
          } 
        },
        {
          id: 1,
          title: 'How to Build Climate Change-Resilient Infrastructure',
          text: 'Ipsum aliquet nisi, hendrerit rhoncus quam tortor, maecenas faucibus. Tincidunt aliquet sit vel, venenatis nulla. Integer bibendum turpis convallis...',
          news_category: { id:1, title: 'Industry News'},
          publishDate: 'June 24, 2020',
          image: {
            id: 1,
            url: ''
          }
        },
        {
          id: 1,
          title: 'How to Build Climate Change-Resilient Infrastructure',
          text: 'Ipsum aliquet nisi, hendrerit rhoncus quam tortor, maecenas faucibus. Tincidunt aliquet sit vel, venenatis nulla. Integer bibendum turpis convallis...',
          news_category: { id:1, title: 'Industry News'},
          publishDate: 'June 24, 2020',
          image: {
            id: 1,
            url: ''
          }
        },
        {
          id: 1,
          title: 'How to Build Climate Change-Resilient Infrastructure',
          text: 'Ipsum aliquet nisi, hendrerit rhoncus quam tortor, maecenas faucibus. Tincidunt aliquet sit vel, venenatis nulla. Integer bibendum turpis convallis...',
          news_category: { id:1, title: 'Industry News'},
          publishDate: 'June 24, 2020',
          image: {
            id: 1,
            url: ''
          }
        },
        {
          id: 1,
          title: 'How to Build Climate Change-Resilient Infrastructure',
          text: 'Ipsum aliquet nisi, hendrerit rhoncus quam tortor, maecenas faucibus. Tincidunt aliquet sit vel, venenatis nulla. Integer bibendum turpis convallis...',
          news_category: { id:1, title: 'Industry News'},
          publishDate: 'June 24, 2020',
          image: {
            id: 1,
            url: ''
          }
        },
        {
          id: 1,
          title: 'How to Build Climate Change-Resilient Infrastructure',
          text: 'Ipsum aliquet nisi, hendrerit rhoncus quam tortor, maecenas faucibus. Tincidunt aliquet sit vel, venenatis nulla. Integer bibendum turpis convallis...',
          news_category: { id:1, title: 'Industry News'},
          publishDate: 'June 24, 2020',
          image: {
            id: 1,
            url: ''
          }
        },
      ]
     },
};
  