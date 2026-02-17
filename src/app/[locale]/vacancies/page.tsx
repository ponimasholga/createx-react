// app/contacts/page.tsx
import React from 'react';
import { HeroBannerImage } from '@/components/ui/kit/banner/HeroBannerImage/HeroBannerImage';
import { Vacancies } from '@/components/sections/Vacancies/Vacancies';
import { ModalProvider, ModalWithContext } from '@/components/ui/kit/Modal/Modal';

import { getVacanciesPage } from '@/api/page/getVacanciesPage'

export default async function VacanciesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = await getVacanciesPage(locale);

  const bannerData = {
    title: page.title, 
    description: page.description,
    poster: {
      url: page.poster?.url ?? null,
    }
  };

  return (
  <ModalProvider>
    <HeroBannerImage banner={bannerData}/>
    <Vacancies vacancies={page.vacancies}/>
    <ModalWithContext />
  </ModalProvider>
  );
}