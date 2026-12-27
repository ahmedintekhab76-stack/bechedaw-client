'use client';
// A magnetic day / night switch
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { Magnetic } from './effects';

export default function ThemeSwitch() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'haatnight');
  }, []);

  function toggle() {
    const theme = dark ? 'haat' : 'haatnight';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch {}
    setDark(!dark);
  }

  return (
    <Magnetic strength={0.45}>
      <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" onClick={toggle}
        className={`flex h-8 w-14 cursor-pointer items-center rounded-full border border-base-300 p-1 ${dark ? 'justify-end bg-base-300' : 'justify-start bg-base-200'}`}>
        <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 28 }} className="grid size-6 place-items-center rounded-full bg-accent text-accent-content shadow">
          {dark ? <Moon size={14} /> : <Sun size={14} />}
        </motion.span>
      </button>
    </Magnetic>
  );
}
