import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'p-2 flex flex-col items-center justify-center shadow-md rounded-sm bg-black-200 h-[164px]',
    title: 'font-bold',
    image: 'mb-3'
  }
});
