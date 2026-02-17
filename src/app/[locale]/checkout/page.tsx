
import { CheckoutPage } from '@/components/features/CheckoutPage/CheckoutPage';
import React from 'react';

export default async function Checkout({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <main className='pt-40'>
      <CheckoutPage 
        locale={locale}
      />
    </main>
  );
}
