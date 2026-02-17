import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    wrap: 'w-full',
    message: '',
    form: 'flex flex-col gap-12',
    messageSuccess: '',
    messageError: '',
    mainSection: 'flex gap-10',
    mainBlock: 'flex-grow flex flex-col gap-4',
    avatarSection: 'w-80 flex-none relative',
    avatarControl: 'absolute right-2 top-2 flex flex-col gap-2',
    avatarControlItem: 'bg-primary w-10 h-10 rounded-full flex items-center justify-center cursor-pointer',
    avatarImage: 'w-full h-full object-cover',
    fileInput: 'hidden',
    section: '',
    sectionTitle: 'heading-3 text-left',
    avatarWrap: 'w-full h-80 mb-4 rounded-sm overflow-hidden',
    container: 'relative flex-grow',
    header: '',
    title: '',
    loading: '',
    error: '',
    subtitle: '',
    actions: 'flex justify-end pb-3',
    actionsLink: 'text-sm hover:text-primary transition cursor-pointer',
    list: 'grid grid-cols-3 gap-4',
    empty: ''
  },
});