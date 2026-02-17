// tailwind-variants для адаптивных стилей кнопки
import { tv } from 'tailwind-variants';

export const button = tv({
  base: 'px-4 py-3 rounded uppercase font-bold border border-transparent transition duration-200 cursor-pointer',
  variants: {
    color: {
      primary: 'bg-primary text-white hover:bg-white hover:text-primary border-primary',
      secondary: 'bg-black-200 text-black-800 hover:bg-black-300',
    },
    size: {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'md',
  },
});
