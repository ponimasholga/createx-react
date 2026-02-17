import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    wrap: 'flex gap-6',
    aside: 'w-70 flex-none',
    main: 'flex-grow',
    top: 'flex justify-between items-center mb-8 pb-4 border-b border-gray-200',
    toggle: 'flex gap-1',
    gridButton: 'p-3 rounded-lg cursor-pointer transition-all duration-200 flex items-center justify-center cursor-pointer',
    listButton: 'p-3 rounded-lg cursor-pointer transition-all duration-200 flex items-center justify-center cursor-pointer',
    list: 'gap-6',

    tagsWrap: 'mb-6 p-4 bg-gray-50 rounded-xl flex items-center justify-between',
    tagsLine: 'flex gap-2',

    reset: 'link-primary-full cursor-pointer text-sm',

    count: 'text-sm text-gray-700 font-semibold'
  },
  variants: {
    viewMode: {
      grid: {
        list: 'grid grid-cols-4 gap-3'
      },
      list: {
        list: 'flex flex-col space-y-4'
      }
    },
    active: {
      true: {
        gridButton: 'bg-primary text-white shadow-lg scale-105 ring-2 ring-primary ring-opacity-50',
        listButton: 'bg-primary text-white shadow-lg scale-105 ring-2 ring-primary ring-opacity-50'
      },
      false: {
        gridButton: 'bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 hover:shadow-md',
        listButton: 'bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 hover:shadow-md'
      }
    }
  },
  defaultVariants: {
    viewMode: 'grid',
    active: false
  }
});
