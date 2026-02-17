import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pt-30 pb-30',
    wrap: 'container',
    heading: 'heading-s mt-8 flex gap-4 max-sm:flex-col sm:mt-10 sm:flex-row sm:gap-6 md:mt-15',
    list: 'flex justify-between',
    title: 'heading-2',
    description: 'description-text'
  },
  variants: {
    variant: {
      light: {
        base: ''
      },
      dark: {
        base: 'bg-black-900',
        title: 'text-white',
        description: 'text-white opacity-60',
      }
    }
  }
});
