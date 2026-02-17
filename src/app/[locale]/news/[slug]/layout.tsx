interface NewsDetailLayoutProps {
  children: React.ReactNode;
}

export default async function NewsDetailLayout({
  children,
}: NewsDetailLayoutProps) {
  return (
    <main>
      {children}
    </main>
  );
}