import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'shadow-[4px_4px_8px_0px_rgba(34,60,80,0.2)] bg-white block rounded-sm',
    title: 'text-xl font-bold text-center',
    wrap: 'rounded-sm overflow-hidden',
    body: 'px-6 py-6',
    info: 'flex gap-6 mt-3',
    type: 'text-black-700 text-center mt-1',
    image: 'object-cover w-full h-full',
    imageWrap: 'h-76.5',
  }
});
