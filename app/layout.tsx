import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const siteUrl = 'https://ksis-laboratory.github.io/KSIS-Home/';
const socialImageUrl = new URL('og.jpg', siteUrl).toString();

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'KSIS Lab | KU Spatial Intelligence Systems Laboratory',
  description:
    'KU Spatial Intelligence Systems Laboratory explores GPU spatial structures, generative AI analytics, visualization, and knowledge representation.',
  icons: {
    icon: '/KSIS-Home/favicon.svg',
  },
  openGraph: {
    title: 'KSIS Lab | KU Spatial Intelligence Systems Laboratory',
    description:
      'Research in spatial intelligence, GPU computing, generative AI analytics, visualization, and knowledge representation at Kasetsart University.',
    type: 'website',
    url: siteUrl,
    images: [
      {
        url: socialImageUrl,
        width: 1200,
        height: 630,
        alt: 'KU Spatial Intelligence Systems Laboratory at Kasetsart University',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KSIS Lab | KU Spatial Intelligence Systems Laboratory',
    description:
      'Research in spatial intelligence, GPU computing, generative AI analytics, visualization, and knowledge representation at Kasetsart University.',
    images: [socialImageUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
