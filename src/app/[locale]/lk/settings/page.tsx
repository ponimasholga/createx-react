import { getCurrentUser, getJwtToken } from '@/lib/session'; // ← импортируем getJwtToken
import { redirect } from 'next/navigation';
import { UserSettings } from '@/components/layout/lk/UserSettings/UserSettings';
import { styles } from '../lkPage.styles';

export default async function LkPage() {
  const user = await getCurrentUser();
  const jwt = await getJwtToken(); // ← получаем JWT токен

  if (!user) {
    redirect('/lk');
  }

  if (!jwt) { // ← проверяем jwt вместо user.jwt
    console.error('JWT token is missing');
    redirect('/login');
  }

  const slots = styles();

  return (
   <UserSettings user={user} jwt={jwt} />
  );
}