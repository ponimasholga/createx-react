
import { Offices } from '@/components/sections/Offices/Offices';
import { HeroBannerImage } from '@/components/ui/kit/banner/HeroBannerImage/HeroBannerImage';
import { ContactsFormSection } from '@/components/sections/ContactsFormSection/ContactsFormSection';

import { getContactPage } from '@/api/page/getContactPage';

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const contactData = await getContactPage(locale);

  const bannerData = {
    title: contactData.title, 
    description: contactData.description,
    poster: {
      url: contactData.banner?.url ?? null,
    }
  };

  return (
    <main>
      <HeroBannerImage banner={bannerData}/>
      <ContactsFormSection />
      <Offices offices={contactData.offices}/>
    </main>
  )
}