import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pt-30 pb-30',
    heading: 'heading-1 mb-15 max-w-185',
    name: 'text-lg mt-6 font-bold',
    post: 'text-sm text-black-700 mt-1',
    text: 'text-black-800 text-base',
    wrap: 'container relative',
    item: '',
    slider: 'pt-4 pb-4 -mt-4 -mb-4',
    arrow: 'group rounded-full hover:bg-primary w-12 h-12 duration-300 ease-in flex items-center justify-center cursor-pointer',
    arrowPath: 'fill-black-800 group-hover:fill-white transition-colors duration-300',
    arrowWrap: 'flex gap-2 absolute right-0 top-0',
    info: 'flex justify-center items-center mt-21 gap-5 flex-col',
    infoText: 'text-[28px] font-bold',
  },
});
