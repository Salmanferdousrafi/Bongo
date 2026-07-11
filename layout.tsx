import type { Metadata } from 'next';
import { Inter, Noto_Sans_Bengali } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { Navbar } from '@/components/layout/navbar';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const notoBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-bengali',
});

export const metadata: Metadata = {
  title: 'Bongo — One App. Every Connection.',
  description:
    'Bongo is the AI-first super app for Bangladesh. Connect, create, and grow with AI-powered social networking, messaging, and commerce.',
  keywords: ['Bongo', 'Bangladesh', 'social app', 'AI', 'super app', 'messaging'],
  authors: [{ name: 'Bongo Technologies' }],
  openGraph: {
    title: 'Bongo — One App. Every Connection.',
    description: 'The AI-first super app for Bangladesh and the world.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bongo — One App. Every Connection.',
    description: 'The AI-first super app for Bangladesh and the world.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${notoBengali.variable}`}>
      <body className="bg-bongo-black text-white antialiased font-sans">
        <Providers>
          <Navbar />
          <main className="min-h-screen pt-16">{children}</main>
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#1A1A1A',
                color: '#F5F5F5',
                border: '1px solid #262626',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
