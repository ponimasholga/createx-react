import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'max-w-[320px] relative',
    item: 'mb-4',
    body: '',
    section: 'mb-4',
    sectionTitle: 'font-medium mb-3 text-sm uppercase tracking-wide',
    sectionContent: '',
    name: 'font-medium mb-2',
    checkboxList: 'max-h-32 overflow-y-auto space-y-1',
    switch: 'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none disabled:opacity-50',
    switchIcon: 'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
    switchLabel: 'text-lg',
    content: '',
    tags: '',
  }
});