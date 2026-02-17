import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex mb-15 container gap-5',
    item: [
      'duration-200 ease-in w-[calc(100%/6)] cursor-pointer flex transition flex-col items-center justify-center',
      'bg-white justify-center p-2.5 text-black-600 font-bold',
      'shadow-[4px_4px_8px_0px_rgba(34,60,80,0.2)] rounded-sm',
      'hover:shadow-[6px_6px_12px_0px_rgba(34,60,80,0.3)] hover:translate-y-[-2px]'
    ]
  },
  variants: {
    active: {
      true: {
        item: [
          'bg-primary text-white',
        ],
      },
      false: {
        item: 'bg-white text-black-600',
      }
    },
    loading: {
      true: {
        item: 'opacity-50 cursor-not-allowed hover:translate-y-0 hover:shadow-[4px_4px_8px_0px_rgba(34,60,80,0.2)]'
      }
    }
  },
  defaultVariants: {
    active: false,
    loading: false
  }
});