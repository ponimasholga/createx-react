import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'bg-white relative',
    name: 'text-xl font-bold',
    post: 'text-base mt-1 text-black-700',
    image: 'object-cover w-full h-full block',
    imageWrap: 'h-[340px] relative',
    wrap: 'rounded-sm overflow-hidden',
    body: 'text-center pt-4 px-4',
    social: 'absolute flex gap-3 justify-center items-center p-4 bottom-0 right-0 left-0 before:absolute before:top-0 before:right-0 before:bottom-0 before:left-0 before:bg-primary before:opacity-70 z-3 before:z-2',
    socialItem: 'z-4 relative block'
  }
});
