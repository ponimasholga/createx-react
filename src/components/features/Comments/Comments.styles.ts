import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pb-30',
    wrap: 'container',
    heading: 'heading-2 mb-15',
    list: 'flex flex-col gap-15',
    item: 'flex gap-7.5'
  }
});
