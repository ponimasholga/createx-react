import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'container mx-auto px-4 py-8 pt-40',
    card: 'grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-start pb-5',

    imagesWrap: 'lg:order-1',
    sliderWrap: 'flex gap-4',
    sliderAside: 'hidden lg:flex flex-col gap-2 w-20',
    sliderMain: 'w-[703px]',
    
    infoWrap: 'lg:order-2  shadow-lg shadow-black-500/50 p-4 rounded-xl',

    rating: 'mb-3 flex items-center gap-2',
    ratingText: 'text-black-700 text-sm leading-[1]',
    
    heading: 'text-lg font-bold mb-3',
    actions: 'mb-3 flex items-center justify-between',
    actionsItem: 'inline-flex items-center gap-2 cursor-pointer p-0',
    actionsIcon: 'w-4 h-4 flex items-center justify-center',
    actionsName: 'text-sm text-primary',
    actionsSvg: 'w-full h-full',
    article: 'text-black-600 mb-2',
    btnCart: 'mb-4 w-full',
    priceWrap: 'mb-6',
    variants: 'flex gap-2 mb-6',
    variantsItem: 'w-15 h-15 p-1 rounded-sm border-2 border-black-400 transition-all hover:border-primary cursor-pointer',
    currentPrice: 'text-2xl font-bold text-black-900',
    moreInfo: 'mt-4 flex flex-col gap-3',
    moreInfoAvailability: '',
    moreInfoAvailabilityText: 'text-primary font-medium',
    moreInfoAvailabilityCity: 'text-sm mt-1',
    online: 'mt-3',
    onlineTitle: 'text-primary font-semibold block',
    onlineText: 'text-xs'
  }
});