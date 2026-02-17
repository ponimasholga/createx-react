import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'p-2 rounded-lg bg-primary transition-opacity hover:opacity-60 duration-200 cursor-pointer',
    icon: 'w-5 h-5 text-gray-700 dark:text-gray-300'
  }
});
