import React from 'react';


import { getProjectsByCategory }  from '@/api/projects/getProjectsByCategory'
import CategoryProjects from '@/components/projects/CategoryProjects/CategoryProjects';

  export default async function CategoryProjectsPage({ params }: { 
    params: Promise<{ locale: string; categorySlug: string }>;
  }) {
  
  const resolvedParams = await params; 
  const { locale, categorySlug } = resolvedParams;

  console.log("CategoryProjectsPage")

  console.log('locale, slug', locale, categorySlug)

  const projectsData = await getProjectsByCategory(locale, categorySlug);

  console.log('projectsData', projectsData)

  return (
    <main>
      <CategoryProjects projects={projectsData}/>
    </main>
  );
}