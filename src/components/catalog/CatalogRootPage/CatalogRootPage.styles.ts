import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'container pt-30 pb-30',
    list: ' grid grid-cols-6 gap-4',
    heading: 'heading-1 mb-10'
  }
});
