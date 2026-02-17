import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pb-30',
    arrow: 'group bg-white rounded-full hover:bg-primary w-12 h-12 duration-300 ease-in flex items-center justify-center cursor-pointer ',
    arrowPath: 'fill-black-800 group-hover:fill-white transition-colors duration-300',
    arrowWrap: 'flex gap-2 right-0 absolute left-0 z-4 top-1/2 -translate-y-1/2 justify-between pl-8 pr-8',
    slide: 'h-screen relative  before:absolute before:z-2 before:top-0 before:right-0 before:w-full before:h-full',
    poster: 'object-cover w-full h-full absolute top-0 right-0 left-0 bottom-0 z-1',
    slideWrap: 'container z-3 flex flex-col justify-center relative h-screen',
    title: 'text-white uppercase text-7xl leading-[1.3] font-bold  w-149',
    description: 'mt-6 text-white  w-149',
    btnWrap: 'flex gap-2 mt-15',
    dotsBlock: 'absolute bottom-30 z-3 container m-auto right-0 left-0',
    dotsItem: 'text-white font-bold text-[28px] w-44.5 mr-1 inline-block text-left pb-3 border-white border-b-2'
  },
  variants: {
    active: {
      true: {
        dotsItem: 'opacity-100'
      },
      false: {
        dotsItem: 'opacity-60'
      }
    }
  },
  defaultVariants: {
    active: false
  }
});
