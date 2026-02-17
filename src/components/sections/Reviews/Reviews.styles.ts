import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pt-20  bg-black-200',
    body: 'w-160',
    heading: 'heading-1 mb-15',
    avatarWrap: 'mb-6 rounded-full',
    avatar: '',
    name: 'text-lg mt-6 font-bold',
    post: 'text-sm text-black-700 mt-1',
    text: 'text-black-800 text-base',
    wrap: 'container flex justify-between',
    item: '',
    banner: 'w-123.75 -mb-15 relative z-2 rounded-sm overflow-hidden',
    arrow: 'group rounded-full hover:bg-primary w-12 h-12 duration-300 ease-in flex items-center justify-center cursor-pointer',
    arrowPath: 'fill-black-800 group-hover:fill-white transition-colors duration-300',
    arrowWrap: 'flex justify-end'
  },
});
