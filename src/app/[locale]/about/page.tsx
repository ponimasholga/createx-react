
import React from 'react';

import { Team } from '@/components/sections/Team/Team';
import { OurCoreValues } from '@/components/sections/OurCoreValues/OurCoreValues'; 
import { HeroBannerImage } from '@/components/ui/kit/banner/HeroBannerImage/HeroBannerImage';
import { Quote } from '@/components/ui/kit/Quote/Quote';
import { History } from '@/components/ui/kit/History/History';
import { Advantages } from '@/components/sections/Advantages/Advantages';
import { Partners } from '@/components/features/Partners/Partners';

import { getAdvantages } from '@/api/getAdvantages';
import { getCoreValues } from '@/api/getCoreValues';
import { getPartners } from '@/api/getPartners';
import { getTeam } from '@/api/getTeam';
import { getAboutUs } from '@/api/about-us/getAboutUs';

import { getAboutPage } from '@/api/page/getAboutPage';
//coreValuesData, servicesData, similarProjectsData, newsData, factsData, , videoData

export default async function About({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const { bannerData, advantagesData, quoteData, coreValuesData, teamsData } = await getAboutPage(locale);

  console.log("bannerData !!!!!", bannerData)
  
  const coreValues = await getCoreValues();
  const partnersValues = await getPartners();
  const teamItems = await getTeam();

  const page = await getAboutUs();

  const history = page.history;
  console.log('teamsData', teamsData)

  return (
    <main>
      <HeroBannerImage banner={bannerData}/>

      <div className='relative pb-30 pt-30'>
        <Advantages items={advantagesData}/>
        <Quote
          variant="large"
          item={quoteData}
        />        
      </div>

      <div className='bg-black-200'>
        <OurCoreValues items={coreValuesData}/>
        <History items={history}/>
      </div>

      <div className='pt-30 relative'>
        <Partners items={partnersValues}/>
        <Team 
          items={teamsData}
          className='pt-30'
        />
      </div>
    </main>
  );
}
