// src/app/dashboard/layout.tsx
import { getCurrentUser } from '@/lib/session';
import { redirect } from 'next/navigation';
import { DashboardSidebar } from '@/components/ui/app/DashboardSidebar/DashboardSidebar';

import { styles } from './lk.styles';
interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default async function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/login');
  }

  const slots = styles();

  return (
    <main className={slots.base()}>
      <h1 className={slots.heading()}>Личный кабинет</h1>

      <div className={slots.wrap()}>
        <aside className={slots.sidebar()}>
          <DashboardSidebar />
        </aside>

        <div className={slots.main()}>
          {children}
        </div>
      </div>
    </main>
  );
}