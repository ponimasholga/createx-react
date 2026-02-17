import React from 'react';

import { HeroBannerImage } from '@/components/ui/kit/banner/HeroBannerImage/HeroBannerImage';
import { Reviews } from '@/components/sections/Reviews/Reviews';
import { ProjectCategory } from '@/components/features/ProjectCategory/ProjectCategory';

import { getProjectsPage } from '@/api/page/getProjectsPage';

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
 
  const {bannerData, projectsTypeData, reviewsData} = await getProjectsPage(locale)

  return (
    <main>
      <HeroBannerImage banner={bannerData}/>
      <ProjectCategory
        locale={locale}
        items={projectsTypeData}
      />
      {reviewsData && (
        <Reviews reviews={reviewsData}/>
      )}
      
    </main>
  );
}
