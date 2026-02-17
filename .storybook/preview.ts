import type { Preview } from '@storybook/nextjs-vite';
import { withNextIntl } from './decorators/withNextIntl';
import '../src/styles/globals.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo'
    },
    nextjs: {
      appDirectory: true,
    },
  },
  globalTypes: {
    locale: {
      name: 'Locale',
      description: 'Internationalization locale',
      defaultValue: 'en',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'ru', title: 'Russian' },
          // добавьте другие языки по необходимости
        ],
      },
    },
  },
  decorators: [withNextIntl],
};

export default preview;