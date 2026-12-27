import './globals.css';
import Providers from '@/components/Providers';

export const metadata = {
  title: 'Bechedaw.com | Buy and sell pre-owned goods',
  description: 'A verified community marketplace for second-hand products in Bangladesh.',
};

// Applies the saved theme before the page is painted
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'haat'}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="haat" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
