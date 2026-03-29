import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'

export const metadata: Metadata = {
  title: {
    default: 'Pratham Sapkota',
    template: '%s — Pratham Sapkota',
  },
  description:
    'Backend Software Developer. Building scalable systems with Node.js, NestJS, TypeScript, and PostgreSQL.',
  keywords: [
    'backend developer',
    'Node.js',
    'NestJS',
    'TypeScript',
    'PostgreSQL',
    'Pratham Sapkota',
    'Nepal',
  ],
  authors: [{ name: 'Pratham Sapkota' }],
  creator: 'Pratham Sapkota',
  metadataBase: new URL('https://prathamsapkota.dev'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Pratham Sapkota',
    title: 'Pratham Sapkota — Backend Software Developer',
    description:
      'Building scalable systems with Node.js, NestJS, TypeScript, and PostgreSQL.',
  },
  twitter: {
    card: 'summary',
    title: 'Pratham Sapkota — Backend Software Developer',
    description:
      'Building scalable systems with Node.js, NestJS, TypeScript, and PostgreSQL.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="max-w-4xl mx-auto px-4 sm:px-8 py-14">
          {children}
        </main>
        <footer className="border-t border-paper mt-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6 flex items-center justify-between">
            <span className="font-ndot text-xs tracking-widest opacity-40">
              PRATHAM SAPKOTA
            </span>
            <span className="text-xs opacity-30 font-mono">
              {new Date().getFullYear()}
            </span>
          </div>
        </footer>
      </body>
    </html>
  )
}
