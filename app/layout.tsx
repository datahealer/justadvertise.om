import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Scripts from '@/components/Scripts';

export const metadata: Metadata = {
  title: 'Just Advertise | Creative Agency in Muscat, Oman',
  description:
    'Just Advertise is a creative agency in Muscat, Oman. Branding, content and digital marketing: social media, reels, photography, websites and more.',
  icons: { icon: '/images/favicon.png', shortcut: '/images/favicon.png' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/*
          The original stylesheets are served verbatim from /public/css.
          style.css @imports the other 15 stylesheets and references fonts by
          paths relative to /css, so linking them as-is keeps everything intact
          (loading them through the bundler would rewrite those url()s).
        */}
        <link rel="stylesheet" href="/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/just-advertise.css" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
