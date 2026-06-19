import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Providers from '@/components/shared/Providers';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });

export const metadata = {
  title: 'PromptGrid AI — AI Prompt Sharing & Marketplace Platform',
  description:
    'Create, discover, bookmark, and manage AI prompts for ChatGPT, Gemini, Claude, Midjourney, and more.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <Providers>
          <ThemeProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
