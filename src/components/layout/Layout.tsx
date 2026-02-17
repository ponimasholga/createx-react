import '@/styles/globals.css';
import React, { ReactNode } from 'react';

import { FeedbackFormSection } from '@/components/sections/FeedbackFormSection/FeedbackFormSection';
import { getInformation } from '@/api/api'; 



interface LayoutProps {
  children: ReactNode;
}

export async function Layout({ children }: LayoutProps) {
  const contacts = await getInformation();
  return (
    <div className="min-h-screen flex flex-col">

      <main className="flex-grow mx-auto w-full">
      { children }
      </main>

      
      <FeedbackFormSection />

    </div>
  );
}

