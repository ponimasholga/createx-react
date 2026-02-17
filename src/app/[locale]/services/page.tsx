import React from 'react';

import { ServicesList } from '@/components/features/ServicesList/ServicesList';
import { HeroBannerImage } from '@/components/ui/kit/banner/HeroBannerImage/HeroBannerImage';

import { getServices }  from '@/api/services/getServices';
import { getServicePage }  from '@/api/page/getServicePage'

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const services = await getServices(locale);
  const page = await getServicePage(locale);

  const bannerData = {
    title: page.title, 
    description: page.description,
    poster: {
      id:  page.poster?.id,
      url: page.poster?.url ?? null,
    }
  };

  return (
    <main>
      <HeroBannerImage banner={bannerData}/>
      <div className='container'>
        <ServicesList services={services}/>
      </div>
    </main>
    
  );
}
