import './globals.css'
import { Providers } from './providers'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'DJLink Pro - Onchain DJ Platform on Base',
  description: 'Request songs and tip DJs instantly with crypto on Base Network',
  keywords: 'DJ, crypto, Base, Ethereum, music, tips, onchain',
  authors: [{ name: 'DJLink Pro' }],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0052FF',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
