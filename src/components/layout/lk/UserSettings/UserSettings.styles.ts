import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: '',
    description: 'text-xl mb-8',
    subtitle: 'heading-3 mb-10',
    list: 'flex flex-col gap-5 bg-white pb-5 rounded-lg '
  },
});