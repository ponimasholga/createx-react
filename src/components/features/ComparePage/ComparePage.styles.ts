import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'container pt-30 pb-30',
    heading: 'heading-1 mb-8',
    top: 'flex items-center justify-between mb-7',
    deleteAll: 'font-bold text-primary cursor-pointer',
    list: 'flex gap-4',
    differencesToggle: '',
    productsGrid: '',
    empty: '',
    emptyTitle: '',
    emptyText: '',
    emptyButton: '',
    loading: ''
  }
});