import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pb-30',
    wrap: 'container',
    heading: 'heading-s mt-8 flex gap-4 max-sm:flex-col sm:mt-10 sm:flex-row sm:gap-6 md:mt-15',
    list: 'flex justify-between flex-wrap gap-7.5',
    item: 'w-[calc(33.3%-30px)]'
  }
});
