import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pb-54',
    heading: 'heading-2 mb-15 text-left',
    body: 'flex justify-between',
    aside: 'flex flex-col gap-2.5 relative before:w-0.5 before:h-full before:bg-black-600 before:opacity-50 before:absolute before:z-3 before:left-0',
    date: 'text-[28px] cursor-pointer duration-300 ease-in font-bold relative before:bg-black-200 before:top-3 before:z-3 before:-left-0 before:absolute before:w-2 before:h-4 pl-10 after:absolute after:w-2 after:h-2 after:top-4 after:z-3 after:-left-[3px] after:rounded-full after:duration-300 after:ease-in',
    container: 'container',
    gallery: '',
    galleryItem: '',
    image: 'object-cover w-full h-full',
    imageWrap: 'w-202.5 h-122.5 rounded-sm overflow-hidden',
    label: 'mt-9 text-black-800',
    galleryWrap: 'w-202.5 relative',
    arrow: 'group rounded-full  hover:bg-primary w-12 h-12 duration-300 ease-in flex items-center justify-center cursor-pointer',
    arrowPath: 'fill-black-800 group-hover:fill-white transition-colors duration-300',
    arrowWrap: 'flex justify-end -top-28 absolute right-0'
  },
  variants: {
    active: {
      true: {
        date: 'text-primary after:bg-primary'
      },
      false: {
        date: 'text-gray-600 hover:text-gray-800 after:bg-black-600'
      }
    }
  },
  defaultVariants: {
    active: false
  }
});
