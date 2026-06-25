import type { Metadata } from 'next';
import { Inter, DM_Mono } from 'next/font/google';
import './globals.css';
import FlyingButterflyWrapper from '@/components/FlyingButterfly/FlyingButterflyWrapper';

const inter = Inter({
  weight: ['800', '300'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const dmMono = DM_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Harini P — AI · ML · Fullstack Engineer',
  description:
    'Portfolio of Harini P — B.Tech AI & Data Science student (CGPA 9.33) building ML pipelines, agentic AI, and full-stack products. IIT Bombay Hackathon winner. NPTEL Top 1%.',
  openGraph: {
    title: 'Harini P — AI · ML · Fullstack Engineer',
    description:
      'Portfolio of Harini P — B.Tech AI & Data Science student (CGPA 9.33) building ML pipelines, agentic AI, and full-stack products. IIT Bombay Hackathon winner. NPTEL Top 1%.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Harini P Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harini P — AI · ML · Fullstack Engineer',
    description:
      'Portfolio of Harini P — B.Tech AI & Data Science student (CGPA 9.33) building ML pipelines, agentic AI, and full-stack products.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmMono.variable}`}>
      <body>
        <FlyingButterflyWrapper />
        {children}
      </body>
    </html>
  );
}
