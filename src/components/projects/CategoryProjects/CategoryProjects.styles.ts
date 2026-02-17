import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'container pt-30',
    list: 'grid grid-cols-3 gap-x-5 gap-y-10'
  }
});
