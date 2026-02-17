import { ComparePage } from '@/components/features/ComparePage/ComparePage';

export default async function Compare({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <ComparePage locale={locale} />
  );
}