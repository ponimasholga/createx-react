import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'relative px-10',
    arrowRight: 'right-0 top-40 bg-white absolute group rounded-full hover:bg-primary w-12 h-12 duration-300 ease-in flex items-center justify-center cursor-pointer',
    arrowPath: 'fill-black-800 group-hover:fill-white transition-colors duration-300',
    arrowLeft: 'left-0 top-40 bg-white absolute group rounded-full hover:bg-primary w-12 h-12 duration-300 ease-in flex items-center justify-center cursor-pointer',
  }
});