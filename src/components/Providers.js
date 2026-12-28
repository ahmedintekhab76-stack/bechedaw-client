'use client';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { Toaster } from 'react-hot-toast';
import Navbar from './Navbar';
import Footer from './Footer';
import Assistant from './Assistant';
import { CursorGlow, ScrollProgress } from './effects';
import { Aurora, BackToTop, Ripple } from './extras';

export default function Providers({ children }) {
  const path = usePathname();
  const dashboard = path.startsWith('/dashboard');
  return (
    <>
      <ScrollProgress />
      <Aurora />
      <Ripple />
      {!dashboard && <BackToTop />}
      {!dashboard && <CursorGlow />}
      <Navbar />
      <motion.main key={path} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-[70vh]">{children}</motion.main>
      {!dashboard && <Footer />}
      <Assistant />
      <Toaster position="top-center" />
    </>
  );
}
