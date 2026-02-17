import { Cart } from '@/components/features/Cart/Cart';

export default async function CartPage({
  params,
}: {
  params: Promise<{ 
    locale: string;
    slug?: string[];
  }>;
}) {
  const { locale } = await params;
  
  return (
    <main className='pt-40 pb-40'>
      <Cart locale={locale}/>
    </main>
  );
}