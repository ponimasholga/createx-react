import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pt-20 pb-20 bg-black-200',
    wrap: 'container',
    heading: 'heading-s mt-8 flex gap-4 max-sm:flex-col sm:mt-10 sm:flex-row sm:gap-6 md:mt-15',
    list: 'flex justify-between',
    title: 'heading-2',
    description: 'description-text',
    separator: 'w-0.5 h-[80%] bg-black-400 h-[220px]'
  }
});
