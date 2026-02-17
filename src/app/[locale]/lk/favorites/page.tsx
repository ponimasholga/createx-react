import UserFavorites from '@/components/layout/lk/UserFavorites/UserFavorites';
import { getCurrentUser, getJwtToken } from '@/lib/session';
import { redirect } from 'next/navigation';


export default async function LkFavorites({
    params,
  }: {
    params: Promise<{ 
      locale: string;
      slug?: string[];
    }>;
  }) {
  const { locale } = await params;
  const user = await getCurrentUser();
  const jwt = await getJwtToken();

  if (!user) {
    redirect('/lk');
  }

  if (!jwt) { 
    console.error('JWT token is missing');
    redirect('/login');
  }

  return (
   <UserFavorites jwt={jwt} locale={locale}/>
  );
}