import { OurCoreValues } from '@/components/sections/OurCoreValues/OurCoreValues';
import { QuestionForm } from '@/components/features/form/QuestionForm/QuestionForm';
import { Service } from '@/components/sections/Service/Service';
import { SimilarProjects } from '@/components/sections/SimilarProjects/SimilarProjects';
import { News } from '@/components/sections/News/News';
import { Facts } from '@/components/sections/Facts/Facts';
import { HeroBanner } from '@/components/ui/kit/banner/HeroBanner/HeroBanner';
import { Video } from '@/components/ui/kit/Video/Video';

import { getHomePage } from '@/api/data/page/getHomePage';


export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { coreValuesData, servicesData, similarProjectsData, newsData, factsData, bannerData, videoData } = await getHomePage(locale);

  console.log("newsData", newsData)

  return (
    <main>
      <HeroBanner slides={bannerData}/>
      {videoData && (
        <Video video={videoData}/>
      )}
 
      <OurCoreValues items={coreValuesData}/>
      <QuestionForm className='-mb-23' />
      <Service locale={locale} items={servicesData}/>
      <SimilarProjects projects={similarProjectsData}/>
      <Facts items={factsData}/>
      <News locale={locale} items={newsData}/>
    </main>
  );
}