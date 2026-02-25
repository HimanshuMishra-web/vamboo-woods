import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/contexts/CartContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { SessionProvider } from '@/components/SessionProvider'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'Vamboo Woods - Luxury Handcrafted Artisans',
  description: 'Exquisite handcrafted masterpieces from India\'s finest artisans. Where tradition meets luxury in every carefully curated piece.',
  keywords: 'luxury handcrafted, premium Indian artisans, exclusive crafts, luxury pottery, designer textiles, artisanal jewelry, luxury home decor',
  authors: [{ name: 'Vamboo Woods' }],
  openGraph: {
    title: 'Vamboo Woods - Luxury Handcrafted Artisans',
    description: 'Exquisite handcrafted masterpieces from India\'s finest artisans.',
    type: 'website',
    locale: 'en_IN',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-inter bg-background text-foreground antialiased`}>
        <SessionProvider>
          <ThemeProvider>
            <CartProvider>
              <div className="min-h-screen flex flex-col">
                <Navigation />
                <main className="flex-grow">
                  {children}
                </main>
                <Footer />
              </div>
            </CartProvider>
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
