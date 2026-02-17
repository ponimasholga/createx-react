import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: '',
    title: 'block text-primary font-bold mb-3',
    imageLink: 'flex w-20 h-20 mb-3',
    image: 'object-cover w-full h-full',
    list: 'flex flex-col gap-1'
  }
});
