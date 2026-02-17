import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: '',
    text: '',
    btn: 'flex items-center justify-between py-1 transition hover:text-primary cursor-pointer',
    icon: 'h-6 w-6',
    noStock: 'text-red font-bold flex items-center gap-2',
    noStockIcon: 'w-6 h-6',
    noStockWrap: 'flex items-center justify-between'
  }
});
