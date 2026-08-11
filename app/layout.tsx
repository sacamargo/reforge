import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Reforge — Creative Intelligence & Content Engine',
  description: 'Analyze reference content, deconstruct Creative DNA, and reforge original videos & carousels.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-slate-950 text-slate-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
