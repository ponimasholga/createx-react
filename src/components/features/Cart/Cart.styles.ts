import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'container',
    wrap: 'flex gap-10',
    heading: 'heading-1 mb-10',
    body: 'flex-grow',
    aside: 'w-100 bg-black-200 p-5 rounded-sm flex-none',
    asideTotal: 'flex justify-between mb-4',
    asidePrice: 'flex justify-between mb-4 text-2xl font-bold',
    asideBtn: 'w-full link-primary-full',
    total: 'mb-4 flex gap-3',
    action: 'flex justify-between mb-7',
    deleteAll: 'font-bold text-primary cursor-pointer disabled:opacity-60 disabled:pointer-events-none',
    delete: 'font-bold text-primary cursor-pointer absolute bottom-0 left-0',
    list: 'flex flex-col gap-10',
    item: 'flex gap-4',
    itemCheck: '',
    itemImage: 'w-30 h-30 flex-none',
    itemInfo: 'flex-grow relative',
    itemArt: 'mb-3 text-xs',
    itemName: 'cursor-pointer',
    priceWrap: 'flex-none w-[180px] flex flex-col justify-center items-end',
    price: '',
    priceCurrent: 'font-bold',
    quantitySelector: 'mt-3',
    empty: '',
    emptyInfo: 'mb-4',
    modalBtn: 'flex gap-3 justify-center mt-4'
  }
});
