import type { Metadata } from 'next';
import { Inter, Rubik } from 'next/font/google';
import './globals.css';
import LenisProvider from '@/components/LenisProvider';
import CustomCursor from '@/components/CustomCursor';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const rubik = Rubik({
  subsets: ['latin'],
  variable: '--font-rubik',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Adeel Hussain | AI Engineer & BSCS Student Portfolio',
  description:
    "Explore the personal portfolio of Adeel Hussain, a BSCS student at Dawood University (DUET '29) and AI enthusiast. Mastering Next.js, Python, FastAPI, Dialogflow ES, and n8n agents.",
  keywords: [
    'Adeel Hussain',
    'AI Engineer',
    'Generative AI',
    'Dawood University',
    'DUET',
    'Chatbots',
    'FastAPI',
    'Next.js 15',
    'n8n',
    'Python Developer',
  ],
  authors: [{ name: 'Adeel Hussain' }],
  creator: 'Adeel Hussain',
  openGraph: {
    title: 'Adeel Hussain | AI Engineer & BSCS Student Portfolio',
    description:
      'Dawood University BSCS student and AI Developer. Specializing in Generative AI, Dialogflow chatbots, and backend server APIs.',
    url: 'https://adeelhussain.dev',
    siteName: 'Adeel Hussain Portfolio',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adeel Hussain | AI Engineer Portfolio',
    description: 'BSCS student and Generative AI developer building enterprise chatbots and automation.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${rubik.variable} scroll-smooth`}>
      <body>
        {/* SVG feTurbulence Noise Overlay */}
        <div
          className="noise-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        <LenisProvider>
          <CustomCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
