import { getCurrentUser } from '@/lib/session';
import { redirect } from 'next/navigation';
import { UserProfile } from '@/components/layout/lk/UserProfile/UserProfile';
import { styles } from './lkPage.styles';

export default async function LkPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  const slots = styles();

  return (
    <UserProfile user={user} />
  );
}