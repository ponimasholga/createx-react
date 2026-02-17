import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex flex-col p-0 m-0 mb-4 gap-1',
    item: 'flex items-start gap-3',
    icon: 'mt-1'
  },
});
