import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pb-20 pt-20 bg-black-900',
    wrap: 'container flex flex-col gap-15',
    description: 'text-[#787A80] text-sm mt-6',
    top: 'flex justify-between',
    body: 'flex items-start gap-26',
    subscribe: 'w-123.75',
    topLeft: 'w-123.75',
    contacts: '',
    contactsTitle: 'font-bold text-white mb-3',
    contactsItem: 'flex',
    contactsItemTitle: 'text-white block mr-1',
    contactsItemValue: 'opacity-60 text-white',
    contactsList: 'flex flex-col gap-1',
    copyright: 'text-white text-xs'
  }
});
