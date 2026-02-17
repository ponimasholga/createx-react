import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: '',
    wrap: '',
    emptyText: 'mb-4',

    header: 'mb-8 flex items-center justify-between',
    headerInfo: 'mb-4',
    headerRating: 'text-3xl font-bold ',
    headerStars: 'mb-2 flex gap-2',

    prosCons: 'mb-2 flex gap-2',
    prosTitle: 'font-medium ',
    prosText: '',

    reviewText: 'text-lg leading-relaxed mb-3',

    reviewHeader: 'flex gap-4 items-center mb-4',
    authorInfo: '',
    author: 'font-semibold text-gray-900',
    date: 'text-sm text-gray-500',

    title: 'text-2xl font-bold mb-4',
    count: 'ml-2 text-gray-500',
    summary: 'flex items-start gap-8',
    averageRating: 'flex items-center gap-2',
    averageNumber: 'text-3xl font-bold',
    distribution: 'flex-1',
    stars: 'flex gap-0.5',
    star: 'text-gray-300 text-lg',
    starActive: 'text-yellow-400',
    reviewsList: 'flex flex-col gap-5',
    review: 'border-b border-gray-100 pb-6 last:border-0',

    
    cons: '',
    consTitle: 'font-medium text-red-600 mb-1',
    consText: 'text-gray-700',

    showMoreWrapper: 'text-center mt-6',
    showMoreButton: `
        inline-flex items-center px-6 py-3 
        border border-gray-300 rounded-lg 
        text-gray-700 hover:bg-gray-50 
        transition-colors duration-200
    `,
    
    writeReviewWrapper: 'mt-3',
    writeReviewButton: 'link-primary-full cursor-pointer',
    noReviews: ' text-gray-500',
  }
});