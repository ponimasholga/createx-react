
import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { AuthFormSection } from '@/components/sections/AuthFormSection/AuthFormSection';

export default async function AuthPage({
  params,
}: {
  params: Promise<{ 
    locale: string;
    slug?: string[];
  }>;
}) {
  const { locale, slug } = await params;

  return (
    <AuthFormSection locale={locale}/>
  );
}
