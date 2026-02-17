import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'w-71.25',
    title: 'text-xl font-bold text-center',
    description: 'text-black-700 text-base text-center mt-2',
    icon: 'm-auto mb-6'
  },
  variants: {
    variant: {
      light: {
        base: ''
      },
      dark: {
        title: 'text-white',
        description:  'text-white opacity-60'
      }
    }
  }
});
