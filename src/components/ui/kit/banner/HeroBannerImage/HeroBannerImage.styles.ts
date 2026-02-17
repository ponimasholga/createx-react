import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'bg-black-200 flex items-center h-150 relative overflow-hidden',
    wrap: 'container',
    title: 'heading-1',
    description: 'description mt-6 max-w-150 text-xl text-black-700',
    poster: 'w-auto max-h-full absolute right-0 top-0 bottom-0 h-full',
    body: 'relative z-3'
  }
});
