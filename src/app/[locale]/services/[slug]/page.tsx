import React from 'react';
import { HeroBannerImage } from '@/components/ui/kit/banner/HeroBannerImage/HeroBannerImage';
import { How } from '@/components/sections/How/How';

import { getServicesBySlug }  from '@/api/services/getServicesBySlug'

  export default async function ServiceDetailPage({ params }: { 
    params: Promise<{ locale: string; slug: string }>;
  }) {
  
  const resolvedParams = await params
  const { locale, slug } = resolvedParams

  const { bannerData, howsData } = await getServicesBySlug(locale, slug)

  console.log('bannerData', bannerData, howsData)

  return (
    <main>
      <HeroBannerImage banner={bannerData} />
      <How items={howsData}/>
    </main>
  );
}
