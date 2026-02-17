import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex items-center gap-4 cursor-pointer',
    btn: 'flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors',
    btnIcon: 'w-4 h-4',
    textWrap: 'flex items-center gap-2',
    name: 'font-medium',
    info: 'text-gray-600',
    spinWrap: 'flex items-center gap-2 text-gray-500',
    spin: 'w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin'
  }
});
