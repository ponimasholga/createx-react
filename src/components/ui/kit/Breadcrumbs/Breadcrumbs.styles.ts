import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'mb-10',
    breadcrumbs: 'flex',
    item: '',
    separator: 'mx-2 text-sm text-black-600',
    breadcrumbsWrap: '',
    link: 'text-sm',
    text: 'text-sm text-black-600'
  },
});
